import { TopNav } from "@/components/TopNav";
import { Bar, Btn, Card, Chip, Field, LogoPH, PanelHead, Score, Toggle } from "@/components/ui";
import { ALERTS, PROFILE } from "@/lib/data";

const PREVIEW_MATCHES: [string, number][] = [
  ["Senior Product Designer · Northwind", 94],
  ["Lead UX Designer · Castor", 88],
  ["Staff Designer · Pelo", 83],
];

export default function AlertsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopNav />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-[30px] py-5 lg:flex-row">
        {/* create alert */}
        <Card className="flex w-full flex-col gap-[14px] p-[18px] lg:w-[360px] lg:shrink-0">
          <h1 className="text-[19px] font-bold text-ink">New job alert</h1>

          <div className="rounded-[7px] bg-surf p-3">
            <span className="eyebrow">Tied to criteria</span>
            <div className="mt-2 flex flex-wrap gap-[6px]">
              <Chip soft>Design</Chip>
              <Chip soft>Remote · EU</Chip>
              <Chip soft>≥ €75k</Chip>
            </div>
          </div>

          <div className="flex flex-col gap-[6px]">
            <span className="eyebrow">Frequency</span>
            <div className="flex gap-[6px]">
              <Chip>Instant</Chip>
              <Chip on>Daily</Chip>
              <Chip>Weekly</Chip>
            </div>
          </div>

          <div className="flex flex-col gap-[6px]">
            <span className="eyebrow">Only notify above score</span>
            <Bar pct={80} />
            <span className="text-xs text-ink3">≥ 80 match</span>
          </div>

          <Field label="Send to" value={PROFILE.email} />

          <div className="flex items-center justify-between">
            <span className="text-[13px] font-semibold text-ink">Alert active</span>
            <Toggle on />
          </div>

          <Btn kind="primary">Create alert</Btn>
        </Card>

        {/* existing + preview */}
        <div className="flex grow flex-col gap-4">
          <Card className="p-[18px]">
            <PanelHead right={<span className="text-xs text-ink3">{ALERTS.length} active</span>}>
              Your alerts
            </PanelHead>
            {ALERTS.map((a) => (
              <div
                key={a.name}
                className="flex items-center justify-between gap-3 border-t border-line py-[10px]"
              >
                <div className="flex min-w-0 grow flex-col gap-1">
                  <span className="text-[13px] font-semibold text-ink whitespace-nowrap">{a.name}</span>
                  <span className="text-xs text-ink3">
                    {a.detail} · last sent {a.lastSent}
                  </span>
                </div>
                <div className="flex items-center gap-[10px]">
                  <span className="text-xs text-ink3">edit · delete</span>
                  <Toggle on={a.active} size="sm" />
                </div>
              </div>
            ))}
          </Card>

          {/* email preview */}
          <Card className="overflow-hidden p-0">
            <div className="flex items-center justify-between bg-surf px-4 py-[10px]">
              <span className="eyebrow">Email preview</span>
              <span className="font-mono text-xs text-ink3">digest template</span>
            </div>
            <div className="p-4">
              <h2 className="text-[15px] font-semibold text-ink">3 new matches above 80 ↗</h2>
              <p className="mb-[10px] text-xs text-ink3">
                Hi {PROFILE.name.split(" ")[0]} — fresh roles that fit your profile:
              </p>
              {PREVIEW_MATCHES.map(([title, s]) => (
                <div
                  key={title}
                  className="flex items-center justify-between border-t border-line py-2"
                >
                  <div className="flex items-center gap-[10px]">
                    <LogoPH size={30} label="" />
                    <span className="text-[13px] text-ink">{title}</span>
                  </div>
                  <Score value={s} size={40} />
                </div>
              ))}
              <Btn kind="primary" size="sm" href="/matches" className="mt-3">
                View all matches →
              </Btn>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
