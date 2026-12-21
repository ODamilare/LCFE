
import Link from "next/link";
import { DATA_MODE, getSnapshot } from "@/lib/sample-data";

export function MarketHighlights() {
  const commodities = getSnapshot().slice(0, 4);

  if (!commodities.length) return null;

  return (
    <div className="w-full max-w-[510px] border border-[#DCE4DD] bg-white shadow-[0_16px_45px_-25px_rgba(0,0,0,0.3)]">

      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#E7ECE7] px-6 py-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#087A45]" />
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#526258]">
              LCFE Market Overview
            </p>
          </div>
          <p className="mt-1.5 text-sm text-[#89938B]">
            A snapshot of selected commodities
          </p>
        </div>

        <span className="text-2xl text-[#037537]">↗</span>
      </div>

      {/* Market summary */}
      <div className="px-6 py-5">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold tracking-tight text-[#17271D]">
            Commodity prices
          </h2>

          <span className="text-xs font-medium text-[#89938B]">
            NGN
          </span>
        </div>

        <div className="divide-y divide-[#E7ECE7]">
          {commodities.map((item) => {
            const positive = item.chg >= 0;

            return (
              <div
                key={item.symbol}
                className="flex items-center justify-between gap-4 py-5 first:pt-2 last:pb-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-[#17271D] sm:text-lg">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#89938B]">
                    {item.symbol}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-lg font-semibold tracking-tight text-[#17271D] sm:text-xl">
                    {item.last.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>

                  <p
                    className={`mt-1 text-sm font-semibold ${
                      positive ? "text-[#087A45]" : "text-[#B54747]"
                    }`}
                  >
                    {positive ? "+" : ""}
                    {item.chgPct.toFixed(2)}%
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-col gap-4 bg-[#F3F7F3] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-[#263D2D]">
            Explore the commodity market
          </p>
          <p className="mt-1 text-xs text-[#78867B]">
            View prices and market information.
          </p>
        </div>

        <Link
          href="/market-data"
          className="inline-flex shrink-0 items-center justify-center gap-3 bg-[#037537] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#025C2B]"
        >
          View Market Data
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      {/* Data disclaimer */}
      <div className="px-6 py-3">
        <p className="text-[11px] leading-5 text-[#89938B]">
          {DATA_MODE === "sample"
            ? "Illustrative sample figures. Not official exchange prices."
            : "Market information is subject to source availability."}
        </p>
      </div>
    </div>
  );
}
