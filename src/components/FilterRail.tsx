import type { Criteria } from "@/lib/types";
import { Bar, Chip } from "./ui";
import { CriteriaModal } from "./CriteriaModal";

export function FilterRail({ criteria }: { criteria: Criteria }) {
  return (
    <aside className="flex w-[230px] shrink-0 flex-col gap-4 overflow-y-auto border-r border-line bg-paper p-[18px]">
      <div className="flex items-center justify-between">
        <span className="eyebrow">Filters</span>
        <a href="/matches" className="text-xs text-ink3 hover:text-ink2">
          reset
        </a>
      </div>

      {/* Real, working filter: remote + min score submit via GET, preserving q/loc */}
      <form method="get" className="flex flex-col gap-4">
        <input type="hidden" name="q" value={criteria.query} />
        <input type="hidden" name="loc" value={criteria.location} />

        <div className="flex flex-col gap-2">
          <span className="eyebrow">Role type</span>
          <div className="flex flex-wrap gap-[6px]">
            <Chip on>Design</Chip>
            <Chip>Research</Chip>
            <Chip>Ops</Chip>
          </div>
        </div>

        <label className="flex cursor-pointer items-center justify-between">
          <span className="eyebrow">Remote only</span>
          <input type="checkbox" name="remote" value="1" defaultChecked={criteria.remoteOnly} className="accent-accent" />
        </label>

        <div className="flex flex-col gap-2">
          <span className="eyebrow">Min match score</span>
          <input
            type="range"
            name="min"
            min={0}
            max={95}
            step={5}
            defaultValue={criteria.minScore}
            className="w-full accent-accent"
          />
          <span className="text-xs text-ink3">≥ {criteria.minScore || 0}</span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="eyebrow">Salary €/yr</span>
          <Bar pct={62} />
          <span className="text-xs text-ink3">€70k — €100k</span>
        </div>

        <button
          type="submit"
          className="rounded-[7px] border border-accent bg-accent px-3 py-[6px] text-xs font-semibold text-white hover:brightness-95"
        >
          Apply filters
        </button>
      </form>

      <CriteriaModal criteria={criteria} />
    </aside>
  );
}
