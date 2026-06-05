import type { Criteria } from "@/lib/types";

const MODES = ["Remote", "Hybrid", "On-site"] as const;

export function FilterRail({ criteria }: { criteria: Criteria }) {
  return (
    <aside className="hidden w-[230px] shrink-0 lg:block">
      <form method="get" className="sticky top-[74px] flex flex-col gap-5 rounded-2xl border border-line bg-white p-5 shadow-card">
        <div className="flex items-center justify-between">
          <span className="eyebrow">Refine</span>
          <a href="/matches" className="text-xs text-ink3 hover:text-ink2">
            reset
          </a>
        </div>

        <input type="hidden" name="q" value={criteria.query} />
        <input type="hidden" name="loc" value={criteria.location} />

        <label className="flex cursor-pointer items-center justify-between">
          <span className="text-[13px] font-medium text-ink">Remote only</span>
          <input
            type="checkbox"
            name="remote"
            value="1"
            defaultChecked={criteria.remoteOnly}
            className="h-4 w-4 accent-accent"
          />
        </label>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-medium text-ink">Min match</span>
            <span className="font-mono text-xs text-ink3">≥ {criteria.minScore || 0}</span>
          </div>
          <input
            type="range"
            name="min"
            min={0}
            max={90}
            step={5}
            defaultValue={criteria.minScore}
            className="w-full accent-accent"
          />
        </div>

        <div className="flex flex-col gap-2">
          <span className="eyebrow">Work mode</span>
          <div className="flex flex-wrap gap-[6px]">
            {MODES.map((m) => (
              <span
                key={m}
                className="rounded-full border border-line2 bg-white px-[11px] py-[5px] text-xs font-medium text-ink2"
              >
                {m}
              </span>
            ))}
          </div>
          <span className="text-[11px] text-ink3">Type a mode in search to filter.</span>
        </div>

        <button
          type="submit"
          className="rounded-[8px] border border-accent bg-accent px-3 py-[8px] text-[13px] font-semibold text-white transition-[filter] hover:brightness-95"
        >
          Apply
        </button>
      </form>
    </aside>
  );
}
