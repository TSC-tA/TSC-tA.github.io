"use client";

import { useEffect, useState } from "react";

/** Five-light start sequence. Animated purely in CSS (see globals.css); shown once per session, click to skip. */
export default function LightsOut() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    try {
      sessionStorage.setItem("lights-out", "1");
    } catch {}
    const t = setTimeout(() => setGone(true), 2600);
    return () => clearTimeout(t);
  }, []);
  if (gone) return null;
  return (
    <div
      className="lights-out fixed inset-0 z-[90] grid cursor-pointer place-items-center bg-carbon-950"
      onClick={() => setGone(true)}
      role="presentation"
      aria-hidden
    >
      <div className="flex flex-col items-center gap-6">
        <div className="flex gap-3 border border-white/10 bg-black/60 p-3 sm:gap-4 sm:p-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="lamp block h-9 w-9 rounded-full sm:h-12 sm:w-12" />
          ))}
        </div>
        <p className="label">Loading telemetry · click to skip</p>
      </div>
    </div>
  );
}
