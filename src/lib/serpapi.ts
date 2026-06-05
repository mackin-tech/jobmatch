// Server-only SerpAPI (Google Jobs) client. The `server-only` import makes the
// build fail if this module is ever pulled into a client bundle, guaranteeing
// the API key never ships to the browser.
import "server-only";

import type { Criteria, RawJob, WorkMode } from "./types";

const ENDPOINT = "https://serpapi.com/search.json";
// Cache each distinct query for an hour so repeat views don't spend credits.
const REVALIDATE_SECONDS = 3600;
// Runaway backstop: cap distinct live calls per warm instance per hour. The
// real protections are this cap, the per-query cache, and Vercel Deployment
// Protection (only the authenticated owner can reach the page at all).
const MAX_CALLS_PER_WINDOW = 25;

let windowStart = 0;
let callsInWindow = 0;

function underSpendCap(nowMs: number): boolean {
  if (nowMs - windowStart > REVALIDATE_SECONDS * 1000) {
    windowStart = nowMs;
    callsInWindow = 0;
  }
  if (callsInWindow >= MAX_CALLS_PER_WINDOW) return false;
  callsInWindow += 1;
  return true;
}

type SerpJob = {
  title?: string;
  company_name?: string;
  location?: string;
  via?: string;
  description?: string;
  job_id?: string;
  share_link?: string;
  thumbnail?: string;
  detected_extensions?: {
    posted_at?: string;
    schedule_type?: string;
    work_from_home?: boolean;
    salary?: string;
  };
  job_highlights?: { title?: string; items?: string[] }[];
  apply_options?: { title?: string; link?: string }[];
};

function kebab(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function deriveMode(j: SerpJob): WorkMode {
  if (j.detected_extensions?.work_from_home) return "Remote";
  const loc = (j.location ?? "").toLowerCase();
  if (loc.includes("remote")) return "Remote";
  if (loc.includes("hybrid")) return "Hybrid";
  return "On-site";
}

/** Parse "€80,000–€100,000 a year" / "$120K a year" → [80, 100] in thousands. */
function parseSalary(raw?: string): [number, number] | undefined {
  if (!raw) return undefined;
  const nums = [...raw.matchAll(/([\d.,]+)\s*([kK])?/g)]
    .map((m) => {
      let n = parseFloat(m[1].replace(/,/g, ""));
      if (m[2]) n *= 1000;
      return n;
    })
    .filter((n) => n >= 1000)
    .map((n) => Math.round(n / 1000));
  if (nums.length === 0) return undefined;
  const lo = Math.min(...nums);
  const hi = Math.max(...nums);
  return [lo, hi === lo ? Math.round(hi * 1.15) : hi];
}

function parsePostedDays(posted?: string): number | undefined {
  if (!posted) return undefined;
  const p = posted.toLowerCase();
  if (p.includes("hour") || p.includes("today") || p.includes("just")) return 0;
  const m = p.match(/(\d+)\s*(day|week|month)/);
  if (!m) return undefined;
  const n = parseInt(m[1], 10);
  if (m[2] === "week") return n * 7;
  if (m[2] === "month") return n * 30;
  return n;
}

function pickHighlights(j: SerpJob, kind: "resp" | "req"): string[] | undefined {
  const wanted =
    kind === "resp"
      ? ["responsibilit", "what you", "the role", "you will", "about the"]
      : ["qualif", "requirement", "skills", "you have", "experience", "must"];
  const block = j.job_highlights?.find((h) =>
    wanted.some((w) => (h.title ?? "").toLowerCase().includes(w)),
  );
  return block?.items?.slice(0, 4);
}

function normalize(jobs: SerpJob[]): RawJob[] {
  const seen = new Set<string>();
  const out: RawJob[] = [];
  for (const j of jobs) {
    if (!j.title || !j.company_name) continue;
    let slug = kebab(`${j.company_name}-${j.title}`);
    if (seen.has(slug)) slug = `${slug}-${kebab((j.job_id ?? "").slice(0, 6)) || out.length}`;
    if (seen.has(slug)) continue;
    seen.add(slug);

    const salary = j.detected_extensions?.salary;
    out.push({
      slug,
      title: j.title,
      company: j.company_name,
      location: j.location ?? "—",
      mode: deriveMode(j),
      logo: j.thumbnail,
      salary: salary || undefined,
      salaryRange: parseSalary(salary),
      overview: j.description?.slice(0, 600),
      responsibilities: pickHighlights(j, "resp"),
      requirements: pickHighlights(j, "req"),
      applyUrl: j.apply_options?.[0]?.link ?? j.share_link,
      postedAt: j.detected_extensions?.posted_at,
      postedDays: parsePostedDays(j.detected_extensions?.posted_at),
      via: j.via,
    });
  }
  return out;
}

function buildQuery(criteria: Criteria): string {
  const parts = [criteria.query.trim() || "product designer"];
  if (criteria.remoteOnly) parts.push("remote");
  return parts.join(" ");
}

/**
 * Live job search. Returns null (not throws) on any unavailability — missing
 * key, spend cap, network/API error — so callers fall back to demo data and
 * the app never breaks.
 */
export async function searchJobs(criteria: Criteria): Promise<RawJob[] | null> {
  const apiKey = process.env.serpapi;
  if (!apiKey) return null;
  if (!underSpendCap(Date.now())) return null;

  const url = new URL(ENDPOINT);
  url.searchParams.set("engine", "google_jobs");
  url.searchParams.set("q", buildQuery(criteria));
  // The `location` param is reliable for dense markets (US/UK). Sparse markets
  // (e.g. "product designer" in Germany) legitimately return nothing — that's a
  // Google Jobs coverage gap, not a bug, and we fall back to demo data.
  if (criteria.location) url.searchParams.set("location", criteria.location);
  url.searchParams.set("hl", "en");
  url.searchParams.set("api_key", apiKey);

  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE_SECONDS } });
    if (!res.ok) return null;
    const data = (await res.json()) as { jobs_results?: SerpJob[]; error?: string };
    if (data.error || !Array.isArray(data.jobs_results)) return null;
    const jobs = normalize(data.jobs_results);
    return jobs.length ? jobs : null;
  } catch {
    return null;
  }
}

export function isLiveSearchConfigured(): boolean {
  return Boolean(process.env.serpapi);
}
