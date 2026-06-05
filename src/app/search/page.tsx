"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { TopNav } from "@/components/TopNav";
import { Card } from "@/components/ui";

const STEPS = [
  "Building search query from profile",
  "Querying Google Jobs (SERP API)",
  "Enriching with company intel + Glassdoor",
  "Scoring & ranking matches",
];

export default function SearchPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= STEPS.length) {
      const done = setTimeout(() => router.push("/matches"), 600);
      return () => clearTimeout(done);
    }
    const t = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(t);
  }, [step, router]);

  return (
    <div className="flex min-h-screen flex-col">
      <TopNav />
      <main className="mx-auto flex w-full max-w-3xl flex-col items-center px-6 pt-10 text-center">
        <span className="text-[13px] font-medium text-accent-ink">Step 3 / 7 · Live job search</span>

        {/* spinner ring */}
        <div
          className="mt-[18px] grid h-[70px] w-[70px] animate-spin place-items-center rounded-full"
          style={{
            background: "conic-gradient(var(--color-accent) 250deg, var(--color-surf2) 0)",
            animationDuration: "1.4s",
          }}
        >
          <div className="h-[60px] w-[60px] rounded-full bg-paper" />
        </div>

        <h1 className="mt-[18px] text-[19px] font-bold text-ink">Finding your best matches…</h1>
        <p className="mt-[6px] text-sm text-ink2">
          Pulling live listings. This takes a few seconds.
        </p>

        <Card className="mt-6 w-[440px] max-w-full px-4 py-[10px] text-left">
          {STEPS.map((label, i) => {
            const state = i < step ? "done" : i === step ? "active" : "wait";
            return (
              <div key={label} className="flex items-center gap-[10px] py-2">
                <span
                  className="grid h-4 w-4 shrink-0 place-items-center rounded-full border-[1.5px] text-[9px] text-white"
                  style={{
                    background:
                      state === "done"
                        ? "var(--color-accent)"
                        : state === "active"
                          ? "var(--color-accent-soft)"
                          : "#fff",
                    borderColor: state === "wait" ? "var(--color-line2)" : "var(--color-accent)",
                  }}
                >
                  {state === "done" ? "✓" : ""}
                </span>
                <span
                  className="text-[13px]"
                  style={{
                    color: state === "wait" ? "var(--color-ink3)" : "var(--color-ink)",
                    fontWeight: state === "active" ? 600 : 400,
                  }}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </Card>

        {/* skeleton previews */}
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          {[0, 1, 2].map((i) => (
            <Card key={i} className="flex w-[240px] flex-col gap-2 p-[14px] opacity-70">
              <div className="flex gap-[10px]">
                <div className="h-[38px] w-[38px] rounded bg-surf2" />
                <div className="flex grow flex-col gap-[6px]">
                  <div className="h-[10px] w-4/5 rounded bg-surf2" />
                  <div className="h-2 w-1/2 rounded bg-surf2" />
                </div>
              </div>
              <div className="h-2 w-full rounded bg-surf2" />
              <div className="h-2 w-[70%] rounded bg-surf2" />
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
