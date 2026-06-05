import Link from "next/link";
import type { ReactNode, CSSProperties } from "react";

/* ---- Button ---- */
type BtnProps = {
  children: ReactNode;
  kind?: "default" | "primary" | "ghost";
  size?: "sm" | "lg";
  href?: string;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
};

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-[7px] font-semibold whitespace-nowrap transition-colors cursor-pointer";
const btnSize = { sm: "px-[11px] py-[6px] text-xs", lg: "px-[22px] py-3 text-[15px]" } as const;
const btnKind = {
  default: "border border-line2 bg-white text-ink hover:bg-surf",
  primary: "border border-accent bg-accent text-white hover:brightness-95",
  ghost: "border border-transparent bg-transparent text-ink2 hover:bg-surf",
} as const;

export function Btn({
  children,
  kind = "default",
  size,
  href,
  className = "",
  type = "button",
  onClick,
}: BtnProps) {
  const cls = `${btnBase} ${size ? btnSize[size] : "px-4 py-[9px] text-[13px]"} ${btnKind[kind]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  );
}

/* ---- Chip (filter toggle) ---- */
export function Chip({
  children,
  on,
  soft,
  className = "",
}: {
  children: ReactNode;
  on?: boolean;
  soft?: boolean;
  className?: string;
}) {
  const variant = on
    ? "bg-accent border-accent text-white"
    : soft
      ? "bg-surf border-line text-ink2"
      : "bg-white border-line2 text-ink2";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-[11px] py-[5px] text-xs font-medium whitespace-nowrap ${variant} ${className}`}
    >
      {children}
    </span>
  );
}

/* ---- Tag (skill / meta pill) ---- */
export function Tag({ children, dashed }: { children: ReactNode; dashed?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-[5px] px-2 py-[3px] text-[11px] font-semibold tracking-[0.02em] text-ink2 whitespace-nowrap ${
        dashed ? "border border-dashed border-line2 bg-transparent" : "bg-surf2"
      }`}
    >
      {children}
    </span>
  );
}

/* ---- Match score ring ---- */
export function Score({ value, size = 64 }: { value: number; size?: number }) {
  const deg = Math.round((value / 100) * 360);
  const inner = size - 10;
  return (
    <div
      className="relative grid shrink-0 place-items-center rounded-full"
      style={{
        width: size,
        height: size,
        background: `conic-gradient(var(--color-accent) ${deg}deg, var(--color-surf2) 0)`,
      }}
      aria-label={`Match score ${value} out of 100`}
    >
      <div
        className="flex flex-col items-center justify-center rounded-full bg-white"
        style={{ width: inner, height: inner }}
      >
        <span className="font-bold leading-none text-accent-ink" style={{ fontSize: size * 0.34 }}>
          {value}
        </span>
        <span className="mt-[2px] text-[9px] uppercase tracking-[0.08em] text-ink3">match</span>
      </div>
    </div>
  );
}

/* ---- Progress bar ---- */
export function Bar({ pct, height = 7 }: { pct: number; height?: number }) {
  return (
    <div className="overflow-hidden rounded bg-surf2" style={{ height }}>
      <div className="h-full rounded bg-accent" style={{ width: `${pct}%` }} />
    </div>
  );
}

/* ---- Star rating ---- */
export function Stars({ rating = 4 }: { rating?: number }) {
  const full = Math.round(rating);
  return (
    <span className="text-[13px] tracking-[1px] text-accent" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= full ? "" : "text-line2"}>
          ★
        </span>
      ))}
    </span>
  );
}

/* ---- Avatar ---- */
export function Avatar({ size = 36, children }: { size?: number; children: ReactNode }) {
  return (
    <div
      className="grid shrink-0 place-items-center rounded-full border border-line bg-surf2 font-bold text-ink2"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {children}
    </div>
  );
}

/* ---- Company logo placeholder (striped) ---- */
export function LogoPH({ size = 44, label = "LOGO" }: { size?: number; label?: string }) {
  return (
    <div
      className="grid shrink-0 place-items-center rounded-lg border border-line text-[10px] font-semibold text-ink3"
      style={{
        width: size,
        height: size,
        backgroundImage:
          "repeating-linear-gradient(45deg, #e8e6df 0 6px, #f1efe9 6px 12px)",
      }}
    >
      {label}
    </div>
  );
}

/* ---- Section eyebrow header inside cards ---- */
export function PanelHead({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <span className="eyebrow">{children}</span>
      {right}
    </div>
  );
}

/* ---- Divider ---- */
export function Divider({ style }: { style?: CSSProperties }) {
  return <div className="h-px bg-line" style={style} />;
}

/* ---- Read-only field display (label + bordered value) ---- */
export function Field({
  label,
  value,
  placeholder,
  select,
  className = "",
}: {
  label?: string;
  value?: string;
  placeholder?: string;
  select?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-[6px] ${className}`}>
      {label && <span className="eyebrow">{label}</span>}
      <div
        className={`flex h-[38px] items-center rounded-[7px] border border-line2 bg-white px-3 text-[13px] ${
          value ? "text-ink" : "text-ink3"
        }`}
      >
        <span>{value || placeholder || " "}</span>
        {select && <span className="ml-auto text-ink3">▾</span>}
      </div>
    </div>
  );
}

/* ---- Static toggle switch (visual) ---- */
export function Toggle({ on = true, size = "md" }: { on?: boolean; size?: "sm" | "md" }) {
  const dims = size === "sm" ? { w: 36, h: 20, knob: 16 } : { w: 40, h: 22, knob: 18 };
  return (
    <span
      className="relative inline-block shrink-0 rounded-full"
      style={{ width: dims.w, height: dims.h, background: on ? "var(--color-accent)" : "var(--color-surf2)" }}
    >
      <span
        className="absolute top-[2px] rounded-full bg-white transition-all"
        style={{ width: dims.knob, height: dims.knob, [on ? "right" : "left"]: 2 } as CSSProperties}
      />
    </span>
  );
}

/* ---- Card ---- */
export function Card({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={`rounded-lg border border-line bg-white ${className}`} style={style}>
      {children}
    </div>
  );
}
