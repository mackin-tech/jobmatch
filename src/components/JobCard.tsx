import Link from "next/link";
import type { ScoredJob } from "@/lib/types";
import { Btn, Chip, Score } from "./ui";
import { Logo } from "./Logo";

export function JobCard({ job }: { job: ScoredJob }) {
  return (
    <Link
      href={`/matches/${job.slug}`}
      className="group flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition-all hover:-translate-y-px hover:border-line2 hover:shadow-lift"
    >
      <Logo src={job.logo} name={job.company} size={48} />

      <div className="flex min-w-0 grow flex-col gap-[10px]">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[16px] font-semibold text-ink group-hover:text-accent-ink">
              {job.title}
            </h3>
            <p className="truncate text-[13px] text-ink2">
              {job.company} · {job.location}
            </p>
          </div>
          <Score value={job.score} size={56} />
        </div>

        <div className="flex flex-wrap items-center gap-[6px] text-xs text-ink3">
          <span className="rounded-md bg-surf px-2 py-1 font-medium text-ink2">{job.mode}</span>
          {job.salary && <span className="rounded-md bg-surf px-2 py-1 font-medium text-ink2">{job.salary}</span>}
          {job.postedAt && <span>· {job.postedAt}</span>}
          {job.via && <span>· {job.via.replace(/^via /, "")}</span>}
        </div>

        <div className="flex flex-wrap items-center gap-[6px]">
          {job.reasons.map((r) => (
            <Chip key={r} soft>
              {r}
            </Chip>
          ))}
          <span className="ml-auto hidden text-xs font-semibold text-accent-ink group-hover:inline">
            View →
          </span>
        </div>
      </div>
    </Link>
  );
}

/** Compact button row variant used where a non-link footer is needed. */
export function JobCardActions({ slug, applyUrl }: { slug: string; applyUrl?: string }) {
  return (
    <div className="flex gap-2">
      <Btn kind="primary" size="sm" href={`/matches/${slug}`}>
        View
      </Btn>
      {applyUrl && (
        <Btn size="sm" href={applyUrl}>
          Apply
        </Btn>
      )}
    </div>
  );
}
