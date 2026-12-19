"use client";
import { useId, useRef, useState } from "react";
import type { Point } from "@/lib/sample-data";

const W = 800, PL = 10, PR = 58, PT = 14, PB = 26;
const fmtDate = (t: string) => new Date(`${t}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

export function PriceChart({ data, height = 340, compact = false, label }: { data: Point[]; height?: number; compact?: boolean; label: string }) {
  const gid = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  if (data.length < 2) return null;
  const H = compact ? 200 : height;
  const vals = data.map((p) => p.v);
  const lo = Math.min(...vals), hi = Math.max(...vals), pad = (hi - lo) * 0.08 || 1;
  const min = lo - pad, max = hi + pad;
  const n = data.length, step = (W - PL - PR) / (n - 1);
  const x = (i: number) => PL + i * step;
  const y = (v: number) => PT + (1 - (v - min) / (max - min)) * (H - PT - PB);
  const line = data.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join("");
  const area = `${line}L${x(n - 1)},${H - PB}L${x(0)},${H - PB}Z`;
  const grid = [0, 1, 2, 3, 4].map((k) => min + ((max - min) * k) / 4);
  const ticks = [0, 1, 2, 3].map((k) => Math.round((k * (n - 1)) / 3));
  const set = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const px = ((clientX - r.left) / r.width) * W;
    setHover(Math.max(0, Math.min(n - 1, Math.round((px - PL) / step))));
  };
  const hp = hover === null ? null : data[hover];
  const hx = hover === null ? 0 : x(hover);
  const first = data[0].v, last = data[n - 1].v;
  return (
    <div
      ref={ref} className="relative touch-pan-y select-none" tabIndex={0} role="img"
      aria-label={`${label}. Sample index chart from ${fmtDate(data[0].t)} to ${fmtDate(data[n - 1].t)}, ${last >= first ? "up" : "down"} ${Math.abs(((last - first) / first) * 100).toFixed(1)} percent. Use arrow keys to inspect values.`}
      onPointerMove={(e) => set(e.clientX)} onPointerLeave={() => setHover(null)}
      onFocus={() => setHover((h) => h ?? n - 1)} onBlur={() => setHover(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") { e.preventDefault(); setHover((h) => Math.max(0, (h ?? n - 1) - 1)); }
        if (e.key === "ArrowRight") { e.preventDefault(); setHover((h) => Math.min(n - 1, (h ?? n - 1) + 1)); }
      }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" aria-hidden>
        <defs>
          <linearGradient id={`a${gid}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#d4b66a" stopOpacity=".32" /><stop offset="1" stopColor="#d4b66a" stopOpacity="0" /></linearGradient>
        </defs>
        {grid.map((g, k) => (
          <g key={k}>
            <line x1={PL} x2={W - PR} y1={y(g)} y2={y(g)} stroke="#fff" strokeOpacity=".07" />
            <text x={W - PR + 8} y={y(g) + 3.500} fill="#fff" fillOpacity=".45" fontSize="10.500" fontFamily="var(--font-mono)">{g.toFixed(1)}</text>
          </g>
        ))}
        {!compact && ticks.map((i) => <text key={i} x={x(i)} y={H - 7} fill="#fff" fillOpacity=".45" fontSize="10.500" fontFamily="var(--font-mono)" textAnchor={i === 0 ? "start" : i === n - 1 ? "end" : "middle"}>{fmtDate(data[i].t)}</text>)}
        <path d={area} fill={`url(#a${gid})`} />
        <path d={line} fill="none" stroke="#d4b66a" strokeWidth="1.8" strokeLinejoin="round" />
        {hp && (
          <g>
            <line x1={hx} x2={hx} y1={PT} y2={H - PB} stroke="#fff" strokeOpacity=".3" strokeDasharray="3 4" />
            <circle cx={hx} cy={y(hp.v)} r="4.500" fill="#06150e" stroke="#d4b66a" strokeWidth="2" />
          </g>
        )}
      </svg>
      {hp && (
        <div
          className="pointer-events-none absolute top-2 border border-white/15 bg-forest-950/95 px-3 py-2 font-mono text-xs text-white shadow-xl"
          style={{ left: `${(hx / W) * 100}%`, transform: hx / W > 0.7 ? "translateX(-105%)" : "translateX(12px)" }}
        >
          <div className="text-white/50">{fmtDate(hp.t)} · sample</div>
          <div className="text-sm text-gold-300">{hp.v.toFixed(2)} <span className="text-white/40">idx</span></div>
        </div>
      )}
    </div>
  );
}
