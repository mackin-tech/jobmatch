"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { label: "Jobs", href: "/matches" },
  { label: "Saved", href: "/saved" },
  { label: "Alerts", href: "/alerts" },
  { label: "Preferences", href: "/preferences" },
];

export function Brand() {
  return (
    <Link href="/matches" className="flex items-center gap-[10px] text-[17px] font-bold tracking-[-0.02em] text-ink">
      <span className="grid h-[26px] w-[26px] place-items-center rounded-[8px] bg-accent text-[13px] font-black text-white">
        J
      </span>
      JobMatch
    </Link>
  );
}

export function TopNav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 flex h-[58px] items-center gap-7 border-b border-line bg-paper/90 px-6 backdrop-blur-md">
      <Brand />
      <nav className="flex grow items-center gap-1">
        {NAV.map((item) => {
          const active =
            pathname === item.href || (item.href === "/matches" && pathname.startsWith("/matches"));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-md px-3 py-[6px] text-[13px] transition-colors ${
                active ? "bg-surf font-semibold text-ink" : "font-medium text-ink2 hover:bg-surf/60 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <Link
        href="/matches"
        className="rounded-[7px] border border-line2 bg-white px-3 py-[7px] text-[13px] font-semibold text-ink hover:bg-surf"
      >
        New search
      </Link>
    </header>
  );
}

export function MinimalNav({ right }: { right?: React.ReactNode }) {
  return (
    <header className="flex h-[58px] items-center border-b border-line bg-paper px-6">
      <Brand />
      <div className="grow" />
      {right}
    </header>
  );
}
