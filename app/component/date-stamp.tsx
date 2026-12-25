"use client";

/** Orange film-camera date stamp: 'YY MM DD, today's date. */
export function DateStamp({ className = "" }: { className?: string }) {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return (
    <span suppressHydrationWarning className={`date-stamp font-mono tabular-nums ${className}`}>
      &apos;{p(d.getFullYear() % 100)} {p(d.getMonth() + 1)} {p(d.getDate())}
    </span>
  );
}
