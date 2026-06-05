// App defaults only — no mock content. The job feed is 100% live (SerpAPI).
import type { Preferences } from "./types";

// Default search used for the landing feed and as the single bounded query sent
// to the paid API (see jobs.ts money-leak guard).
export const SEARCH_DEFAULTS = {
  role: "Product Designer",
  location: "United States",
};

export const DEFAULT_PREFERENCES: Preferences = {
  role: SEARCH_DEFAULTS.role,
  location: SEARCH_DEFAULTS.location,
  modes: [], // empty = any work mode
  minSalary: 0,
};
