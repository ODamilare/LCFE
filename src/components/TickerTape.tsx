import { DATA_MODE, getSnapshot } from "@/lib/sample-data";
import { SampleBadge } from "./SampleBadge";

export function TickerTape() {
  const quotes = getSnapshot();
  const items = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {quotes.map((q) => (
        <li key={q.symbol + hidden} className="flex items-center gap-2.5 px-5 font-mono text-[11px] tabular-nums">
          <span className="text-white/60">{q.symbol}</span>
          <span className="text-white">{q.last.toFixed(2)}</span>
          <span className={q.chg >= 0 ? "text-emerald-400" : "text-rose-400"}>{q.chg >= 0 ? "▲" : "▼"} {Math.abs(q.chgPct).toFixed(2)}%</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="flex h-8 items-center border-b border-white/10 bg-forest-950/80 backdrop-blur" role="region" aria-label="Market ticker">
      {DATA_MODE === "sample" && <div className="z-10 hidden h-full items-center border-r border-white/10 bg-forest-950 px-4 sm:flex"><SampleBadge label="Sample data" /></div>}
      <div className="group relative flex-1 overflow-hidden">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">{items(false)}{items(true)}</div>
      </div>
    </div>
  );
}
