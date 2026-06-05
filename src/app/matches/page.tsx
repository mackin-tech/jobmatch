import { TopNav } from "@/components/TopNav";
import { FilterRail } from "@/components/FilterRail";
import { JobCard } from "@/components/JobCard";
import { criteriaFrom, getMatches } from "@/lib/jobs";

export const dynamic = "force-dynamic";

export default async function MatchesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const criteria = criteriaFrom(sp);
  const { jobs, live, total } = await getMatches(criteria);

  return (
    <div className="flex h-screen flex-col">
      <TopNav />
      <div className="flex min-h-0 grow">
        <FilterRail criteria={criteria} />

        <main className="flex min-w-0 grow flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-[19px] font-bold text-ink">{total} matches</h1>
              <span className="flex items-center gap-[6px] text-xs text-ink3">
                <span
                  className="h-[7px] w-[7px] rounded-full"
                  style={{ background: live ? "var(--color-accent)" : "var(--color-line2)" }}
                />
                {live ? "Live · Google Jobs via SerpAPI" : "Demo data · live search unavailable"}
              </span>
            </div>
            <form method="get" className="flex items-center gap-[10px]">
              <input
                name="q"
                defaultValue={sp.q?.toString() ?? ""}
                placeholder="🔍  refine keywords"
                className="h-[38px] w-[220px] rounded-[7px] border border-line2 bg-white px-3 text-[13px] text-ink placeholder:text-ink3 focus:border-accent focus:outline-none"
              />
              <input
                name="loc"
                defaultValue={sp.loc?.toString() ?? ""}
                placeholder="location"
                className="h-[38px] w-[140px] rounded-[7px] border border-line2 bg-white px-3 text-[13px] text-ink placeholder:text-ink3 focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                className="h-[38px] rounded-[7px] border border-accent bg-accent px-4 text-[13px] font-semibold text-white hover:brightness-95"
              >
                Search
              </button>
            </form>
          </div>

          <div className="flex flex-col gap-3 overflow-y-auto px-6 py-4">
            {jobs.length === 0 ? (
              <div className="grid place-items-center rounded-lg border-[1.5px] border-dashed border-line2 px-6 py-16 text-center">
                <p className="text-sm text-ink2">No matches for these filters.</p>
                <p className="mt-1 text-xs text-ink3">Try widening keywords or lowering the minimum score.</p>
              </div>
            ) : (
              jobs.map((job) => <JobCard key={job.slug} job={job} />)
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
