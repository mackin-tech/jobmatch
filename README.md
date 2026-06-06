# JobMatch

A live job search app. It pulls real listings from Google Jobs (via SerpAPI),
ranks them by how well they match the search, and shows each role's details with
a transparent match-score breakdown and an apply link.

Built with Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Quick start

```bash
npm install
cp .env.example .env.local      # then paste your SerpAPI key into .env.local
npm run dev                     # http://localhost:3000
```

Without a SerpAPI key the app runs fine but shows a "live feed unavailable"
state (there is no mock data). Add the key to see real jobs.

## Environment

One variable, `serpapi` (your SerpAPI key). See `.env.example`. Get a key at
https://serpapi.com/manage-api-key. In production, set it as a **Sensitive**
environment variable in Vercel, never in a committed file.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build + type check |
| `npm start` | Run the production build locally |
| `npm run lint` | Lint |

## How it works

- `src/lib/serpapi.ts` — server-only SerpAPI client. Reads `process.env.serpapi`,
  normalizes Google Jobs results, caches each query for an hour, and returns
  `null` (never throws) when unavailable.
- `src/lib/scoring.ts` — pure relevance scoring (role match, freshness, work
  mode, pay signal) with a per-factor breakdown.
- `src/lib/jobs.ts` — orchestrates fetch + score + filter. **Security:** the
  paid API is only ever called with one fixed, cached query so a public page
  cannot run up the bill; user keywords/location re-rank and filter in memory.
- `src/app/matches` — the dashboard and job detail pages.

## Deploy

Deploys to Vercel. Set the `serpapi` env var in the Vercel project, then push or
run `vercel --prod`. See **HANDOFF.md** for the full ownership and deployment
guide.

## Status / known limits

- Match score is relevance-based (not a personalized candidate match). A real
  candidate profile would need a profile source; the original LinkedIn parsing
  provider was discontinued and removed.
- SerpAPI free tier is ~100 searches/month and has sparse coverage for some
  non-US queries.
- Saved jobs and email alerts are UI shells, not yet wired to storage/email.

See **HANDOFF.md** for the complete handoff, architecture, and roadmap.
