import Link from "next/link";
import type { ScoredJob } from "@/lib/types";
import { Btn, Chip, LogoPH, Score, Stars, Tag } from "./ui";

export function JobCard({ job }: { job: ScoredJob }) {
  return (
    <div className="flex gap-4 rounded-lg border border-line bg-white p-4 transition-colors hover:border-line2">
      <LogoPH size={46} />

      <div className="flex grow flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <Link
              href={`/matches/${job.slug}`}
              className="text-[15px] font-semibold text-ink hover:text-accent-ink"
            >
              {job.title}
            </Link>
            <p className="text-xs text-ink3">
              {job.company} · {job.location}
            </p>
          </div>
          <Score value={job.score} size={58} />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Tag>{job.mode}</Tag>
          {job.salary && <Tag>{job.salary}</Tag>}
          {job.postedAt && <span className="text-xs text-ink3">{job.postedAt}</span>}
          {job.rating != null && (
            <span className="flex items-center gap-1">
              <Stars rating={job.rating} />
              <span className="text-xs text-ink3">
                {job.rating} · {job.reviews}
              </span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-[6px]">
          <span className="text-xs font-semibold text-ink2">Why:</span>
          {job.reasons.map((r) => (
            <Chip key={r} soft>
              {r}
            </Chip>
          ))}
        </div>
      </div>

      <div className="flex w-24 flex-col justify-center gap-2">
        <Btn kind="primary" size="sm" href={`/matches/${job.slug}`}>
          View
        </Btn>
        <Btn size="sm">Save</Btn>
      </div>
    </div>
  );
}
