"use client";

import dynamic from "next/dynamic";

// WebGL only runs in the browser; load it after the page so it never blocks first paint.
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

export function HeroCanvas({ className }: { className?: string }) {
  return (
    <div aria-hidden className={className}>
      <HeroScene />
    </div>
  );
}
