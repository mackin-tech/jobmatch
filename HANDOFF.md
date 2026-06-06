# JobMatch — Handoff & Ownership Guide

This document is everything you need to take JobMatch over end to end: run it,
deploy it, own the accounts, and understand how it works. Written for the new
owner. No prior context required.

Last updated: 2026-06-06.

---

## 1. What this is, in plain English

JobMatch is a website where someone searches for a job (a role plus a location),
and it shows **real, live job listings** pulled from Google Jobs. Each listing
gets a **match score from 1 to 100** based on how well it fits the search, plus a
breakdown of why. Click a job to see the full description and an **Apply** link
that goes to the original posting.

It is a working product, not a mockup. Everything on screen is live data.

**Live site (current owner's deploy):** https://jft-theta.vercel.app

> That URL lives under the previous owner's Vercel account. As the new owner you
> will stand up your own deploy (Section 6). Treat the URL above as a reference,
> not something you control.

---

## 2. Tech stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (design tokens in `src/app/globals.css`)
- **SerpAPI** (Google Jobs engine) for live listings — the only external service
- **Vercel** for hosting

There is **no database** and **no backend service** beyond Vercel's serverless
functions. State is not persisted (see Section 9).

---

## 3. Where things live (repo map)

```
src/
  app/
    layout.tsx              Root layout, fonts, metadata
    page.tsx                "/" redirects to /matches
    globals.css             Design tokens (colors, fonts, shadows)
    matches/page.tsx        Dashboard: search hero + ranked live results
    matches/[slug]/page.tsx Job detail: description + score breakdown + apply
    preferences/page.tsx    Search preferences form
    alerts/page.tsx         Alert setup UI (not yet wired to email)
    saved/page.tsx          Saved jobs (empty state; not yet persisted)
  components/
    TopNav.tsx              Top navigation
    JobCard.tsx             A job in the results list
    FilterRail.tsx          Refine panel (remote, min score)
    Logo.tsx                Company logo with monogram fallback
    ui.tsx                  Shared primitives (Score ring, Chip, Bar, etc.)
  lib/
    serpapi.ts              Server-only SerpAPI client (reads the key)
    scoring.ts              Pure match-scoring algorithm
    jobs.ts                 Orchestrates fetch + score + filter (security guard)
    data.ts                 App defaults (no mock content)
    types.ts                Shared TypeScript types
.env.example                Documents the one required env var
next.config.ts              Pins the workspace root
```

---

## 4. How it works (data flow)

1. A visitor opens `/matches` (optionally with `?q=` and `?loc=`).
2. `src/lib/jobs.ts` calls `src/lib/serpapi.ts`, which queries SerpAPI's Google
   Jobs engine using `process.env.serpapi`.
3. Raw results are normalized into a clean `Job` shape (title, company, location,
   mode, salary, logo, posted date, apply URL).
4. `src/lib/scoring.ts` scores each job (role relevance, freshness, work mode,
   pay signal) and ranks them.
5. The page renders the ranked list; the detail page shows the score breakdown.

If SerpAPI is unavailable (no key, error, rate cap), the app shows a clean
"live feed unavailable" state. **There is no mock/demo data.**

---

## 5. Run it locally

```bash
npm install
cp .env.example .env.local
# open .env.local and paste your SerpAPI key after `serpapi=`
npm run dev
# visit http://localhost:3000
```

Verify a production build before deploying:

```bash
npm run build
```

---

## 6. Deploy it (make it yours)

You have two paths. **Path B (recommended)** gives you true end-to-end ownership.

### Path A — take over the existing Vercel project
The previous owner transfers the Vercel project to you (Vercel dashboard →
Project → Settings → Advanced → Transfer). You then own the deploy and its env
vars. Simple, but you inherit their project/URL.

### Path B — stand up your own (recommended)
1. Put this code in **your own** GitHub repo (see Section 8 for the export).
2. Create a **new Vercel project** and import that repo
   (https://vercel.com/new). Framework auto-detects as Next.js.
3. Add the env var (Section 7).
4. Deploy. Vercel gives you your own URL.

Either way, the build command is the Next.js default (`next build`); no special
configuration is required.

---

## 7. Environment variables

Exactly one is required: **`serpapi`**.

| Variable | Value comes from | Where to set it |
| --- | --- | --- |
| `serpapi` | Your SerpAPI key — https://serpapi.com/manage-api-key | Vercel project env vars (mark **Sensitive**), all environments |

Dashboard link (replace `<team>`/`<project>` with yours):

```
https://vercel.com/<team>/<project>/settings/environment-variables
```

Notes:
- Use the variable name **exactly** `serpapi` (lowercase). The code reads
  `process.env.serpapi`.
- Mark it **Sensitive** so it can't be read back or leaked.
- Paste the value with **no quotes and no trailing spaces**.
- After adding it, trigger a redeploy so functions pick it up.
- An old `RAPIDAPI_KEY` may still exist in the previous owner's project. It is
  **unused** by the current code and can be deleted.

---

## 8. The code export

You were given the code as a self-contained export (a git bundle and/or a zip).

**From the git bundle (keeps full history):**
```bash
git clone jobmatch.bundle jobmatch
cd jobmatch
npm install
```

**From the zip:** unzip it, then `npm install` inside.

Then push to your own GitHub:
```bash
git remote remove origin 2>/dev/null
git remote add origin https://github.com/<you>/jobmatch.git
git push -u origin main
```

The export contains **no secrets** (verified). You supply your own `serpapi` key
via `.env.local` locally and Vercel env vars in production.

---

## 9. Security model (read this before going public)

This is a public site that calls a **paid/metered** API (SerpAPI). The guard
against an open money-leak is built into the code:

- The SerpAPI key is in a **server-only** module (`src/lib/serpapi.ts`); it never
  reaches the browser.
- The paid call is made with **one fixed query**, cached for an hour by Vercel's
  Data Cache. The visitor's typed keywords/location only **re-rank and filter the
  already-fetched results in memory** — they do **not** trigger new paid calls.
- Result: no matter how much anonymous traffic hits the site, SerpAPI spend stays
  bounded to a few calls per day.

**If you want to let visitors run arbitrary live searches** (any role, any
location, each hitting SerpAPI), you must add a real **rate limiter** and a
**spend cap** first (e.g. Upstash Redis on Vercel's free tier, keyed per IP).
Do not remove the fixed-query guard without adding that, or anonymous traffic can
exhaust your SerpAPI quota and bill.

Other notes:
- On Vercel's Hobby plan you cannot password-protect the production domain, which
  is why the guard is enforced in app code. On a Pro plan you could also add
  Vercel Authentication.
- No automation-bypass tokens are active (one was created during development and
  revoked).

---

## 10. Known limitations & gotchas

- **Match score is relevance-based, not a personalized candidate match.** There
  is no candidate profile. The original plan parsed a LinkedIn profile via a
  RapidAPI provider, but that provider was **discontinued** (every endpoint
  returns "no longer providing this service"), so it was removed. To do real
  personalized matching you would add a profile input and score against it
  (`src/lib/scoring.ts` is where that logic lives).
- **SerpAPI free tier is ~100 searches/month** and has **sparse coverage for some
  non-US queries** (for example "product designer" in Germany returns nothing).
  The default search is US-based for that reason.
- **Saved jobs and email alerts are UI shells.** The screens exist but nothing is
  persisted and no email is sent. Wiring these needs a database and an email
  provider (Section 11).
- Company logos come from the live feed and fall back to a monogram when missing.

---

## 11. Roadmap / sensible next steps

In rough priority order:

1. **Rate limiting + spend cap** (Upstash Redis) so you can safely open up
   arbitrary live search. Prerequisite for everything user-facing below.
2. **Persisted Saved jobs** — add a database (Vercel Postgres/Neon or Supabase)
   and auth (Clerk is a one-click Vercel integration).
3. **Working email alerts** — a scheduled job (Vercel Cron) that re-runs a saved
   search and emails new matches (Resend is a clean fit).
4. **Personalized match scoring** — collect a candidate profile (skills,
   seniority, salary, location) and score against it.
5. **More job sources** — SerpAPI also exposes other engines; or add LinkedIn via
   a maintained provider.

---

## 12. Quick reference

```bash
npm install            # install deps
npm run dev            # local dev at :3000
npm run build          # production build + typecheck
npm start              # run the production build
npm run lint           # lint
```

- One secret: `serpapi` (SerpAPI key).
- No database, no other services.
- Live site (previous owner): https://jft-theta.vercel.app
- SerpAPI dashboard: https://serpapi.com/dashboard

Questions about a specific file? Start at `src/lib/jobs.ts` (the orchestrator)
and follow its imports.
