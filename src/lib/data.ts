// Curated demo data. Used as the graceful fallback when the live SerpAPI
// search is unavailable (no key locally, rate-capped, or an API error).

import type { Profile, RawJob, AlertItem } from "./types";

export type { AlertItem } from "./types";

export const RAW_JOBS: RawJob[] = [
  {
    slug: "northwind-senior-product-designer",
    title: "Senior Product Designer",
    company: "Northwind",
    location: "Remote · EU",
    mode: "Remote",
    salary: "€85–100k",
    salaryRange: [85, 100],
    via: "via LinkedIn",
    postedAt: "2 days ago",
    overview:
      "Own the end-to-end design of Northwind's core analytics product, from early discovery through polished delivery. You'll partner closely with product and engineering to ship a coherent, well-considered experience.",
    responsibilities: [
      "Lead design for a major product area, balancing strategy and craft.",
      "Run discovery, prototype fast, and validate with real users.",
      "Grow and steward the design system alongside two other designers.",
    ],
    requirements: [
      "6+ years designing complex B2B SaaS products.",
      "Fluency with Figma, prototyping, and design systems.",
    ],
    rating: 4,
    reviews: "1.2k reviews",
    companyIntel:
      "Series B fintech infrastructure company, ~180 people, remote-first across the EU. Strong design culture with a dedicated research function.",
    glassdoorSummary:
      "Reviewers praise the autonomy and the calibre of the design team, with some noting fast-moving roadmaps.",
  },
  {
    slug: "castor-labs-lead-ux-designer",
    title: "Lead UX Designer",
    company: "Castor Labs",
    location: "Berlin · Hybrid",
    mode: "Hybrid",
    salary: "€90–110k",
    salaryRange: [90, 110],
    via: "via Glassdoor",
    postedAt: "1 week ago",
    overview:
      "Set the UX direction for Castor's developer tooling suite and mentor a small team of product designers.",
    responsibilities: [
      "Define UX strategy across the product portfolio.",
      "Mentor three designers and raise the craft bar.",
      "Partner with research to close the loop on key flows.",
    ],
    requirements: [
      "7+ years in UX, with team leadership experience.",
      "Track record building and scaling design systems.",
    ],
    rating: 4,
    reviews: "430 reviews",
    companyIntel:
      "Developer-tools startup, ~90 people, Berlin HQ with hybrid expectations of two days on-site.",
    glassdoorSummary:
      "Employees highlight smart colleagues and interesting problems; a few mention the on-site days as a trade-off.",
  },
  {
    slug: "ovid-product-designer-platform",
    title: "Product Designer, Platform",
    company: "Ovid",
    location: "Remote · Global",
    mode: "Remote",
    salary: "€78–92k",
    salaryRange: [78, 92],
    via: "via Indeed",
    postedAt: "3 days ago",
    overview:
      "Design the platform primitives, permissions, and settings surfaces that the rest of Ovid builds on.",
    responsibilities: [
      "Own platform-level flows: auth, permissions, billing.",
      "Create reusable patterns other teams adopt.",
    ],
    requirements: [
      "4+ years in product design, ideally platform or infra surfaces.",
      "Comfortable designing for complex, stateful systems.",
    ],
    rating: 3,
    reviews: "86 reviews",
    companyIntel: "Early-stage SaaS company, fully remote, ~45 people. Lean design team of two.",
    glassdoorSummary:
      "A smaller review set; sentiment is positive on flexibility, mixed on process maturity.",
  },
  {
    slug: "pelo-staff-designer",
    title: "Staff Designer",
    company: "Pelo",
    location: "Remote · EU",
    mode: "Remote",
    salary: "€95k+",
    salaryRange: [95, 120],
    via: "via LinkedIn",
    postedAt: "5 days ago",
    overview:
      "Operate as an individual-contributor design leader across Pelo's most ambiguous, high-leverage problems.",
    responsibilities: [
      "Drive cross-team design initiatives without direct reports.",
      "Set quality bars and design principles org-wide.",
    ],
    requirements: [
      "8+ years, with staff-level IC experience.",
      "Strong systems thinking and written communication.",
    ],
    rating: 4,
    reviews: "210 reviews",
    companyIntel: "Growth-stage consumer-health company, remote across the EU, ~260 people.",
    glassdoorSummary: "Reviewers value the mission and compensation; some cite reorg churn.",
  },
  {
    slug: "hark-ux-lead-growth",
    title: "UX Lead, Growth",
    company: "Hark",
    location: "Berlin · Hybrid",
    mode: "Hybrid",
    salary: "€80–98k",
    salaryRange: [80, 98],
    via: "via Glassdoor",
    postedAt: "1 week ago",
    overview: "Lead UX for Hark's growth surfaces: onboarding, activation, and monetization experiments.",
    responsibilities: [
      "Own the onboarding and activation experience.",
      "Run a steady cadence of experiments with the growth pod.",
    ],
    requirements: [
      "5+ years in product design with growth experience.",
      "Comfortable with experimentation and data.",
    ],
    rating: 3,
    reviews: "150 reviews",
    companyIntel: "Consumer marketplace, ~120 people, Berlin HQ with hybrid working.",
    glassdoorSummary: "Mixed but improving; reviewers note strong growth team, busy roadmap.",
  },
  {
    slug: "vela-senior-ux-designer",
    title: "Senior UX Designer",
    company: "Vela",
    location: "Remote · EU",
    mode: "Remote",
    salary: "€74–88k",
    salaryRange: [74, 88],
    via: "via Indeed",
    postedAt: "4 days ago",
    overview: "Design core flows for Vela's scheduling product with a small, senior team.",
    responsibilities: [
      "Design and ship core scheduling and calendar flows.",
      "Contribute to a shared component library.",
    ],
    requirements: ["5+ years in UX/product design.", "Strong interaction design fundamentals."],
    rating: 4,
    reviews: "98 reviews",
    companyIntel: "Bootstrapped productivity company, fully remote, ~30 people.",
    glassdoorSummary: "Small sample; consistently positive on autonomy and work-life balance.",
  },
];

export const PROFILE: Profile = {
  name: "Alex Kim",
  initials: "AK",
  title: "Senior Product Designer",
  email: "alex.kim@email.com",
  seniority: "Senior (6–9 yrs)",
  seniorityRank: 4,
  roleCategory: "Product / UX Design",
  roleKeywords: ["product designer", "ux designer", "ux", "product design", "designer"],
  industry: "SaaS · Fintech",
  location: "Remote · US",
  searchLocation: "United States",
  preferredModes: ["Remote", "Hybrid"],
  salaryExpectation: "$120–160k",
  salaryRange: [120, 160],
  skills: [
    "Design systems",
    "Figma",
    "User research",
    "Prototyping",
    "Roadmapping",
    "A/B testing",
    "Accessibility",
    "Design ops",
    "SQL",
  ],
  strengths: [
    "Deep design-systems expertise across multi-team orgs.",
    "Strong end-to-end ownership from discovery to delivery.",
    "Comfortable pairing with engineering on complex surfaces.",
  ],
  growthAreas: [
    "Limited recent people-management experience.",
    "Quantitative analysis is a developing area.",
    "Less exposure to native mobile patterns.",
  ],
};

export const ALERTS: AlertItem[] = [
  { name: "Senior Design · Remote EU", detail: "Daily · ≥80", lastSent: "6h ago", active: true },
  { name: "UX roles · Berlin", detail: "Weekly · ≥70", lastSent: "2d ago", active: true },
];

export const DEFAULT_CRITERIA = {
  query: "product designer",
  location: "United States",
  remoteOnly: false,
  minScore: 0,
};
