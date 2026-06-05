// TEMP diagnostic — behind Vercel SSO protection. Probes SerpAPI google_jobs
// with caller-supplied params to find a query shape that returns results.
// Never exposes the key. Remove after verifying the integration.
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const key = process.env.serpapi;
  if (!key) return NextResponse.json({ keyPresent: false });

  const sp = new URL(req.url).searchParams;
  const q = sp.get("q") ?? "software engineer";
  const location = sp.get("location") ?? "";
  const gl = sp.get("gl") ?? "";
  const hl = sp.get("hl") ?? "en";

  const u = new URL("https://serpapi.com/search.json");
  u.searchParams.set("engine", "google_jobs");
  u.searchParams.set("q", q);
  if (location) u.searchParams.set("location", location);
  if (gl) u.searchParams.set("gl", gl);
  u.searchParams.set("hl", hl);
  u.searchParams.set("api_key", key);

  try {
    const r = await fetch(u, { cache: "no-store" });
    const j = (await r.json()) as {
      error?: string;
      jobs_results?: { title?: string; company_name?: string; location?: string }[];
      search_metadata?: { status?: string };
    };
    return NextResponse.json({
      sent: { q, location, gl, hl },
      httpStatus: r.status,
      error: j.error ?? null,
      jobCount: Array.isArray(j.jobs_results) ? j.jobs_results.length : null,
      sample: (j.jobs_results ?? []).slice(0, 3).map((x) => ({
        title: x.title,
        company: x.company_name,
        location: x.location,
      })),
    });
  } catch (e) {
    return NextResponse.json({ fetchError: e instanceof Error ? e.message : String(e) });
  }
}
