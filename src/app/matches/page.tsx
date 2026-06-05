import { TopNav } from "@/components/TopNav";
import { FilterRail } from "@/components/FilterRail";
import { JobCard } from "@/components/JobCard";
import { Field } from "@/components/ui";
import { JOBS, MATCH_COUNT } from "@/lib/data";

export default function MatchesPage() {
  return (
    <div className="flex h-screen flex-col">
      <TopNav />
      <div className="flex min-h-0 grow">
        <FilterRail />

        <main className="flex min-w-0 grow flex-col">
          <div className="flex items-center justify-between border-b border-line px-6 py-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-[19px] font-bold text-ink">{MATCH_COUNT} matches</h1>
              <span className="text-xs text-ink3">Live · refreshed 4m ago</span>
            </div>
            <div className="flex items-center gap-[10px]">
              <Field placeholder="🔍  refine keywords" className="w-[220px]" />
              <Field value="Sort: Match score" select className="w-[170px]" />
            </div>
          </div>

          <div className="flex flex-col gap-3 overflow-y-auto px-6 py-4">
            {JOBS.map((job) => (
              <JobCard key={job.slug} job={job} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
