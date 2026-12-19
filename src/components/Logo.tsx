import Link from "next/link";
/** Placeholder wordmark. Replace with LCFE's official logo (public/brand/) when supplied. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Lagos Commodities & Futures Exchange, home" className={`inline-flex items-center gap-3 ${className}`}>
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
        <rect x="1" y="1" width="32" height="32" fill="none" stroke="#d4b66a" strokeWidth="1.2" />
        <path d="M9 24V10m0 14h9M18 24l7-14" stroke="#d4b66a" strokeWidth="1.6" fill="none" strokeLinecap="square" />
      </svg>
      <span className="leading-none">
        <span className="block font-display text-xl tracking-[0.12em] text-white">LCFE</span>
        <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-white/60 sm:block">Lagos Commodities &amp; Futures Exchange</span>
      </span>
    </Link>
  );
}
