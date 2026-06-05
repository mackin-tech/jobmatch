import { Bar, Btn, Chip, Field } from "./ui";
import { CriteriaModal } from "./CriteriaModal";

export function FilterRail() {
  return (
    <aside className="flex w-[230px] shrink-0 flex-col gap-4 border-r border-line bg-paper p-[18px]">
      <div className="flex items-center justify-between">
        <span className="eyebrow">Filters</span>
        <button className="text-xs text-ink3 hover:text-ink2">reset</button>
      </div>

      <div className="flex flex-col gap-2">
        <span className="eyebrow">Role type</span>
        <div className="flex flex-wrap gap-[6px]">
          <Chip on>Design</Chip>
          <Chip>Research</Chip>
          <Chip>Ops</Chip>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="eyebrow">Work mode</span>
        <div className="flex flex-wrap gap-[6px]">
          <Chip on>Remote</Chip>
          <Chip>Hybrid</Chip>
        </div>
      </div>

      <Field label="Location" value="Berlin · EU" />

      <div className="flex flex-col gap-[6px]">
        <span className="eyebrow">Salary €/yr</span>
        <Bar pct={62} />
        <span className="text-xs text-ink3">€70k — €100k</span>
      </div>

      <div className="flex flex-col gap-[6px]">
        <span className="eyebrow">Min match score</span>
        <Bar pct={70} />
        <span className="text-xs text-ink3">≥ 70</span>
      </div>

      <Btn kind="primary" size="sm">
        Apply filters
      </Btn>

      <CriteriaModal />
    </aside>
  );
}
