import { TopNav } from "@/components/TopNav";
import { FilterRail } from "@/components/FilterRail";
import { JobCard } from "@/components/JobCard";
import { criteriaFrom, getMatches } from "@/lib/jobs";
import { SEARCH_DEFAULTS } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function MatchesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const criteria = criteriaFrom(sp);
  const { jobs, live, unavailable, total } = await getMatches(criteria);

  return (
    <div className="min-h-screen">
      <TopNav />

      {/* search hero */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto max-w-5xl px-6 py-8">
          <h1 className="text-[26px] font-bold tracking-[-0.02em] text-ink">Find your next role</h1>
          <p className="mt-1 text-[14px] text-ink2">
            Live listings from Google Jobs, ranked by how well they match your search.
          </p>

          <form method="get" className="mt-5 flex flex-col gap-2 sm:flex-row">
            <div className="flex grow items-center gap-2 rounded-[10px] border border-line2 bg-paper px-3 focus-within:border-accent">
              <span className="text-ink3">🔍</span>
              <input
                name="q"
                defaultValue={sp.q?.toString() ?? ""}
                placeholder={`Role or keyword (e.g. ${SEARCH_DEFAULTS.role})`}
                className="h-[46px] grow bg-transparent text-[14px] text-ink placeholder:text-ink3 focus:outline-none"
              />
            </div>
            <input
              name="loc"
              defaultValue={sp.loc?.toString() ?? ""}
              placeholder="Location"
              className="h-[46px] rounded-[10px] border border-line2 bg-paper px-3 text-[14px] text-ink placeholder:text-ink3 focus:border-accent focus:outline-none sm:w-[200px]"
            />
            <button
              type="submit"
              className="h-[46px] rounded-[10px] bg-accent px-6 text-[14px] font-semibold text-white transition-[filter] hover:brightness-95"
            >
              Search
            </button>
          </form>

          <div className="mt-4 flex items-center gap-2 text-[13px] text-ink2">
            <span
              className="h-[8px] w-[8px] rounded-full"
              style={{ background: live ? "var(--color-accent)" : "var(--color-line2)" }}
            />
            <span className="font-semibold text-ink">{total}</span>
            {total === 1 ? "match" : "matches"}
            <span className="text-ink3">
              · {live ? "Live · Google Jobs via SerpAPI" : "Live feed unavailable"}
            </span>
          </div>
        </div>
      </section>

      {/* results */}
      <div className="mx-auto flex max-w-5xl gap-6 px-6 py-7">
        <FilterRail criteria={criteria} />

        <main className="flex min-w-0 grow flex-col gap-3">
          {unavailable ? (
            <Unavailable />
          ) : jobs.length === 0 ? (
            <Empty />
          ) : (
            jobs.map((job, i) => (
              <div key={job.slug} className="rise" style={{ animationDelay: `${Math.min(i, 8) * 35}ms` }}>
                <JobCard job={job} />
              </div>
            ))
          )}
        </main>
      </div>
    </div>
  );
}

function Empty() {
  return (
    <div className="grid place-items-center rounded-2xl border-[1.5px] border-dashed border-line2 bg-white px-6 py-20 text-center">
      <p className="text-[15px] font-semibold text-ink">No roles match your filters</p>
      <p className="mt-1 text-[13px] text-ink2">Try a broader keyword or lower the minimum match score.</p>
      <a
        href="/matches"
        className="mt-4 rounded-[8px] border border-line2 bg-white px-4 py-2 text-[13px] font-semibold text-ink hover:bg-surf"
      >
        Clear filters
      </a>
    </div>
  );
}

function Unavailable() {
  return (
    <div className="grid place-items-center rounded-2xl border border-line bg-white px-6 py-20 text-center shadow-card">
      <p className="text-[15px] font-semibold text-ink">Live jobs are temporarily unavailable</p>
      <p className="mt-1 max-w-md text-[13px] text-ink2">
        The job feed didn&apos;t return results right now. This usually clears on its own. Try again
        in a moment.
      </p>
      <a
        href="/matches"
        className="mt-4 rounded-[8px] bg-accent px-4 py-2 text-[13px] font-semibold text-white hover:brightness-95"
      >
        Retry
      </a>
    </div>
  );
}
