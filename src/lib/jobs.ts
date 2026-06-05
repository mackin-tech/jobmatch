// Orchestrates the live search + scoring with a graceful demo fallback.
import "server-only";

import type { Criteria, ScoredJob } from "./types";
import { DEFAULT_CRITERIA, PROFILE, RAW_JOBS } from "./data";
import { scoreAndRank } from "./scoring";
import { searchJobs } from "./serpapi";

export type MatchResult = {
  jobs: ScoredJob[];
  live: boolean;
  total: number;
};

export function criteriaFrom(params: Record<string, string | string[] | undefined>): Criteria {
  const get = (k: string) => {
    const v = params[k];
    return Array.isArray(v) ? v[0] : v;
  };
  return {
    query: get("q")?.trim() || DEFAULT_CRITERIA.query,
    location: get("loc")?.trim() || PROFILE.searchLocation,
    remoteOnly: get("remote") === "1",
    minScore: Number(get("min")) || 0,
  };
}

export async function getMatches(criteria: Criteria): Promise<MatchResult> {
  const live = await searchJobs(criteria);
  const source = live ?? RAW_JOBS;
  let jobs = scoreAndRank(source, PROFILE);

  if (criteria.remoteOnly) jobs = jobs.filter((j) => j.mode === "Remote");
  if (criteria.minScore > 0) jobs = jobs.filter((j) => j.score >= criteria.minScore);

  return { jobs, live: Boolean(live), total: jobs.length };
}

export async function getMatch(
  slug: string,
  criteria: Criteria,
): Promise<{ job: ScoredJob | null; live: boolean }> {
  const { jobs, live } = await getMatches({ ...criteria, remoteOnly: false, minScore: 0 });
  const job = jobs.find((j) => j.slug === slug) ?? null;
  return { job, live };
}
