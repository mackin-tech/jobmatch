import { MinimalNav } from "@/components/TopNav";
import { Btn, Field } from "@/components/ui";

export default function StartPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <MinimalNav />
      <main className="mx-auto w-full max-w-3xl px-6 pt-12 text-center">
        <span className="text-[13px] font-medium text-accent-ink">Step 1 / 7 · Profile ingestion</span>
        <h1 className="mt-3 text-[26px] font-bold tracking-[-0.01em] text-ink">
          Let&apos;s build your candidate profile
        </h1>
        <p className="mt-2 text-sm text-ink2">
          Drop in a CV or paste a LinkedIn URL. We extract the rest.
        </p>

        <div className="mt-9 flex flex-wrap items-stretch justify-center gap-6 text-left">
          {/* Upload tile */}
          <div className="flex w-[360px] flex-col items-center justify-center gap-[14px] rounded-lg border-[1.5px] border-dashed border-line2 p-6 text-center">
            <div
              className="grid h-[46px] w-[46px] place-items-center rounded-[10px] text-[10px] font-semibold text-ink3"
              style={{ backgroundImage: "repeating-linear-gradient(45deg, #e8e6df 0 6px, #f1efe9 6px 12px)" }}
            >
              PDF
            </div>
            <h2 className="text-[15px] font-semibold text-ink">Upload your CV</h2>
            <p className="text-[13px] leading-relaxed text-ink2">
              Drag &amp; drop or browse.
              <br />
              PDF or DOCX, up to 10MB.
            </p>
            <Btn kind="primary" size="sm" href="/profile">
              Choose file
            </Btn>
          </div>

          <div className="flex w-[26px] items-center justify-center">
            <span className="text-xs text-ink3">or</span>
          </div>

          {/* LinkedIn tile */}
          <div className="flex w-[360px] flex-col justify-center gap-[14px] rounded-lg border border-line bg-white p-6">
            <div
              className="grid h-[46px] w-[46px] place-items-center rounded-[10px] text-[10px] font-semibold text-ink3"
              style={{ backgroundImage: "repeating-linear-gradient(45deg, #e8e6df 0 6px, #f1efe9 6px 12px)" }}
            >
              in
            </div>
            <h2 className="text-[15px] font-semibold text-ink">Paste LinkedIn URL</h2>
            <Field placeholder="linkedin.com/in/your-name" />
            <Btn kind="primary" size="sm" href="/profile" className="self-start">
              Import profile
            </Btn>
          </div>
        </div>
      </main>
    </div>
  );
}
