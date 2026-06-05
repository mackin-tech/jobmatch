import { TopNav } from "@/components/TopNav";
import { Btn } from "@/components/ui";

export default function SavedPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <TopNav />
      <main className="mx-auto w-full max-w-5xl px-[30px] py-6">
        <h1 className="text-[19px] font-bold text-ink">Saved jobs</h1>
        <div className="mt-5 grid place-items-center rounded-lg border-[1.5px] border-dashed border-line2 px-6 py-16 text-center">
          <p className="text-sm text-ink2">You haven&apos;t saved any jobs yet.</p>
          <p className="mt-1 text-xs text-ink3">
            Tap “Save” on a match to keep it here for later.
          </p>
          <Btn kind="primary" size="sm" href="/matches" className="mt-4">
            Browse matches
          </Btn>
        </div>
      </main>
    </div>
  );
}
