
"use client";

import { useId, useRef, useState } from "react";
import type { Point } from "@/lib/sample-data";

const W = 800;
const PL = 12;
const PR = 76;
const PT = 24;
const PB = 34;

const fmtDate = (t: string) =>
  new Date(`${t}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

export function PriceChart({
  data,
  height = 340,
  compact = false,
  label,
}: {
  data: Point[];
  height?: number;
  compact?: boolean;
  label: string;
}) {
  const gid = useId().replace(/:/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  if (data.length < 2) return null;

  const H = compact ? 190 : height;
  const vals = data.map((p) => p.v);

  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const pad = (hi - lo) * 0.16 || 1;

  const min = lo - pad;
  const max = hi + pad;

  const n = data.length;
  const step = (W - PL - PR) / (n - 1);

  const x = (i: number) => PL + i * step;
  const y = (v: number) =>
    PT + (1 - (v - min) / (max - min)) * (H - PT - PB);

  const line = data
    .map((p, i) =>
      `${i === 0 ? "M" : "L"}${x(i).toFixed(2)},${y(p.v).toFixed(2)}`
    )
    .join(" ");

  const area = `${line} L${x(n - 1)},${H - PB} L${x(0)},${H - PB} Z`;

  const grid = [0, 1, 2, 3, 4].map(
    (k) => min + ((max - min) * k) / 4
  );

  const ticks = [0, 1, 2, 3].map((k) =>
    Math.round((k * (n - 1)) / 3)
  );

  const first = data[0].v;
  const last = data[n - 1].v;
  const positive = last >= first;

  const chartColor = positive ? "#16834A" : "#C35B54";
  const gradientColor = positive ? "#16834A" : "#C35B54";

  const set = (clientX: number) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const px = ((clientX - rect.left) / rect.width) * W;

    setHover(
      Math.max(0, Math.min(n - 1, Math.round((px - PL) / step)))
    );
  };

  const hp = hover === null ? null : data[hover];
  const hx = hover === null ? 0 : x(hover);

  const change = ((last - first) / first) * 100;

  const activePoint = hp
    ? {
        left: `${(hx / W) * 100}%`,
        top: `${(y(hp.v) / H) * 100}%`,
      }
    : null;

  return (
    <div
      ref={ref}
      className="relative w-full select-none touch-pan-y outline-none"
      tabIndex={0}
      role="group"
      aria-label={`${label}. Illustrative index chart. Use arrow keys to inspect values.`}
      onPointerMove={(e) => set(e.clientX)}
      onPointerLeave={() => setHover(null)}
      onFocus={() => setHover((h) => h ?? n - 1)}
      onBlur={() => setHover(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          setHover((h) => Math.max(0, (h ?? n - 1) - 1));
        }

        if (e.key === "ArrowRight") {
          e.preventDefault();
          setHover((h) => Math.min(n - 1, (h ?? n - 1) + 1));
        }
      }}
    >
      {/* Chart summary */}
      {!compact && (
        <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#89968C]">
              Index performance
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-3xl font-semibold tracking-tight text-[#173C27]">
                {last.toFixed(2)}
              </span>

              <span
                className={`text-xs font-bold ${
                  positive ? "text-[#16834A]" : "text-[#C35B54]"
                }`}
              >
                {positive ? "+" : ""}
                {change.toFixed(2)}%
              </span>
            </div>
          </div>

          <span className="border border-[#E4EBE4] bg-[#F7FAF7] px-3 py-2 text-[9px] font-bold uppercase tracking-[0.12em] text-[#758378]">
            Illustrative data
          </span>
        </div>
      )}

      {/* Chart */}
      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={`area-${gid}`}
              x1="0"
              x2="0"
              y1="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={gradientColor}
                stopOpacity="0.19"
              />
              <stop
                offset="65%"
                stopColor={gradientColor}
                stopOpacity="0.055"
              />
              <stop
                offset="100%"
                stopColor={gradientColor}
                stopOpacity="0"
              />
            </linearGradient>

            <linearGradient
              id={`line-${gid}`}
              x1="0"
              x2="1"
              y1="0"
              y2="0"
            >
              <stop offset="0%" stopColor={chartColor} stopOpacity="0.55" />
              <stop offset="100%" stopColor={chartColor} />
            </linearGradient>
          </defs>

          {/* Horizontal grid */}
          {grid.map((g, k) => (
            <g key={k}>
              <line
                x1={PL}
                x2={W - PR}
                y1={y(g)}
                y2={y(g)}
                stroke="#DDE7DE"
                strokeWidth="1"
                strokeDasharray={k === 0 || k === 4 ? "0" : "3 6"}
              />

              <text
                x={W - PR + 10}
                y={y(g) + 3.5}
                fill="#89968C"
                fontSize="11"
                fontFamily="var(--font-mono)"
              >
                {g.toFixed(1)}
              </text>
            </g>
          ))}

          {/* Area */}
          <path d={area} fill={`url(#area-${gid})`} />

          {/* Main price line */}
          <path
            d={line}
            fill="none"
            stroke={`url(#line-${gid})`}
            strokeWidth={compact ? "3" : "2.6"}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Latest point */}
          <circle
            cx={x(n - 1)}
            cy={y(last)}
            r="7"
            fill={chartColor}
            fillOpacity="0.12"
          />

          <circle
            cx={x(n - 1)}
            cy={y(last)}
            r="3.5"
            fill={chartColor}
          />

          {/* Hover indicator */}
          {hp && (
            <g>
              <line
                x1={hx}
                x2={hx}
                y1={PT}
                y2={H - PB}
                stroke="#809486"
                strokeWidth="1"
                strokeDasharray="4 5"
              />

              <circle
                cx={hx}
                cy={y(hp.v)}
                r="9"
                fill={chartColor}
                fillOpacity="0.13"
              />

              <circle
                cx={hx}
                cy={y(hp.v)}
                r="4"
                fill="#FFFFFF"
                stroke={chartColor}
                strokeWidth="2.5"
              />
            </g>
          )}

          {/* Date labels */}
          {!compact &&
            ticks.map((i, index) => (
              <text
                key={`${i}-${index}`}
                x={x(i)}
                y={H - 8}
                fill="#89968C"
                fontSize="11"
                fontFamily="var(--font-mono)"
                textAnchor={
                  index === 0
                    ? "start"
                    : index === ticks.length - 1
                      ? "end"
                      : "middle"
                }
              >
                {fmtDate(data[i].t)}
              </text>
            ))}
        </svg>

        {/* Floating tooltip */}
        {hp && activePoint && (
          <div
            className="pointer-events-none absolute z-10 -translate-y-1/2 border border-[#DCE6DD] bg-white px-3.5 py-3 shadow-[0_8px_24px_rgba(20,55,32,0.12)]"
            style={{
              left: activePoint.left,
              top: activePoint.top,
              transform:
                hx / W > 0.72
                  ? "translate(-105%, -50%)"
                  : "translate(12px, -50%)",
            }}
          >
            <p className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[0.12em] text-[#89968C]">
              {fmtDate(hp.t)}
            </p>

            <p className="mt-1 whitespace-nowrap font-mono text-base font-semibold text-[#173C27]">
              {hp.v.toFixed(2)}
              <span className="ml-1 text-[9px] font-sans font-medium text-[#89968C]">
                IDX
              </span>
            </p>
          </div>
        )}
      </div>

      {/* Bottom legend */}
      <div className="mt-3 flex items-center justify-between border-t border-[#EDF1ED] pt-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: chartColor }}
          />
          <span className="text-[9px] font-medium uppercase tracking-[0.12em] text-[#89968C]">
            {positive ? "Positive movement" : "Negative movement"}
          </span>
        </div>

        <span className="font-mono text-[9px] text-[#A0AAA1]">
          {fmtDate(data[0].t)} — {fmtDate(data[n - 1].t)}
        </span>
      </div>
    </div>
  );
}
