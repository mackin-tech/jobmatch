"use client";

import { useState } from "react";

/** Company logo from the live feed, with a clean monogram fallback. */
export function Logo({ src, name, size = 46 }: { src?: string; name: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        onError={() => setFailed(true)}
        className="shrink-0 rounded-[10px] border border-line bg-white object-contain"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      className="grid shrink-0 place-items-center rounded-[10px] border border-line bg-surf font-bold text-ink2"
      style={{ width: size, height: size, fontSize: size * 0.34 }}
    >
      {initials || "·"}
    </div>
  );
}
