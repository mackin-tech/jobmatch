import { TopNav } from "@/components/TopNav";
import { Card, Chip, PanelHead } from "@/components/ui";

export default function AlertsPage() {
  return (
    <div className="min-h-screen">
      <TopNav />
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-6 py-8 lg:flex-row">
        {/* create alert */}
        <Card className="flex w-full flex-col gap-[14px] p-6 shadow-card lg:w-[360px] lg:shrink-0">
          <div>
            <h1 className="text-[18px] font-bold text-ink">New job alert</h1>
            <p className="mt-1 text-[13px] text-ink2">
              Get emailed when fresh roles match your search.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="eyebrow">Search</span>
            <input
              placeholder="Role or keyword"
              className="h-[42px] rounded-[10px] border border-line2 bg-paper px-3 text-[14px] text-ink focus:border-accent focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2">
            <span className="eyebrow">Frequency</span>
            <div className="flex gap-[6px]">
              <Chip>Instant</Chip>
              <Chip on>Daily</Chip>
              <Chip>Weekly</Chip>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="eyebrow">Email</span>
            <input
              type="email"
              placeholder="you@email.com"
              className="h-[42px] rounded-[10px] border border-line2 bg-paper px-3 text-[14px] text-ink focus:border-accent focus:outline-none"
            />
          </div>

          <button
            disabled
            className="cursor-not-allowed rounded-[10px] bg-accent/60 px-4 py-[11px] text-[14px] font-semibold text-white"
            title="Email alerts ship next"
          >
            Create alert
          </button>
          <p className="text-[11px] text-ink3">
            Email delivery isn&apos;t wired up yet — this is the alert setup surface.
          </p>
        </Card>

        {/* active alerts — genuinely empty */}
        <div className="flex grow flex-col gap-4">
          <Card className="p-6 shadow-card">
            <PanelHead>Your alerts</PanelHead>
            <div className="grid place-items-center rounded-xl border-[1.5px] border-dashed border-line2 px-6 py-14 text-center">
              <p className="text-[14px] font-semibold text-ink">No alerts yet</p>
              <p className="mt-1 text-[13px] text-ink2">
                Create one on the left and it&apos;ll show up here.
              </p>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
