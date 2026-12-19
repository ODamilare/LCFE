"use client";
import { useMemo, useState } from "react";
import { DATA_MODE, RANGES, SAMPLE_AS_OF, getActivity, getInstrument, getSeries, getSnapshot, toCsv, type Range, type Sector } from "@/lib/sample-data";
import { cn } from "@/lib/utils";
import { PriceChart } from "./PriceChart";
import { SampleBadge } from "./SampleBadge";
import { Sparkline } from "./Sparkline";
import { Download } from "./Icons";

const SECTORS: ("All" | Sector)[] = ["All", "Agriculture", "Solid Minerals", "Oil & Gas", "Currency"];
const REPORTS = ["Daily market summary", "Weekly market review", "Monthly commodities report"];
const up = "text-emerald-400", down = "text-rose-400";
const sign = (n: number) => (n >= 0 ? "+" : "");

export function MarketTerminal() {
  const [symbol, setSymbol] = useState("COCOA");
  const [range, setRange] = useState<Range>("3M");
  const [sector, setSector] = useState<"All" | Sector>("All");
  const quotes = useMemo(() => getSnapshot(), []);
  const activity = useMemo(() => getActivity(), []);
  const series = useMemo(() => getSeries(symbol, range), [symbol, range]);
  const inst = getInstrument(symbol)!;
  const q = quotes.find((x) => x.symbol === symbol)!;
  const vals = series.map((p) => p.v);
  const open = vals[0], last = vals[vals.length - 1];
  const rangeChg = ((last - open) / open) * 100;
  const rows = quotes.filter((x) => sector === "All" || x.sector === sector);

  const exportCsv = () => {
    const url = URL.createObjectURL(new Blob([toCsv(symbol, range)], { type: "text/csv" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `lcfe-sample-${symbol.toLowerCase()}-${range.toLowerCase()}.csv` });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-label="LCFE market terminal" className="grain relative overflow-hidden border border-white/10 bg-forest-950 text-white shadow-[0_40px_120px_-40px_rgba(0,0,0,.7)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold-400">LCFE Market Terminal</span>
          {DATA_MODE === "sample" && <SampleBadge />}
        </div>
        <span className="font-mono text-[11px] text-white/45">{DATA_MODE === "sample" ? `Illustrative series · as of ${SAMPLE_AS_OF} · index points` : "Live"}</span>
      </div>

      <div className="grid lg:grid-cols-[1fr_390px]">
        <div className="border-white/10 p-5 sm:p-7 lg:border-r">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">{inst.sector} · {inst.symbol}</p>
              <h2 className="display mt-1 text-3xl sm:text-4xl">{inst.name}</h2>
            </div>
            <div className="text-right">
              <div className="num text-3xl">{q.last.toFixed(2)}</div>
              <div className={cn("num text-sm", q.chg >= 0 ? up : down)}>{sign(q.chg)}{q.chg.toFixed(2)} ({sign(q.chgPct)}{q.chgPct.toFixed(2)}%)</div>
            </div>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <div role="group" aria-label="Chart range" className="flex gap-1">
              {(Object.keys(RANGES) as Range[]).map((r) => (
                <button key={r} type="button" aria-pressed={range === r} onClick={() => setRange(r)}
                  className={cn("px-3.5 py-1.5 font-mono text-xs transition-colors", range === r ? "bg-gold-400 text-forest-950" : "text-white/60 hover:text-white")}>{r}</button>
              ))}
            </div>
            <button type="button" onClick={exportCsv} className="inline-flex items-center gap-2 border border-white/20 px-3.5 py-1.5 font-mono text-xs text-white/80 transition-colors hover:border-gold-400 hover:text-gold-300">
              <Download width={14} height={14} /> Export sample CSV
            </button>
          </div>
          <div className="mt-4"><PriceChart data={series} label={`${inst.name}, ${range}`} /></div>
          <dl className="mt-4 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
            {[["Period open", open.toFixed(2)], ["Period high", Math.max(...vals).toFixed(2)], ["Period low", Math.min(...vals).toFixed(2)], [`${range} change`, `${sign(rangeChg)}${rangeChg.toFixed(2)}%`]].map(([k, v], i) => (
              <div key={k} className="bg-forest-950 px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">{k}</dt>
                <dd className={cn("num mt-1 text-lg", i === 3 && (rangeChg >= 0 ? up : down))}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col p-5 sm:p-7 lg:px-0 lg:py-0">
          <div role="group" aria-label="Filter by sector" className="flex flex-wrap gap-1 border-b border-white/10 lg:px-5 lg:py-4">
            {SECTORS.map((s) => (
              <button key={s} type="button" aria-pressed={sector === s} onClick={() => setSector(s)}
                className={cn("mb-2 px-2.5 py-1 font-mono text-[11px] transition-colors lg:mb-0", sector === s ? "bg-white/10 text-gold-300" : "text-white/50 hover:text-white")}>{s}</button>
            ))}
          </div>
          <ul className="max-h-[440px] flex-1 overflow-y-auto">
            {rows.map((r) => (
              <li key={r.symbol}>
                <button type="button" aria-pressed={r.symbol === symbol} onClick={() => setSymbol(r.symbol)}
                  className={cn("grid w-full grid-cols-[1fr_auto_auto] items-center gap-4 border-b border-white/5 px-5 py-3 text-left transition-colors hover:bg-white/[.04]", r.symbol === symbol && "bg-white/[.06] shadow-[inset_2px_0_0_#d4b66a]")}>
                  <span><span className="block text-sm">{r.name}</span><span className="font-mono text-[10px] text-white/40">{r.symbol}</span></span>
                  <Sparkline data={r.spark} up={r.chg >= 0} />
                  <span className="text-right"><span className="num block text-sm">{r.last.toFixed(2)}</span><span className={cn("num text-xs", r.chg >= 0 ? up : down)}>{sign(r.chgPct)}{r.chgPct.toFixed(2)}%</span></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid border-t border-white/10 md:grid-cols-2">
        <div className="border-white/10 p-5 sm:p-7 md:border-r">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold-400">Market activity by sector</h3>
          <ul className="mt-5 space-y-4">
            {activity.map((a) => (
              <li key={a.sector}>
                <div className="mb-1.5 flex justify-between text-xs"><span className="text-white/75">{a.sector}</span><span className="num text-white/50">{a.share}%</span></div>
                <div className="h-1.5 bg-white/10"><div className="h-full bg-gradient-to-r from-forest-400 to-gold-400" style={{ width: `${a.share}%` }} /></div>
              </li>
            ))}
          </ul>
          {DATA_MODE === "sample" && <p className="mt-5 text-xs text-white/40">Illustrative shares of session activity. Not actual LCFE volumes.</p>}
        </div>
        <div className="p-5 sm:p-7">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold-400">Reports</h3>
          <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
            {REPORTS.map((r) => (
              <li key={r} className="flex items-center justify-between py-3 text-sm text-white/75">
                {r}
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/35">Not yet connected</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs text-white/40">Report downloads will appear here once LCFE connects its publishing source.</p>
        </div>
      </div>
    </section>
  );
}
