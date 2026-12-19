
"use client";

import { useState } from "react";
import { DATA_MODE, getSeries, getSnapshot } from "@/lib/sample-data";
import { PriceChart } from "./PriceChart";

export function MarketHighlights() {
  const commodities = getSnapshot();
  const visibleCommodities = commodities.slice(0, 4);

  const [selectedSymbol, setSelectedSymbol] = useState(
    visibleCommodities[0]?.symbol ?? ""
  );

  const selected =
    commodities.find((item) => item.symbol === selectedSymbol) ??
    visibleCommodities[0];

  if (!selected) return null;

  return (
    <div className="w-full max-w-[490px] border border-white/15 bg-white-950 p-4 shadow-2xl backdrop-blur-md sm:p-5">
      {/* Compact heading */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">
            LCFE · Market watch
          </p>
          <h2 className="mt-1 text-base font-semibold text-white">
            Commodity overview
          </h2>
        </div>

        <span className="text-[9px] font-medium text-white/45">
          {commodities.length} markets
        </span>
      </div>

      {/* Compact commodity selector */}
      <div className="grid grid-cols-2 gap-2">
        {visibleCommodities.map((item) => {
          const active = item.symbol === selected.symbol;

          return (
            <button
              key={item.symbol}
              type="button"
              onClick={() => setSelectedSymbol(item.symbol)}
              aria-pressed={active}
              className={`min-w-0 border p-2.5 text-left transition-colors ${
                active
                  ? "border-[#48C78E]/60 bg-[#037537]/30"
                  : "border-white/10 bg-white/[0.035] hover:bg-white/[0.08]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[9px] font-bold uppercase tracking-wider text-white/55">
                  {item.symbol}
                </span>
                <span
                  className={`text-[10px] font-semibold ${
                    item.chg >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {item.chg >= 0 ? "+" : ""}
                  {item.chgPct.toFixed(2)}%
                </span>
              </div>

              <p className="mt-1 truncate text-xs font-semibold text-white">
                {item.name}
              </p>

              <p className="num mt-1 text-sm text-white/85">
                {item.last.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected commodity chart */}
      <div className="mt-4 border-t border-white/10 pt-3">
        <div className="mb-2 flex items-center justify-between">
          <div>
            <p className="text-[9px] uppercase tracking-wider text-white/40">
              Selected performance
            </p>
            <p className="mt-1 text-xs font-semibold text-white">
              {selected.name}
            </p>
          </div>

          <span className="text-[9px] text-white/40">3 months</span>
        </div>

        <PriceChart
          compact
          data={getSeries(selected.symbol, "3M")}
          label={`${selected.name}, 3 months`}
        />
      </div>

      {DATA_MODE === "sample" && (
        <p className="mt-3 border-t border-white/10 pt-3 text-[9px] text-white/45">
          Sample market information · Not live exchange prices
        </p>
      )}
    </div>
  );
}
