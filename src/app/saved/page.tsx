import { TopNav } from "@/components/TopNav";

export default function SavedPage() {
  return (
    <div className="min-h-screen">
      <TopNav />
      <main className="mx-auto w-full max-w-4xl px-6 py-8">
        <h1 className="text-[22px] font-bold tracking-[-0.01em] text-ink">Saved jobs</h1>
        <div className="mt-6 grid place-items-center rounded-2xl border-[1.5px] border-dashed border-line2 bg-white px-6 py-20 text-center">
          <p className="text-[15px] font-semibold text-ink">Nothing saved yet</p>
          <p className="mt-1 text-[13px] text-ink2">Save a role from its detail page to keep it here.</p>
          <a
            href="/matches"
            className="mt-4 rounded-[8px] bg-accent px-4 py-2 text-[13px] font-semibold text-white hover:brightness-95"
          >
            Browse jobs
          </a>
        </div>
      </main>
    </div>
  );
}
