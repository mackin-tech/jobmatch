import Link from "next/link";
import { notFound } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { Bar, Btn, Card, Divider, PanelHead, Score } from "@/components/ui";
import { Logo } from "@/components/Logo";
import { getMatch } from "@/lib/jobs";

export const dynamic = "force-dynamic";

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { job } = await getMatch(slug);
  if (!job) notFound();

  const meta = [job.mode, job.salary, job.postedAt, job.via?.replace(/^via /, "")].filter(Boolean);

  return (
    <div className="min-h-screen">
      <TopNav />
      <main className="mx-auto w-full max-w-5xl px-6 py-7">
        <Link href="/matches" className="text-[13px] text-ink3 hover:text-ink2">
          ← Back to jobs
        </Link>

        <div className="mt-4 flex flex-col gap-5 rounded-2xl border border-line bg-white p-6 shadow-card sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Logo src={job.logo} name={job.company} size={60} />
            <div className="flex flex-col gap-1">
              <h1 className="text-[22px] font-bold tracking-[-0.01em] text-ink">{job.title}</h1>
              <p className="text-[13px] text-ink2">{job.company}</p>
              <div className="mt-1 flex flex-wrap gap-[6px] text-xs text-ink3">
                {meta.map((m) => (
                  <span key={m} className="rounded-md bg-surf px-2 py-1 font-medium text-ink2">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Score value={job.score} size={68} />
            <div className="flex flex-col gap-2">
              {job.applyUrl ? (
                <Btn kind="primary" href={job.applyUrl}>
                  Apply ↗
                </Btn>
              ) : (
                <Btn kind="primary">Apply</Btn>
              )}
              <Btn size="sm">Save</Btn>
            </div>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-5 md:flex-row">
          <div className="flex grow flex-col gap-5">
            {job.overview && (
              <Card className="p-6 shadow-card">
                <PanelHead>Role overview</PanelHead>
                <p className="text-[14px] leading-relaxed text-ink2">{job.overview}</p>
              </Card>
            )}

            {job.responsibilities?.length ? (
              <Card className="p-6 shadow-card">
                <PanelHead>What you&apos;ll do</PanelHead>
                <ul className="flex flex-col gap-[10px]">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex gap-[10px] text-[14px] leading-relaxed text-ink2">
                      <span className="mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full bg-accent" />
                      {r}
                    </li>
                  ))}
                </ul>
              </Card>
            ) : null}

            {job.requirements?.length ? (
              <Card className="p-6 shadow-card">
                <PanelHead>What they&apos;re looking for</PanelHead>
                <ul className="flex flex-col gap-[10px]">
                  {job.requirements.map((r) => (
                    <li key={r} className="flex gap-[10px] text-[14px] leading-relaxed text-ink2">
                      <span className="mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full bg-accent" />
                      {r}
                    </li>
                  ))}
                </ul>
              </Card>
            ) : null}

            {!job.overview && !job.responsibilities?.length && (
              <Card className="p-6 shadow-card">
                <p className="text-[14px] text-ink2">
                  This listing&apos;s full description lives on the original posting
                  {job.via ? ` (${job.via.replace(/^via /, "")})` : ""}.
                </p>
                {job.applyUrl && (
                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-[13px] font-semibold text-accent-ink hover:underline"
                  >
                    Open original posting ↗
                  </a>
                )}
              </Card>
            )}
          </div>

          <div className="flex w-full flex-col gap-4 md:w-[300px] md:shrink-0">
            <Card className="p-6 shadow-card">
              <PanelHead>Why this scored {job.score}</PanelHead>
              <div className="flex flex-col gap-[10px]">
                {job.factors.map((f) => (
                  <div key={f.label} className="flex flex-col gap-[6px]">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-ink2">{f.label}</span>
                      <span className="font-mono text-ink3">{f.value}</span>
                    </div>
                    <Bar pct={f.value} />
                  </div>
                ))}
              </div>
              <Divider style={{ margin: "16px 0 12px" }} />
              <div className="flex flex-wrap gap-[6px]">
                {job.reasons.map((r) => (
                  <span
                    key={r}
                    className="rounded-full bg-accent-soft px-[10px] py-1 text-[11px] font-semibold text-accent-ink"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
