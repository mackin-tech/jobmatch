// Match scoring: turns a RawJob + Profile into a 0–100 score with a factor
// breakdown and human-readable reasons. Pure and deterministic so it can be
// unit-tested and run identically on the server or in the demo fallback.

import type { Profile, RawJob, ScoreFactor, ScoredJob } from "./types";

const WEIGHTS = {
  skills: 0.35,
  seniority: 0.25,
  location: 0.2,
  salary: 0.2,
} as const;

const SENIORITY_RANKS: [RegExp, number][] = [
  [/\b(intern|internship|working student|apprentice)\b/i, 1],
  [/\b(junior|jr\.?|entry|associate|graduate)\b/i, 2],
  [/\b(principal|staff|head of|director|vp|lead|leadership)\b/i, 5],
  [/\b(senior|sr\.?|snr)\b/i, 4],
];

function inferSeniorityRank(title: string): number {
  for (const [re, rank] of SENIORITY_RANKS) {
    if (re.test(title)) return rank;
  }
  return 3; // mid-level default
}

function jobText(job: RawJob): string {
  return [
    job.title,
    job.overview ?? "",
    ...(job.responsibilities ?? []),
    ...(job.requirements ?? []),
  ]
    .join(" ")
    .toLowerCase();
}

/** 0–100: share of the profile's skills referenced in the listing. */
function skillsScore(job: RawJob, profile: Profile): { value: number; matched: number } {
  const text = jobText(job);
  const matched = profile.skills.filter((s) => text.includes(s.toLowerCase())).length;
  // Reward overlap but don't require all 9 skills; ~4 strong matches ≈ excellent.
  const value = Math.min(100, Math.round((matched / 4) * 100));
  return { value, matched };
}

/** 0–100: closeness of the listing's seniority to the candidate's. */
function seniorityScore(job: RawJob, profile: Profile): number {
  const jobRank = inferSeniorityRank(job.title);
  const distance = Math.abs(jobRank - profile.seniorityRank);
  return Math.max(0, 100 - distance * 28);
}

/** 0–100: work-mode preference and location alignment. */
function locationScore(job: RawJob, profile: Profile): number {
  const modePref = profile.preferredModes.includes(job.mode)
    ? job.mode === "Remote"
      ? 100
      : 85
    : job.mode === "Remote"
      ? 75
      : 45;
  const loc = job.location.toLowerCase();
  const locBonus =
    loc.includes("remote") ||
    loc.includes(profile.location.split(" ")[0].toLowerCase()) ||
    loc.includes("eu")
      ? 0
      : -10;
  return Math.max(0, Math.min(100, modePref + locBonus));
}

/** 0–100: overlap between the listing's pay band and the candidate's. */
function salaryScore(job: RawJob, profile: Profile): number {
  if (!job.salaryRange) return 62; // unknown — neutral, slightly cautious
  const [jLo, jHi] = job.salaryRange;
  const [pLo, pHi] = profile.salaryRange;
  const overlap = Math.max(0, Math.min(jHi, pHi) - Math.max(jLo, pLo));
  const span = Math.max(1, pHi - pLo);
  const base = Math.round((overlap / span) * 100);
  // A listing that pays at or above expectations should still score well.
  const aboveBonus = jHi >= pHi ? 15 : 0;
  return Math.max(0, Math.min(100, base + aboveBonus));
}

export function scoreJob(job: RawJob, profile: Profile): ScoredJob {
  const skills = skillsScore(job, profile);
  const seniority = seniorityScore(job, profile);
  const location = locationScore(job, profile);
  const salary = salaryScore(job, profile);

  const score = Math.round(
    skills.value * WEIGHTS.skills +
      seniority * WEIGHTS.seniority +
      location * WEIGHTS.location +
      salary * WEIGHTS.salary,
  );

  const factors: ScoreFactor[] = [
    { label: "Skills overlap", value: skills.value },
    { label: "Seniority fit", value: seniority },
    { label: "Location / remote", value: location },
    { label: "Salary alignment", value: salary },
  ];

  const reasons: string[] = [];
  if (skills.matched >= 2) reasons.push(`Skill overlap ${Math.min(10, skills.matched * 2)}/10`);
  if (location >= 85 && job.mode === "Remote") reasons.push("Remote");
  else if (location >= 85) reasons.push(`${job.mode} fit`);
  if (seniority >= 80) reasons.push("Seniority match");
  if (salary >= 75) reasons.push("Salary fit");
  if (reasons.length === 0) reasons.push("Profile match");

  return { ...job, score, factors, reasons: reasons.slice(0, 3) };
}

export function scoreAndRank(jobs: RawJob[], profile: Profile): ScoredJob[] {
  return jobs.map((j) => scoreJob(j, profile)).sort((a, b) => b.score - a.score);
}
