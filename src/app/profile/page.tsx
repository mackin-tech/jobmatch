import { TopNav } from "@/components/TopNav";
import { Avatar, Btn, Card, Chip, Divider, PanelHead, Tag } from "@/components/ui";
import { PROFILE } from "@/lib/data";

export default function ProfilePage() {
  const identityRows: [string, string][] = [
    ["Seniority", PROFILE.seniority],
    ["Role category", PROFILE.roleCategory],
    ["Industry", PROFILE.industry],
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <TopNav />
      <main className="mx-auto w-full max-w-5xl px-[30px] py-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[13px] font-medium text-accent-ink">
              Step 2 / 7 · AI profile analysis
            </span>
            <h1 className="text-[19px] font-bold text-ink">Review your extracted profile</h1>
          </div>
          <Btn kind="primary" href="/search">
            Looks good — find jobs →
          </Btn>
        </div>

        <div className="mt-5 flex flex-col gap-5 lg:flex-row">
          {/* identity + preferences */}
          <Card className="w-full p-[18px] lg:w-[360px] lg:shrink-0">
            <div className="flex items-center gap-3">
              <Avatar size={52}>{PROFILE.initials}</Avatar>
              <div className="flex flex-col gap-1">
                <h2 className="text-[15px] font-semibold text-ink">
                  {PROFILE.name} <span className="text-xs font-normal text-ink3">✎ edit</span>
                </h2>
                <p className="text-xs text-ink3">{PROFILE.title}</p>
              </div>
            </div>

            <Divider style={{ margin: "16px 0" }} />

            {identityRows.map(([k, v]) => (
              <div key={k} className="flex items-center justify-between py-[7px]">
                <span className="text-xs text-ink3">{k}</span>
                <span className="text-[13px] font-semibold text-ink whitespace-nowrap">{v}</span>
              </div>
            ))}

            <Divider style={{ margin: "12px 0" }} />

            <span className="eyebrow">Job type</span>
            <div className="my-2 flex flex-wrap gap-[6px]">
              {(["Remote", "Hybrid", "On-site"] as const).map((m) => {
                const on = PROFILE.preferredModes.includes(m);
                return (
                  <Chip key={m} on={on} soft={!on}>
                    {m}
                  </Chip>
                );
              })}
            </div>

            <div className="mt-2 flex gap-5">
              <div className="flex flex-col gap-1">
                <span className="eyebrow">Location</span>
                <span className="text-[13px] text-ink">{PROFILE.location}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="eyebrow">Salary exp.</span>
                <span className="text-[13px] text-ink">{PROFILE.salaryExpectation}</span>
              </div>
            </div>
          </Card>

          {/* skills + strengths */}
          <div className="flex grow flex-col gap-4">
            <Card className="p-[18px]">
              <PanelHead>Key skills · extracted</PanelHead>
              <div className="flex flex-wrap gap-2">
                {PROFILE.skills.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
                <Tag dashed>+ add</Tag>
              </div>
            </Card>

            <div className="flex flex-col gap-4 md:flex-row">
              <Card className="grow p-[18px]">
                <PanelHead>Strengths</PanelHead>
                <ul className="flex flex-col gap-2">
                  {PROFILE.strengths.map((s) => (
                    <li key={s} className="text-[13px] leading-relaxed text-ink2">
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
              <Card className="grow p-[18px]">
                <PanelHead>Growth areas</PanelHead>
                <ul className="flex flex-col gap-2">
                  {PROFILE.growthAreas.map((s) => (
                    <li key={s} className="text-[13px] leading-relaxed text-ink2">
                      {s}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
