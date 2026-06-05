// TEMP diagnostic — behind Vercel SSO protection. Reports whether the SerpAPI
// key is present and what the live call returns, WITHOUT ever exposing the key.
// Remove after verifying the integration.
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const key = process.env.serpapi;
  const envNames = Object.keys(process.env).filter((k) => /serp|rapid/i.test(k));

  let serp: Record<string, unknown> = { skipped: "no key" };
  if (key) {
    try {
      const u = new URL("https://serpapi.com/search.json");
      u.searchParams.set("engine", "google_jobs");
      u.searchParams.set("q", "product designer");
      u.searchParams.set("location", "Germany");
      u.searchParams.set("api_key", key);
      const r = await fetch(u, { cache: "no-store" });
      const j = (await r.json()) as { error?: string; jobs_results?: unknown[] };
      serp = {
        httpStatus: r.status,
        error: j.error ?? null,
        jobCount: Array.isArray(j.jobs_results) ? j.jobs_results.length : null,
      };
    } catch (e) {
      serp = { fetchError: e instanceof Error ? e.message : String(e) };
    }
  }

  return NextResponse.json({
    keyPresent: Boolean(key),
    keyLen: key ? key.length : 0,
    envNamesMatching: envNames,
    serp,
  });
}
