import { TopNav } from "@/components/TopNav";
import { Card, PanelHead } from "@/components/ui";
import { SEARCH_DEFAULTS } from "@/lib/data";

const MODES = ["Remote", "Hybrid", "On-site"] as const;

export default function PreferencesPage() {
  return (
    <div className="min-h-screen">
      <TopNav />
      <main className="mx-auto w-full max-w-2xl px-6 py-8">
        <h1 className="text-[22px] font-bold tracking-[-0.01em] text-ink">Search preferences</h1>
        <p className="mt-1 text-[14px] text-ink2">
          Set what you&apos;re looking for. These tune how live roles are ranked.
        </p>

        <Card className="mt-6 p-6 shadow-card">
          <form method="get" action="/matches" className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <PanelHead>Role or title</PanelHead>
              <input
                name="q"
                defaultValue={SEARCH_DEFAULTS.role}
                placeholder="e.g. Product Designer"
                className="h-[44px] rounded-[10px] border border-line2 bg-paper px-3 text-[14px] text-ink focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <PanelHead>Location</PanelHead>
              <input
                name="loc"
                defaultValue={SEARCH_DEFAULTS.location}
                placeholder="e.g. United States"
                className="h-[44px] rounded-[10px] border border-line2 bg-paper px-3 text-[14px] text-ink focus:border-accent focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <PanelHead>Work mode</PanelHead>
              <label className="flex cursor-pointer items-center gap-2 text-[14px] text-ink">
                <input type="checkbox" name="remote" value="1" className="h-4 w-4 accent-accent" />
                Remote only
              </label>
              <div className="flex flex-wrap gap-[6px] pt-1">
                {MODES.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-line2 bg-white px-[11px] py-[5px] text-xs font-medium text-ink2"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="mt-1 self-start rounded-[10px] bg-accent px-6 py-[11px] text-[14px] font-semibold text-white transition-[filter] hover:brightness-95"
            >
              Search jobs →
            </button>
          </form>
        </Card>
      </main>
    </div>
  );
}
