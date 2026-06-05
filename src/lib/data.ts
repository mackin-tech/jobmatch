// Static demo data for the JobMatch screens. In production this comes from the
// profile parser, the SERP job search, and the enrichment pipeline.

export type ScoreFactor = { label: string; value: number };

export type Job = {
  slug: string;
  title: string;
  company: string;
  location: string;
  mode: "Remote" | "Hybrid" | "On-site";
  salary: string;
  score: number;
  rating: number;
  reviews: string;
  reasons: string[];
  overview: string;
  responsibilities: string[];
  requirements: string[];
  factors: ScoreFactor[];
  companyIntel: string;
  glassdoorSummary: string;
};

export const JOBS: Job[] = [
  {
    slug: "northwind-senior-product-designer",
    title: "Senior Product Designer",
    company: "Northwind",
    location: "Remote · EU",
    mode: "Remote",
    salary: "€85–100k",
    score: 94,
    rating: 4,
    reviews: "1.2k reviews",
    reasons: ["Skill overlap 9/10", "Remote", "Salary fit"],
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
    factors: [
      { label: "Skills overlap", value: 90 },
      { label: "Seniority fit", value: 95 },
      { label: "Location / remote", value: 100 },
      { label: "Salary alignment", value: 78 },
    ],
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
    score: 88,
    rating: 4,
    reviews: "430 reviews",
    reasons: ["Seniority match", "Design systems"],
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
    factors: [
      { label: "Skills overlap", value: 85 },
      { label: "Seniority fit", value: 96 },
      { label: "Location / remote", value: 70 },
      { label: "Salary alignment", value: 92 },
    ],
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
    score: 81,
    rating: 3,
    reviews: "86 reviews",
    reasons: ["Industry: SaaS", "Remote"],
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
    factors: [
      { label: "Skills overlap", value: 80 },
      { label: "Seniority fit", value: 78 },
      { label: "Location / remote", value: 100 },
      { label: "Salary alignment", value: 74 },
    ],
    companyIntel:
      "Early-stage SaaS company, fully remote, ~45 people. Lean design team of two.",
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
    score: 79,
    rating: 4,
    reviews: "210 reviews",
    reasons: ["Staff level", "Remote"],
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
    factors: [
      { label: "Skills overlap", value: 82 },
      { label: "Seniority fit", value: 88 },
      { label: "Location / remote", value: 100 },
      { label: "Salary alignment", value: 85 },
    ],
    companyIntel:
      "Growth-stage consumer-health company, remote across the EU, ~260 people.",
    glassdoorSummary:
      "Reviewers value the mission and compensation; some cite reorg churn.",
  },
  {
    slug: "hark-ux-lead-growth",
    title: "UX Lead, Growth",
    company: "Hark",
    location: "Berlin · Hybrid",
    mode: "Hybrid",
    salary: "€80–98k",
    score: 76,
    rating: 3,
    reviews: "150 reviews",
    reasons: ["Growth focus", "Hybrid"],
    overview:
      "Lead UX for Hark's growth surfaces: onboarding, activation, and monetization experiments.",
    responsibilities: [
      "Own the onboarding and activation experience.",
      "Run a steady cadence of experiments with the growth pod.",
    ],
    requirements: [
      "5+ years in product design with growth experience.",
      "Comfortable with experimentation and data.",
    ],
    factors: [
      { label: "Skills overlap", value: 78 },
      { label: "Seniority fit", value: 80 },
      { label: "Location / remote", value: 68 },
      { label: "Salary alignment", value: 80 },
    ],
    companyIntel:
      "Consumer marketplace, ~120 people, Berlin HQ with hybrid working.",
    glassdoorSummary:
      "Mixed but improving; reviewers note strong growth team, busy roadmap.",
  },
  {
    slug: "vela-senior-ux-designer",
    title: "Senior UX Designer",
    company: "Vela",
    location: "Remote · EU",
    mode: "Remote",
    salary: "€74–88k",
    score: 72,
    rating: 4,
    reviews: "98 reviews",
    reasons: ["Remote", "Industry fit"],
    overview:
      "Design core flows for Vela's scheduling product with a small, senior team.",
    responsibilities: [
      "Design and ship core scheduling and calendar flows.",
      "Contribute to a shared component library.",
    ],
    requirements: [
      "5+ years in UX/product design.",
      "Strong interaction design fundamentals.",
    ],
    factors: [
      { label: "Skills overlap", value: 74 },
      { label: "Seniority fit", value: 76 },
      { label: "Location / remote", value: 100 },
      { label: "Salary alignment", value: 70 },
    ],
    companyIntel:
      "Bootstrapped productivity company, fully remote, ~30 people.",
    glassdoorSummary:
      "Small sample; consistently positive on autonomy and work-life balance.",
  },
];

export function getJob(slug: string): Job | undefined {
  return JOBS.find((j) => j.slug === slug);
}

export const PROFILE = {
  name: "Alex Kim",
  initials: "AK",
  title: "Senior Product Designer",
  email: "alex.kim@email.com",
  seniority: "Senior (6–9 yrs)",
  roleCategory: "Product / UX Design",
  industry: "SaaS · Fintech",
  location: "Berlin · EU",
  salaryExpectation: "€75–95k",
  jobTypes: [
    { label: "Remote", state: "on" as const },
    { label: "Hybrid", state: "off" as const },
    { label: "On-site", state: "soft" as const },
  ],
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

export type AlertItem = {
  name: string;
  detail: string;
  lastSent: string;
  active: boolean;
};

export const ALERTS: AlertItem[] = [
  {
    name: "Senior Design · Remote EU",
    detail: "Daily · ≥80",
    lastSent: "6h ago",
    active: true,
  },
  {
    name: "UX roles · Berlin",
    detail: "Weekly · ≥70",
    lastSent: "2d ago",
    active: true,
  },
];

export const MATCH_COUNT = 142;
