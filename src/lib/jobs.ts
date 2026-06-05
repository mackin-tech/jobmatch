// Live-only orchestrator. No mock fallback — when the live feed is unavailable
// the UI shows a real empty/error state.
//
// MONEY-LEAK GUARD: the production domain is public (Hobby plans can't SSO-lock
// the production URL), so the paid SerpAPI call uses a FIXED query — cached
// platform-wide by Vercel's Data Cache and bounded to a few calls/day. The
// user's keywords/location/mode/score are applied as in-memory re-ranking and
// filters over that cached set and never trigger new paid calls.
import "server-only";

import type { Criteria, Preferences, ScoredJob } from "./types";
import { SEARCH_DEFAULTS } from "./data";
import { scoreAndRank } from "./scoring";
import { searchJobs } from "./serpapi";

export type MatchResult = {
  jobs: ScoredJob[];
  live: boolean;
  unavailable: boolean;
  total: number;
};

// The only query ever sent to the paid API. Fixed → cached → unabusable.
const LIVE_QUERY: Criteria = {
  query: SEARCH_DEFAULTS.role,
  location: SEARCH_DEFAULTS.location,
  remoteOnly: false,
  minScore: 0,
};

export function criteriaFrom(params: Record<string, string | string[] | undefined>): Criteria {
  const get = (k: string) => {
    const v = params[k];
    return Array.isArray(v) ? v[0] : v;
  };
  return {
    query: get("q")?.trim() || SEARCH_DEFAULTS.role,
    location: get("loc")?.trim() || "",
    remoteOnly: get("remote") === "1",
    minScore: Number(get("min")) || 0,
  };
}

function prefsFrom(criteria: Criteria): Preferences {
  return {
    role: criteria.query,
    location: criteria.location || SEARCH_DEFAULTS.location,
    modes: criteria.remoteOnly ? ["Remote"] : [],
    minSalary: 0,
  };
}

async function liveFeed(criteria: Criteria): Promise<{ jobs: ScoredJob[]; live: boolean }> {
  const live = await searchJobs(LIVE_QUERY);
  if (!live) return { jobs: [], live: false };
  return { jobs: scoreAndRank(live, prefsFrom(criteria)), live: true };
}

export async function getMatches(criteria: Criteria): Promise<MatchResult> {
  const { jobs: all, live } = await liveFeed(criteria);
  let jobs = all;

  const q = criteria.query.trim().toLowerCase();
  if (q && q !== SEARCH_DEFAULTS.role.toLowerCase()) {
    jobs = jobs.filter((j) =>
      `${j.title} ${j.company} ${j.overview ?? ""} ${j.location}`.toLowerCase().includes(q),
    );
  }
  const loc = criteria.location.trim().toLowerCase();
  if (loc) jobs = jobs.filter((j) => j.location.toLowerCase().includes(loc));
  if (criteria.remoteOnly) jobs = jobs.filter((j) => j.mode === "Remote");
  if (criteria.minScore > 0) jobs = jobs.filter((j) => j.score >= criteria.minScore);

  return { jobs, live, unavailable: !live, total: jobs.length };
}

export async function getMatch(slug: string): Promise<{ job: ScoredJob | null; live: boolean }> {
  const { jobs, live } = await liveFeed(LIVE_QUERY);
  return { job: jobs.find((j) => j.slug === slug) ?? null, live };
}
