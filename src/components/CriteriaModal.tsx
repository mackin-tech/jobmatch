"use client";

import { useState } from "react";
import type { Criteria } from "@/lib/types";
import { Bar, Btn, Chip, Divider, Field } from "./ui";

export function CriteriaModal({ criteria }: { criteria: Criteria }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="text-xs font-medium text-accent-ink hover:underline"
      >
        Adjust criteria →
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-ink/30 p-6"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-[560px] rounded-lg border border-line bg-white p-[22px] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[19px] font-bold text-ink">Adjust your criteria</h2>
              <button onClick={() => setOpen(false)} className="text-ink3 hover:text-ink">
                ✕
              </button>
            </div>
            <p className="mt-1 text-xs text-ink3">Changes re-run the live search instantly.</p>
            <Divider style={{ margin: "14px 0" }} />

            <div className="flex gap-5">
              <div className="flex grow flex-col gap-[14px]">
                <div className="flex flex-col gap-[6px]">
                  <span className="eyebrow">Role type</span>
                  <div className="flex flex-wrap gap-[6px]">
                    <Chip on>Design</Chip>
                    <Chip on>Research</Chip>
                    <Chip>Mgmt</Chip>
                  </div>
                </div>
                <Field label="Location" value="Berlin · EU" />
                <div className="flex flex-col gap-[6px]">
                  <span className="eyebrow">Work mode</span>
                  <div className="flex flex-wrap gap-[6px]">
                    <Chip on>Remote</Chip>
                    <Chip>Hybrid</Chip>
                    <Chip>On-site</Chip>
                  </div>
                </div>
              </div>

              <div className="flex grow flex-col gap-[14px]">
                <div className="flex flex-col gap-[6px]">
                  <span className="eyebrow">Salary range €/yr</span>
                  <Bar pct={62} />
                  <span className="text-xs text-ink3">€70k — €100k</span>
                </div>
                <Field label="Seniority" value="Senior" select />
                <div className="flex flex-col gap-[6px]">
                  <span className="eyebrow">Min match score</span>
                  <Bar pct={70} />
                  <span className="text-xs text-ink3">≥ 70</span>
                </div>
              </div>
            </div>

            <Divider style={{ margin: "16px 0" }} />
            <div className="flex items-center justify-between">
              <span className="text-xs text-ink3">Re-runs the live search instantly</span>
              <div className="flex gap-[10px]">
                <Btn onClick={() => setOpen(false)}>Cancel</Btn>
                <Btn
                  kind="primary"
                  href={`/matches?q=${encodeURIComponent(criteria.query)}&loc=${encodeURIComponent(criteria.location)}`}
                >
                  Apply &amp; re-search
                </Btn>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
