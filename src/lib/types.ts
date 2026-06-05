// Live-data-only job types. No mock personas or seeded listings — everything
// renders from the live SerpAPI feed.

export type ScoreFactor = { label: string; value: number };

export type WorkMode = "Remote" | "Hybrid" | "On-site";

export type RawJob = {
  slug: string;
  title: string;
  company: string;
  location: string;
  mode: WorkMode;
  logo?: string;
  salary?: string;
  salaryRange?: [number, number];
  overview?: string;
  responsibilities?: string[];
  requirements?: string[];
  applyUrl?: string;
  postedAt?: string;
  postedDays?: number;
  via?: string;
};

export type ScoredJob = RawJob & {
  score: number;
  factors: ScoreFactor[];
  reasons: string[];
};

// What the user is looking for. Drives the ranking. No fake identity — just
// the search intent, with neutral defaults until the user refines.
export type Preferences = {
  role: string;
  location: string;
  modes: WorkMode[];
  minSalary: number; // in thousands; 0 = no minimum
};

export type Criteria = {
  query: string;
  location: string;
  remoteOnly: boolean;
  minScore: number;
};
