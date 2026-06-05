"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Avatar } from "./ui";

const NAV = [
  { label: "Matches", href: "/matches" },
  { label: "Saved", href: "/saved" },
  { label: "Alerts", href: "/alerts" },
  { label: "Profile", href: "/profile" },
];

export function Brand() {
  return (
    <Link href="/matches" className="flex items-center gap-2 text-base font-bold tracking-[-0.01em] text-ink">
      <span className="h-[22px] w-[22px] rounded-md bg-accent" />
      JobMatch
    </Link>
  );
}

export function TopNav() {
  const pathname = usePathname();
  return (
    <header className="flex h-[54px] items-center gap-[18px] border-b border-line bg-white px-[22px]">
      <Brand />
      <nav className="ml-2 flex grow items-center gap-5">
        {NAV.map((item) => {
          const active =
            pathname === item.href || (item.href === "/matches" && pathname.startsWith("/matches"));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[13px] ${active ? "font-semibold text-ink" : "font-medium text-ink2 hover:text-ink"}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <Avatar size={30}>AK</Avatar>
    </header>
  );
}

/* Minimal brand-only top bar for onboarding / search screens. */
export function MinimalNav({ right }: { right?: React.ReactNode }) {
  return (
    <header className="flex h-[54px] items-center border-b border-line bg-white px-[22px]">
      <Brand />
      <div className="grow" />
      {right}
    </header>
  );
}
