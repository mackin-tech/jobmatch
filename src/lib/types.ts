// Shared job/profile types. A RawJob is what a source (SerpAPI or demo data)
// provides; scoring turns it into a ScoredJob by adding score/factors/reasons.

export type ScoreFactor = { label: string; value: number };

export type WorkMode = "Remote" | "Hybrid" | "On-site";

export type RawJob = {
  slug: string;
  title: string;
  company: string;
  location: string;
  mode: WorkMode;
  salary?: string;
  /** Parsed numeric salary range in thousands (e.g. [85, 100]) when known. */
  salaryRange?: [number, number];
  overview?: string;
  responsibilities?: string[];
  requirements?: string[];
  applyUrl?: string;
  postedAt?: string;
  via?: string;
  // Enrichment fields — present only for curated demo data; live results
  // leave these undefined and the UI hides the blocks (never shows blanks).
  rating?: number;
  reviews?: string;
  companyIntel?: string;
  glassdoorSummary?: string;
};

export type ScoredJob = RawJob & {
  score: number;
  factors: ScoreFactor[];
  reasons: string[];
};

export type Profile = {
  name: string;
  initials: string;
  title: string;
  email: string;
  seniority: string;
  /** Coarse seniority rank used by scoring: 1 junior … 5 staff/principal. */
  seniorityRank: number;
  roleCategory: string;
  roleKeywords: string[];
  industry: string;
  location: string;
  searchLocation: string;
  preferredModes: WorkMode[];
  salaryExpectation: string;
  salaryRange: [number, number];
  skills: string[];
  strengths: string[];
  growthAreas: string[];
};

export type Criteria = {
  query: string;
  location: string;
  remoteOnly: boolean;
  minScore: number;
};

export type AlertItem = {
  name: string;
  detail: string;
  lastSent: string;
  active: boolean;
};
