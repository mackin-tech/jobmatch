// Relevance scoring against the user's search intent (Preferences). Pure and
// deterministic. No mock candidate — the score reflects how well a live listing
// matches what the user asked for.
import type { Preferences, RawJob, ScoreFactor, ScoredJob } from "./types";

const WEIGHTS = { relevance: 0.5, recency: 0.2, mode: 0.2, salary: 0.1 } as const;

function relevanceScore(job: RawJob, prefs: Preferences): number {
  const role = prefs.role.toLowerCase().trim();
  if (!role) return 60;
  const words = role.split(/\s+/).filter((w) => w.length > 2);
  const title = job.title.toLowerCase();
  const hay = `${job.title} ${job.overview ?? ""}`.toLowerCase();
  const titleHits = words.filter((w) => title.includes(w)).length;
  const bodyHits = words.filter((w) => hay.includes(w)).length;
  const titleRatio = words.length ? titleHits / words.length : 0;
  const bodyRatio = words.length ? bodyHits / words.length : 0;
  return Math.round(Math.min(100, titleRatio * 80 + bodyRatio * 20));
}

function recencyScore(job: RawJob): number {
  if (job.postedDays == null) return 60;
  if (job.postedDays <= 1) return 100;
  if (job.postedDays <= 3) return 90;
  if (job.postedDays <= 7) return 78;
  if (job.postedDays <= 14) return 62;
  if (job.postedDays <= 30) return 45;
  return 30;
}

function modeScore(job: RawJob, prefs: Preferences): number {
  if (prefs.modes.length === 0) return job.mode === "Remote" ? 100 : 80;
  return prefs.modes.includes(job.mode) ? 100 : 45;
}

function salaryScore(job: RawJob, prefs: Preferences): number {
  if (!job.salaryRange) return 60;
  const [, hi] = job.salaryRange;
  if (prefs.minSalary <= 0) return 85;
  return hi >= prefs.minSalary ? 95 : Math.max(20, Math.round((hi / prefs.minSalary) * 70));
}

export function scoreJob(job: RawJob, prefs: Preferences): ScoredJob {
  const relevance = relevanceScore(job, prefs);
  const recency = recencyScore(job);
  const mode = modeScore(job, prefs);
  const salary = salaryScore(job, prefs);

  const score = Math.round(
    relevance * WEIGHTS.relevance +
      recency * WEIGHTS.recency +
      mode * WEIGHTS.mode +
      salary * WEIGHTS.salary,
  );

  const factors: ScoreFactor[] = [
    { label: "Role relevance", value: relevance },
    { label: "Freshness", value: recency },
    { label: "Work mode", value: mode },
    { label: "Pay signal", value: salary },
  ];

  const reasons: string[] = [];
  if (relevance >= 70) reasons.push("Strong title match");
  else if (relevance >= 40) reasons.push("Related role");
  if (job.mode === "Remote") reasons.push("Remote");
  else if (mode >= 90) reasons.push(`${job.mode}`);
  if (recency >= 90) reasons.push("Just posted");
  if (job.salaryRange) reasons.push("Salary listed");
  if (reasons.length === 0) reasons.push("Live match");

  return { ...job, score, factors, reasons: reasons.slice(0, 3) };
}

export function scoreAndRank(jobs: RawJob[], prefs: Preferences): ScoredJob[] {
  return jobs.map((j) => scoreJob(j, prefs)).sort((a, b) => b.score - a.score);
}
