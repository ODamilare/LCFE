
"use client";

import { useEffect, useState } from "react";
import { Container } from "./Container";

const commodities = [
  { name: "Maize", price: 1250000, unit: "MT" },
  { name: "Soya Beans", price: 1850000, unit: "MT" },
  { name: "Sesame Seeds", price: 3400000, unit: "MT" },
  { name: "Cocoa", price: 8750000, unit: "MT" },
  { name: "Paddy Rice", price: 950000, unit: "MT" },
  { name: "Ginger", price: 2200000, unit: "MT" },
];

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(price);

function getLagosDateTime() {
  return new Intl.DateTimeFormat("en-NG", {
    timeZone: "Africa/Lagos",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(new Date());
}

export function TickerTape() {
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const updateTime = () => setDateTime(getLagosDateTime());

    updateTime();

    const interval = window.setInterval(updateTime, 30_000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      aria-label="Illustrative commodity market prices"
      className="relative z-30 border-b border-[#DCE5DE] bg-white"
    >
      <Container className="flex min-h-[54px] items-center gap-3 sm:gap-4">
        {/* MARKET LABEL */}
        <div className="flex shrink-0 flex-col justify-center border-r border-[#DDE5DE] py-1 pr-3 sm:pr-4">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#037537]" />

            <span className="whitespace-nowrap text-[11px] font-extrabold tracking-[0.03em] text-[#174C2C] sm:text-xs">
              MARKET PRICES
            </span>
          </div>

          <span className="mt-0.5 text-[9px] font-bold tracking-[0.1em] text-[#7A887D]">
            PRICES AS AT
          </span>
        </div>

        {/* SCROLLING COMMODITIES */}
        <div className="min-w-0 flex-1 overflow-hidden">
          <div className="ticker-track flex w-max items-center">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 items-center"
                aria-hidden={copy === 1}
              >
                {commodities.map((commodity) => (
                  <div
                    key={`${copy}-${commodity.name}`}
                    className="flex shrink-0 items-center border-r border-[#E8EDE9] px-3 sm:px-5"
                  >
                    <div className="flex flex-col justify-center">
                      <span className="whitespace-nowrap text-[11px] font-bold text-[#344139] sm:text-xs">
                        {commodity.name}
                      </span>

                      <span className="mt-0.5 whitespace-nowrap text-[13px] font-extrabold tracking-tight text-[#174C2C] sm:text-sm">
                        {formatPrice(commodity.price)}
                        <span className="ml-1 text-[9px] font-semibold text-[#849187]">
                          /{commodity.unit}
                        </span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* DATE / TIME */}
        <div className="hidden shrink-0 flex-col items-end justify-center border-l border-[#DDE5DE] pl-3 lg:flex xl:pl-4">
          <span className="whitespace-nowrap text-[10px] font-extrabold text-[#174C2C] xl:text-[11px]">
            {dateTime || "Loading time..."}
          </span>

          <span className="mt-0.5 whitespace-nowrap text-[9px] font-bold tracking-[0.1em] text-[#7A887D]">
            LAGOS · WAT (UTC+1)
          </span>
        </div>

        {/* DEMO INDICATOR */}
        <div className="hidden shrink-0 sm:block">
          <span className="inline-flex items-center border border-[#E9DDBB] bg-[#FBF7EB] px-2 py-1 text-[8px] font-extrabold tracking-[0.08em] text-[#886A25]">
            DEMO DATA
          </span>
        </div>
      </Container>

      <style jsx>{`
        .ticker-track {
          animation: ticker-scroll 42s linear infinite;
        }

        .ticker-track:hover {
          animation-play-state: paused;
        }

        @keyframes ticker-scroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ticker-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
