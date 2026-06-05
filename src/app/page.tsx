"use client";

import { useState } from "react";

type Job = {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  tags: string[];
};

const SAMPLE_JOBS: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    company: "Northwind Labs",
    location: "Remote (US)",
    type: "Full-time",
    salary: "$150k to $185k",
    tags: ["React", "TypeScript", "Next.js"],
  },
  {
    id: 2,
    title: "Product Designer",
    company: "Coastline",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$120k to $145k",
    tags: ["Figma", "Design Systems"],
  },
  {
    id: 3,
    title: "Data Analyst",
    company: "Brightpath",
    location: "Remote (Global)",
    type: "Contract",
    salary: "$60 to $80 / hr",
    tags: ["SQL", "Python", "Dashboards"],
  },
];

export default function Home() {
  const [query, setQuery] = useState("");

  const jobs = SAMPLE_JOBS.filter((job) => {
    const haystack = `${job.title} ${job.company} ${job.location} ${job.tags.join(" ")}`.toLowerCase();
    return haystack.includes(query.toLowerCase());
  });

  return (
    <div className="min-h-full bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-5">
          <span className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            JFT · Job Finder
          </span>
          <span className="text-sm text-zinc-500 dark:text-zinc-400">
            {jobs.length} open roles
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Find your next role
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Search a starter set of jobs. Wire this up to a real source when you are ready.
        </p>

        <div className="mt-6">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, company, location, or skill"
            className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-zinc-300"
          />
        </div>

        <ul className="mt-8 flex flex-col gap-4">
          {jobs.map((job) => (
            <li
              key={job.id}
              className="rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    {job.title}
                  </h2>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {job.company} · {job.location}
                  </p>
                </div>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  {job.type}
                </span>
              </div>
              <p className="mt-3 font-medium text-zinc-900 dark:text-zinc-50">{job.salary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </li>
          ))}

          {jobs.length === 0 && (
            <li className="rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
              No jobs match &quot;{query}&quot;.
            </li>
          )}
        </ul>
      </main>
    </div>
  );
}
