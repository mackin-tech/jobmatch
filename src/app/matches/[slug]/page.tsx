import Link from "next/link";
import { notFound } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { Bar, Btn, Card, Divider, LogoPH, PanelHead, Score, Stars } from "@/components/ui";
import { criteriaFrom, getMatch } from "@/lib/jobs";

export const dynamic = "force-dynamic";

export default async function JobDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const criteria = criteriaFrom(await searchParams);
  const { job } = await getMatch(slug, criteria);
  if (!job) notFound();

  const hasIntel = Boolean(job.companyIntel || job.rating != null);

  return (
    <div className="flex min-h-screen flex-col">
      <TopNav />
      <main className="mx-auto w-full max-w-5xl px-8 py-5">
        <Link href="/matches" className="text-xs text-ink3 hover:text-ink2">
          ← Back to matches
        </Link>

        <div className="mt-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-[14px]">
            <LogoPH size={56} />
            <div className="flex flex-col gap-1">
              <h1 className="text-[19px] font-bold text-ink">{job.title}</h1>
              <p className="text-xs text-ink3">
                {job.company} · {job.location}
                {job.salary ? ` · ${job.salary}` : ""}
                {job.postedAt ? ` · ${job.postedAt}` : ""}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Score value={job.score} size={62} />
            <div className="flex flex-col gap-2">
              <Btn kind="primary" href={job.applyUrl ?? "#"}>
                Apply
              </Btn>
              <Btn size="sm">Save</Btn>
            </div>
          </div>
        </div>

        <Divider style={{ margin: "16px 0" }} />

        <div className="flex flex-col gap-5 md:flex-row">
          {/* main column */}
          <div className="flex grow flex-col gap-4">
            {job.overview && (
              <section>
                <PanelHead>Role overview</PanelHead>
                <p className="text-[13px] leading-relaxed text-ink2">{job.overview}</p>
              </section>
            )}
            {job.responsibilities?.length ? (
              <section>
                <PanelHead>Responsibilities</PanelHead>
                <ul className="flex flex-col gap-2">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="flex gap-2 text-[13px] leading-relaxed text-ink2">
                      <span className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full bg-accent" />
                      {r}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {job.requirements?.length ? (
              <section>
                <PanelHead>Requirements</PanelHead>
                <ul className="flex flex-col gap-2">
                  {job.requirements.map((r) => (
                    <li key={r} className="flex gap-2 text-[13px] leading-relaxed text-ink2">
                      <span className="mt-[7px] h-[5px] w-[5px] shrink-0 rounded-full bg-accent" />
                      {r}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
            {!job.overview && !job.responsibilities?.length && (
              <p className="text-[13px] text-ink3">
                Full description available on the original posting.
                {job.via ? ` Sourced ${job.via}.` : ""}
              </p>
            )}
          </div>

          {/* sidebar */}
          <div className="flex w-full flex-col gap-[14px] md:w-[320px] md:shrink-0">
            {hasIntel && (
              <Card className="p-4">
                <PanelHead>Company intelligence</PanelHead>
                {job.companyIntel && (
                  <p className="text-[13px] leading-relaxed text-ink2">{job.companyIntel}</p>
                )}
                {job.rating != null && (
                  <>
                    <Divider style={{ margin: "14px 0" }} />
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col gap-1">
                        <span className="text-[30px] font-bold leading-none text-ink">
                          {job.rating.toFixed(1)}
                        </span>
                        <Stars rating={job.rating} />
                      </div>
                      <div className="flex flex-col gap-1 text-right">
                        <span className="text-xs text-ink3">Glassdoor</span>
                        <span className="text-[13px] text-ink">{job.reviews}</span>
                      </div>
                    </div>
                    {job.glassdoorSummary && (
                      <div className="mt-3 rounded-[7px] bg-surf p-[10px]">
                        <span className="text-[13px] italic text-ink2">“{job.glassdoorSummary}”</span>
                      </div>
                    )}
                  </>
                )}
              </Card>
            )}

            <Card className="p-4">
              <PanelHead>Why this scored {job.score}</PanelHead>
              <div className="flex flex-col gap-1">
                {job.factors.map((f) => (
                  <div key={f.label} className="flex items-center gap-[10px] py-[5px]">
                    <span className="w-[120px] shrink-0 text-xs text-ink3">{f.label}</span>
                    <div className="grow">
                      <Bar pct={f.value} />
                    </div>
                    <span className="font-mono text-xs text-ink3">{f.value}</span>
                  </div>
                ))}
              </div>
            </Card>

            {job.applyUrl && (
              <a
                href={job.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-xs text-accent-ink hover:underline"
              >
                View original posting ↗
              </a>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
