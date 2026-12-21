
import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import {
  InsightCard,
  MarketCard,
  PlatformCard,
} from "@/components/Cards";
import { Sparkline } from "@/components/Sparkline";
import { EkoGoldSection } from "@/components/EkoGoldSection";
import { DATA_MODE, INSTRUMENTS, SAMPLE_AS_OF, getSnapshot } from "@/lib/sample-data";
import { INSIGHTS } from "@/lib/insights";
import { MARKETS } from "@/lib/markets";
import { PLATFORMS } from "@/lib/platforms";

const exchangeServices = [
  {
    number: "01",
    title: "Price discovery",
    description:
      "A structured trading environment designed to support transparent commodity pricing and market information.",
  },
  {
    number: "02",
    title: "Warehouse infrastructure",
    description:
      "Accredited storage infrastructure supporting commodity quality, verification and exchange participation.",
  },
  {
    number: "03",
    title: "Market participation",
    description:
      "An organised network of market participants, dealing members and institutional stakeholders.",
  },
  {
    number: "04",
    title: "Digital market access",
    description:
      "Technology platforms connecting participants to exchange services, information and market resources.",
  },
];

const quickLinks = [
  {
    number: "01",
    title: "Market information",
    description: "Explore commodity prices, market movements and exchange data.",
    href: "/market-data",
    label: "View market data",
  },
  {
    number: "02",
    title: "Trading and products",
    description: "Understand the exchange's markets, products and trading process.",
    href: "/products",
    label: "Explore products",
  },
  {
    number: "03",
    title: "Membership",
    description: "Discover participation requirements and membership services.",
    href: "/membership",
    label: "Membership services",
  },
];

export default function HomePage() {
  const snapshot = getSnapshot();

  const movers = [...snapshot]
    .sort((a, b) => Math.abs(b.chgPct) - Math.abs(a.chgPct))
    .slice(0, 6);

  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================================
          01. HERO
      ====================================================== */}

      <Hero />

      {/* =====================================================
          02. EXCHANGE INFORMATION STRIP
      ====================================================== */}
<section className="relative z-10 border-y border-[#E3EAE3] bg-[#F5F8F4]">
  <Container>
    <div className="grid divide-y divide-[#DCE5DC] py-2 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">

      {/* REGULATION */}
      <Link
        href="/regulation"
        className="group flex items-center gap-4 px-4 py-6 transition-colors hover:bg-white/70 sm:px-6 lg:px-5"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9D9CC] text-[#176B3B] transition-all duration-300 group-hover:border-[#176B3B] group-hover:bg-[#176B3B] group-hover:text-white">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="M12 3 4 7v2h16V7l-8-4ZM5 10v8m4-8v8m6-8v8m4-8v8M3 21h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#829087]">
            Oversight
          </p>
          <p className="mt-1 text-sm font-semibold text-[#183C27]">
            Regulatory framework
          </p>
          <span className="mt-1.5 inline-flex items-center gap-2 text-[10px] font-bold text-[#16834A]">
            Explore <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </Link>

      {/* MARKETS */}
      <Link
        href="/market-data"
        className="group flex items-center gap-4 px-4 py-6 transition-colors hover:bg-white/70 sm:px-6 lg:px-5"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9D9CC] text-[#176B3B] transition-all duration-300 group-hover:border-[#176B3B] group-hover:bg-[#176B3B] group-hover:text-white">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="M4 19V5m0 14h17M8 15l4-4 3 2 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 7h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#829087]">
            Price discovery
          </p>
          <p className="mt-1 text-sm font-semibold text-[#183C27]">
            Organised markets
          </p>
          <span className="mt-1.5 inline-flex items-center gap-2 text-[10px] font-bold text-[#16834A]">
            Explore <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </Link>

      {/* INTEGRITY */}
      <Link
        href="/about"
        className="group flex items-center gap-4 px-4 py-6 transition-colors hover:bg-white/70 sm:px-6 lg:px-5"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9D9CC] text-[#176B3B] transition-all duration-300 group-hover:border-[#176B3B] group-hover:bg-[#176B3B] group-hover:text-white">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="M12 3 4 6v5c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6l-8-3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="m8.5 12 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#829087]">
            Governance
          </p>
          <p className="mt-1 text-sm font-semibold text-[#183C27]">
            Market integrity
          </p>
          <span className="mt-1.5 inline-flex items-center gap-2 text-[10px] font-bold text-[#16834A]">
            About LCFE <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </Link>

      {/* PLATFORMS */}
      <Link
        href="/platforms"
        className="group flex items-center gap-4 px-4 py-6 transition-colors hover:bg-white/70 sm:px-6 lg:px-5"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C9D9CC] text-[#176B3B] transition-all duration-300 group-hover:border-[#176B3B] group-hover:bg-[#176B3B] group-hover:text-white">
          <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M7 9h10M7 13h6M7 17h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#829087]">
            Technology
          </p>
          <p className="mt-1 text-sm font-semibold text-[#183C27]">
            Digital platforms
          </p>
          <span className="mt-1.5 inline-flex items-center gap-2 text-[10px] font-bold text-[#16834A]">
            Discover <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </Link>

    </div>
  </Container>
</section>

      {/* =====================================================
          03. ABOUT THE EXCHANGE
          WARM CREAM BACKGROUND
      ====================================================== */}

      {/* =====================================================
    04. MARKET SNAPSHOT
    WIDE MARKET INTELLIGENCE DASHBOARD
====================================================== */}
<section className="bg-[#F1F5F0] py-12 sm:py-14 lg:py-16">
  <Container>
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-5 border-b border-[#D5DFD5] pb-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#078348]" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#08743C]">
              LCFE Market Intelligence
            </p>
          </div>

          <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#14271B] sm:text-5xl lg:text-[3.5rem]">
            The market, <span className="text-[#078348]">at a glance.</span>
          </h2>

          <p className="mt-3 max-w-2xl text-base leading-7 text-[#68796D] sm:text-lg">
            Explore selected commodity prices, market movements and
            performance indicators from across the exchange.
          </p>
        </div>

        <Link
          href="/market-data"
          className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-4 bg-[#08743C] px-7 text-sm font-bold text-white transition hover:bg-[#075D32]"
        >
          Explore Market Data
          <span className="text-xl">↗</span>
        </Link>
      </div>

      {/* MARKET OVERVIEW BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-[#DCE5DC] bg-white px-5 py-3 sm:px-7">
        <div className="flex items-center gap-4">
          <span className="h-3 w-3 rounded-full bg-[#078348]" />

          <div>
            <p className="text-sm font-bold text-[#203A29]">
              Commodity Market Overview
            </p>
            <p className="mt-0.5 text-xs text-[#879489]">
              Selected instruments across the LCFE ecosystem
            </p>
          </div>
        </div>

        <span className="text-xs text-[#879489]">
          {DATA_MODE === "sample"
            ? `Illustrative data · ${SAMPLE_AS_OF}`
            : "Subject to source reporting"}
        </span>
      </div>

      {/* MARKET CARDS */}
      <div className="grid gap-5 lg:grid-cols-2">
        {movers.map((m, index) => {
          const positive = m.chg >= 0;

          return (
            <div
              key={m.symbol}
              className="group border border-[#DCE5DC] bg-white p-5 transition duration-300 hover:border-[#9CBBA3] hover:shadow-[0_12px_35px_rgba(20,55,32,0.07)] sm:p-6"
            >
              {/* INSTRUMENT DETAILS + PRICE */}
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#EAF3EB] text-sm font-bold text-[#08743C]">
                    {(index + 1).toString().padStart(2, "0")}
                  </div>

                  <div>
                    <p className="text-xl font-semibold tracking-tight text-[#1B3022] sm:text-2xl">
                      {m.name}
                    </p>

                    <p className="mt-2 text-sm font-medium text-[#849187]">
                      {m.symbol}
                      <span className="mx-2 text-[#C5CEC5]">/</span>
                      {m.sector}
                    </p>
                  </div>
                </div>

                <div className="sm:text-right">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#89958B]">
                    Latest reported value
                  </p>

                  <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums text-[#172D1F] sm:text-[2.2rem]">
                    {m.last.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
              </div>

              {/* CHART + MOVEMENT */}
              <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[#E9EEE9] pt-4 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#89958B]">
                    Market movement
                  </p>

                  <div
                    className={`inline-flex items-center gap-2 text-lg font-bold tabular-nums ${
                      positive ? "text-[#078348]" : "text-[#C05252]"
                    }`}
                  >
                    <span className="text-base">
                      {positive ? "▲" : "▼"}
                    </span>

                    {positive ? "+" : ""}
                    {m.chgPct.toFixed(2)}%

                    <span className="ml-1 text-sm font-medium text-[#89958B]">
                      {positive ? "Positive" : "Negative"}
                    </span>
                  </div>
                </div>

                <div className="w-full sm:max-w-[240px]">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#89958B]">
                      Price trend
                    </p>

                    <span
                      className={`text-xs font-semibold ${
                        positive ? "text-[#078348]" : "text-[#C05252]"
                      }`}
                    >
                      {positive ? "UPWARD" : "DOWNWARD"}
                    </span>
                  </div>

                  <div className="h-[50px] w-full [&_svg]:!h-full [&_svg]:!w-full">
                    <Sparkline data={m.spark} up={positive} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* COMPACT MARKET INFORMATION */}
      <div className="grid gap-5 border border-[#DCE5DC] bg-white p-5 sm:p-6 lg:grid-cols-[1.5fr_1fr]">

        {/* MARKET GUIDE */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#08743C]">
            Understanding the data
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              {
                label: "Latest value",
                description:
                  "Most recently reported instrument value.",
              },
              {
                label: "Market change",
                description:
                  "Percentage movement over the comparison period.",
              },
              {
                label: "Price trend",
                description:
                  "Visual indication of recent market direction.",
              },
            ].map((item) => (
              <div key={item.label}>
                <p className="text-sm font-semibold text-[#304638]">
                  {item.label}
                </p>

                <p className="mt-1 text-xs leading-5 text-[#849187]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* DATA DISCLOSURE */}
        <div className="flex flex-col justify-between border-t border-[#E9EEE9] pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#C58B32]" />

              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8B6B32]">
                Data disclosure
              </p>
            </div>

            <p className="mt-3 text-xs leading-6 text-[#718075]">
              {DATA_MODE === "sample"
                ? `Figures are illustrative sample data as of ${SAMPLE_AS_OF}. They are not confirmed live LCFE market prices.`
                : "Market information is subject to the availability, accuracy and reporting frequency of its underlying data sources."}
            </p>
          </div>

          <Link
            href="/market-data"
            className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-[#08743C] transition hover:gap-3"
          >
            View data methodology
            <span className="text-base">→</span>
          </Link>
        </div>
      </div>

    </div>
  </Container>
</section>
      {/* =====================================================
          05. EKO GOLD
          OWN GOLD-FOCUSED VISUAL TREATMENT
      ====================================================== */}

      <EkoGoldSection />

      {/* =====================================================
          06. MARKET ECOSYSTEM
          DEEP FOREST GREEN
      ====================================================== */}

     
{/* =====================================================
    LCFE MARKET ECOSYSTEM
    INSTITUTIONAL EXCHANGE DIRECTORY
====================================================== */}

<section className="relative overflow-hidden bg-[#F3F7F2] py-8 sm:py-10 lg:py-12">
  <div
    className="pointer-events-none absolute inset-0 opacity-[0.03]"
    style={{
      backgroundImage:
        "linear-gradient(#16452C 1px, transparent 1px), linear-gradient(90deg, #16452C 1px, transparent 1px)",
      backgroundSize: "52px 52px",
    }}
  />

  <Container>
    {/* HEADER */}
    <div className="grid gap-5 border-b border-[#D8E3D8] pb-5 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
      <div>
        <div className="mb-3 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#16834A]" />
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#16834A]">
            The LCFE marketplace
          </p>
        </div>

        <h2 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-[#153522] sm:text-5xl lg:text-6xl">
          One marketplace.
          <span className="block text-[#268451]">
            Multiple opportunities.
          </span>
        </h2>
      </div>

      <div>
        <p className="max-w-lg text-sm leading-6 text-[#687B6D] sm:text-base">
          Explore the commodity market segments, products and infrastructure
          connecting producers, traders and market participants.
        </p>

        <div className="mt-3 flex flex-wrap gap-5">
          <Link
            href="/products"
            className="text-sm font-bold text-[#147B43] hover:text-[#153522]"
          >
            Explore products ↗
          </Link>
          <Link
            href="/how-trading-works"
            className="text-sm font-semibold text-[#526A59] hover:text-[#147B43]"
          >
            How trading works ↗
          </Link>
        </div>
      </div>
    </div>

    {/* MARKET DIRECTORY */}
    <div className="mt-6">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#16834A]">
            Market directory
          </p>
          <h3 className="mt-1 text-xl font-semibold text-[#183C27] sm:text-2xl">
            Explore our market segments
          </h3>
        </div>

        <span className="text-xs text-[#829084]">
          {MARKETS.length.toString().padStart(2, "0")} segments
        </span>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {MARKETS.map((market, index) => (
          <Reveal key={market.slug} delay={index * 50}>
            <Link
              href={`/products/${market.slug}`}
              className="group flex min-h-[104px] items-center justify-between gap-4 border border-[#D9E4D9] bg-white px-4 py-4 transition hover:border-[#8CB99A] hover:shadow-[0_5px_18px_rgba(20,65,37,0.06)] sm:px-5"
            >
              <div className="flex min-w-0 items-start gap-4">
                <span className="pt-1 font-mono text-xs text-[#91A294]">
                  0{index + 1}
                </span>

                <div className="min-w-0">
                  <h4 className="text-lg font-semibold tracking-tight text-[#183C27] transition group-hover:text-[#16834A] sm:text-xl">
                    {market.name}
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-[#738276] sm:text-sm">
                    {market.tagline}
                  </p>
                  <span className="mt-2 inline-block text-[10px] font-bold uppercase tracking-wider text-[#16834A]">
                    {market.sector}
                  </span>
                </div>
              </div>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#D6E3D7] text-lg text-[#16834A] transition group-hover:border-[#16834A] group-hover:bg-[#16834A] group-hover:text-white">
                ↗
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>

    {/* EXCHANGE FRAMEWORK */}
    <div className="mt-5 flex flex-col gap-4 bg-[#123C27] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8FD3A5]">
          Exchange infrastructure
        </p>
        <h3 className="mt-1 text-lg font-semibold text-white sm:text-xl">
          The framework behind the marketplace.
        </h3>
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {[
          ["Trading", "/how-trading-works"],
          ["Membership", "/membership"],
          ["Dealing Members", "/find-a-broker"],
          ["Market Data", "/market-data"],
        ].map(([label, href]) => (
          <Link
            key={label}
            href={href}
            className="text-xs font-semibold text-[#BDE5C9] transition hover:text-white"
          >
            {label} ↗
          </Link>
        ))}
      </div>
    </div>
  </Container>
</section>


      {/* =====================================================
          07. EXCHANGE INFRASTRUCTURE
          PHOTOGRAPHIC BACKGROUND
      ====================================================== */}


<section className="relative isolate overflow-hidden bg-[#102B1C] py-16 sm:py-20">

  {/* BACKGROUND IMAGE */}
  <div
    className="absolute inset-0 -z-30 bg-[url('/assets/trading.jpg')] bg-cover bg-center"
    aria-hidden="true"
  />

  {/* LIGHTER PHOTOGRAPH TREATMENT */}
  <div
    className="absolute inset-0 -z-20 bg-[#092719]/55"
    aria-hidden="true"
  />

  {/* SOFT GREEN GRADIENT */}
  <div
    className="absolute inset-0 -z-10 bg-gradient-to-r from-[#092719]/85 via-[#0B3823]/55 to-[#092719]/20"
    aria-hidden="true"
  />

  {/* AMBIENT LIGHT */}
  <div
    className="pointer-events-none absolute -right-32 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-[#16834A]/20 blur-[130px]"
    aria-hidden="true"
  />

  <Container>
    {/* INTRO */}
    <div className="mb-12 grid gap-8 lg:grid-cols-[1.1fr_0.65fr] lg:items-end">
      <div>
        <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#7BD19B]">
          <span className="h-px w-8 bg-[#7BD19B]" />
          Exchange infrastructure
        </p>

        <h2 className="max-w-2xl text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
          The infrastructure behind an
          <span className="text-[#7BD19B]"> organised market.</span>
        </h2>
      </div>

      <p className="max-w-md border-l border-white/20 pl-6 text-sm leading-7 text-white/65">
        An interconnected ecosystem designed to bring market
        information, trading participation, storage infrastructure
        and digital services into one marketplace.
      </p>
    </div>

    {/* INFRASTRUCTURE SHOWCASE */}
    <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">

      {/* FEATURED PANEL */}
      <Link
        href="/market-data"
        className="group relative flex min-h-[350px] flex-col justify-between overflow-hidden border border-white/15 bg-[#0B3823]/65 p-7 backdrop-blur-md transition duration-500 hover:border-[#75CD96]/60 sm:p-9"
      >
        {/* Decorative background geometry */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/[0.08] transition duration-700 group-hover:scale-110" />
        <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full border border-white/[0.08]" />

        <div className="relative z-10 flex items-start justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7BD19B]">
              01 / Market infrastructure
            </span>
            <h3 className="mt-5 max-w-md text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Discover the markets that move commodities.
            </h3>
          </div>

          <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-white/70 transition duration-300 group-hover:border-[#7BD19B] group-hover:bg-[#7BD19B] group-hover:text-[#082317]">
            ↗
          </span>
        </div>

        <div className="relative z-10 mt-12">
          <p className="max-w-md text-sm leading-7 text-white/60">
            Explore LCFE's market segments and access market
            information through a unified exchange destination.
          </p>

          <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9BDDB2]">
              Explore market data
            </span>
            <span className="h-px w-16 bg-[#75CD96] transition-all duration-500 group-hover:w-28" />
          </div>
        </div>
      </Link>

      {/* SECONDARY INFRASTRUCTURE */}
      <div className="flex flex-col border-y border-white/15">

        {/* TRADING */}
        <Link
          href="/how-trading-works"
          className="group flex flex-1 items-center gap-5 border-b border-white/15 py-7 transition-colors hover:bg-white/[0.04] sm:px-5"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#75CD96]/30 text-[#75CD96] transition duration-300 group-hover:bg-[#75CD96] group-hover:text-[#082317]">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
              <path d="M4 18V6m0 12h16M7 14l4-4 3 2 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M15 6h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#75CD96]">
              02 / Participation
            </p>
            <h3 className="mt-1.5 text-lg font-semibold text-white">
              Trading framework
            </h3>
            <p className="mt-1 text-xs leading-5 text-white/50">
              Understand the exchange trading process and participation.
            </p>
          </div>

          <span className="text-xl text-white/35 transition group-hover:translate-x-1 group-hover:text-[#75CD96]">
            →
          </span>
        </Link>

        {/* WAREHOUSING */}
        <Link
          href="/warehouses"
          className="group flex flex-1 items-center gap-5 border-b border-white/15 py-7 transition-colors hover:bg-white/[0.04] sm:px-5"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#75CD96]/30 text-[#75CD96] transition duration-300 group-hover:bg-[#75CD96] group-hover:text-[#082317]">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
              <path d="M3 10 12 4l9 6v10H3V10Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M8 20v-7h8v7M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#75CD96]">
              03 / Storage infrastructure
            </p>
            <h3 className="mt-1.5 text-lg font-semibold text-white">
              Warehouse network
            </h3>
            <p className="mt-1 text-xs leading-5 text-white/50">
              Explore warehouse infrastructure and related services.
            </p>
          </div>

          <span className="text-xl text-white/35 transition group-hover:translate-x-1 group-hover:text-[#75CD96]">
            →
          </span>
        </Link>

        {/* DIGITAL SERVICES */}
        <Link
          href="/platforms"
          className="group flex flex-1 items-center gap-5 py-7 transition-colors hover:bg-white/[0.04] sm:px-5"
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#75CD96]/30 text-[#75CD96] transition duration-300 group-hover:bg-[#75CD96] group-hover:text-[#082317]">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
              <rect x="3" y="4" width="18" height="16" rx="1" stroke="currentColor" strokeWidth="1.5" />
              <path d="M7 9h10M7 13h6M7 17h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#75CD96]">
              04 / Digital infrastructure
            </p>
            <h3 className="mt-1.5 text-lg font-semibold text-white">
              Digital platforms
            </h3>
            <p className="mt-1 text-xs leading-5 text-white/50">
              Discover LCFE's digital platforms and services.
            </p>
          </div>

          <span className="text-xl text-white/35 transition group-hover:translate-x-1 group-hover:text-[#75CD96]">
            →
          </span>
        </Link>

      </div>
    </div>

    {/* FOOTER */}
    <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-white/45">
        Explore the infrastructure supporting the LCFE marketplace.
      </p>

      <Link
        href="/how-trading-works"
        className="group inline-flex w-fit items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#83D5A2] transition hover:text-white"
      >
        Understand the exchange
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </div>
  </Container>
</section>


      {/* =====================================================
          08. DIGITAL PLATFORMS
          CLEAN WHITE
      ====================================================== */}

     

<Section tone="white">
  <div className="space-y-5">

    {/* HEADER */}
    <div className="flex flex-col justify-between gap-3 border-b border-[#E5EBE5] pb-4 sm:flex-row sm:items-end">
      <div>
        <div className="mb-2 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#16834A]" />
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#16834A]">
            Digital exchange
          </p>
        </div>

        <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#173B27] sm:text-4xl lg:text-5xl">
          Technology for
          <span className="text-[#16834A]"> market access.</span>
        </h2>
      </div>

      <Link
        href="/platforms"
        className="inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-bold text-[#08743C] transition hover:gap-3"
      >
        Explore platforms <span className="text-lg">↗</span>
      </Link>
    </div>

    {/* THREE PLATFORM CARDS */}
    <div className="grid gap-3 md:grid-cols-3">
      {PLATFORMS.slice(0, 3).map((platform, index) => (
        <Reveal key={platform.id} delay={index * 70}>
          <PlatformCard p={platform} />
        </Reveal>
      ))}
    </div>

  </div>
</Section>



     
     
      {/* =====================================================
          10. INSIGHTS AND PUBLICATIONS
          WARM IVORY
      ====================================================== */}

    <Section tone="paper" className="!bg-[#F3F5F0]">
  <div className="space-y-7">

    {/* NEWSROOM HEADER */}
    <div className="flex flex-col justify-between gap-5 border-b border-[#D9E1D8] pb-6 lg:flex-row lg:items-end">
      <div className="max-w-3xl">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-[2px] w-8 bg-[#16834A]" />
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#16834A]">
            LCFE Newsroom
          </p>
        </div>

        <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[#172F20] sm:text-4xl lg:text-5xl">
          Market developments.
          <span className="text-[#16834A]"> In perspective.</span>
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#738176] sm:text-base">
          Exchange announcements, industry developments and perspectives
          shaping Nigeria's organised commodities markets.
        </p>
      </div>

      <Link
        href="/bulletin"
        className="inline-flex shrink-0 items-center gap-3 text-sm font-bold text-[#08743C] transition hover:gap-5"
      >
        View all publications <span className="text-lg">↗</span>
      </Link>
    </div>

    {/* NEWSROOM CONTENT */}
    <div className="grid gap-5 lg:grid-cols-[1.5fr_0.85fr]">

      {/* FEATURED STORY */}
      <a
        href="https://punchng.com/lcfe-fmdq-partner-to-strengthen-petroleum-market-infrastructure/"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col justify-between border border-[#DCE4DB] bg-white transition hover:border-[#9DBBA2] hover:shadow-[0_12px_35px_rgba(20,55,32,0.07)]"
      >
        <div>
          {/* FEATURE IMAGE AREA */}
         {/* FEATURE IMAGE AREA */}
<div className="relative flex min-h-[250px] items-end overflow-hidden bg-[#123C27] sm:min-h-[320px]">
  <Image
    src="/assets/petroleum-market.jpg"
    alt="Petroleum and energy market infrastructure"
    fill
    priority
    sizes="(max-width: 1024px) 100vw, 65vw"
    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
  />

  {/* Image overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-[#071C11]/95 via-[#071C11]/45 to-transparent" />

  {/* Subtle green tint */}
  <div className="absolute inset-0 bg-[#123C27]/15" />

  {/* Story content */}
  <div className="relative z-10 max-w-xl p-6 sm:p-8">
    <span className="inline-flex items-center gap-2 border border-white/25 bg-[#123C27]/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#C5E8CE] backdrop-blur-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-[#8FD3A5]" />
      Featured development
    </span>

    <p className="mt-5 text-xs font-semibold uppercase tracking-[0.15em] text-white/75">
      Petroleum markets · Market infrastructure
    </p>

    <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
      LCFE and FMDQ partner to strengthen petroleum market infrastructure.
    </h3>
  </div>
</div>

          {/* FEATURE STORY DETAILS */}
          <div className="p-6 sm:p-8">
            <p className="max-w-2xl text-sm leading-7 text-[#718075]">
              The strategic partnership establishes a framework for
              clearing, settlement and risk-management infrastructure
              for petroleum liquids transactions on LCFE's trading platform.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E7ECE6] bg-[#F8FAF7] px-6 py-4 sm:px-8">
          <div className="flex items-center gap-3 text-xs text-[#849187]">
            <span className="font-bold text-[#365842]">PUNCH</span>
            <span className="h-3 w-px bg-[#D5DED5]" />
            <span>12 November 2026</span>
          </div>

          <span className="inline-flex items-center gap-2 text-xs font-bold text-[#08743C] transition group-hover:gap-4">
            Read full story <span>↗</span>
          </span>
        </div>
      </a>

      {/* LATEST STORIES */}
      <div className="flex flex-col border border-[#DCE4DB] bg-white">

        <div className="flex items-center justify-between border-b border-[#E7ECE6] px-5 py-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#16834A]">
              Market intelligence
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#1A3524]">
              Latest developments
            </h3>
          </div>

          <span className="font-mono text-xs text-[#9AA69B]">
            02—03
          </span>
        </div>

        <div className="flex-1 divide-y divide-[#E9EEE8]">

          {/* STORY 02 */}
          <a
            href="https://www.vanguardngr.com/2026/10/lcfe-bets-on-commodities-exchange-for-transparent-petroleum-pricing-market-efficiency-2/amp/?noamp=mobile"
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-5 transition hover:bg-[#F6F9F5]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#16834A]">
                Energy markets
              </span>
              <span className="font-mono text-[10px] text-[#9AA69B]">
                19 OCT 2026
              </span>
            </div>

            <h4 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-[#203A29] transition group-hover:text-[#16834A]">
              LCFE bets on commodities exchange for transparent petroleum pricing and market efficiency.
            </h4>

            <p className="mt-2 text-xs leading-5 text-[#829084]">
              How organised commodities trading could support price
              discovery and market transparency in Nigeria's petroleum sector.
            </p>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#849187]">
                Vanguard
              </span>
              <span className="text-sm text-[#16834A] transition group-hover:translate-x-1">
                ↗
              </span>
            </div>
          </a>

          {/* STORY 03 */}
          <a
            href="https://www.proshare.co/articles/deepening-the-commodities-market-lcfe-sets-new-agenda-for-broker-led-product-innovation"
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-5 transition hover:bg-[#F6F9F5]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#16834A]">
                Industry development
              </span>
              <span className="font-mono text-[10px] text-[#9AA69B]">
                25 MAY 2026
              </span>
            </div>

            <h4 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-[#203A29] transition group-hover:text-[#16834A]">
              LCFE sets new agenda for broker-led product innovation.
            </h4>

            <p className="mt-2 text-xs leading-5 text-[#829084]">
              A focus on product development and the role of commodities
              brokers in deepening Nigeria's commodities ecosystem.
            </p>

            <div className="mt-4 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#849187]">
                Proshare · LCFE
              </span>
              <span className="text-sm text-[#16834A] transition group-hover:translate-x-1">
                ↗
              </span>
            </div>
          </a>
        </div>

        <Link
          href="/bulletin"
          className="flex items-center justify-between border-t border-[#E7ECE6] bg-[#F8FAF7] px-5 py-4 text-xs font-bold text-[#08743C] transition hover:bg-[#EDF4ED]"
        >
          Explore all market updates
          <span className="text-base">↗</span>
        </Link>
      </div>
    </div>

    {/* NEWSROOM BOTTOM BAR */}
    <div className="flex flex-col justify-between gap-3 border-t border-[#D9E1D8] pt-5 sm:flex-row sm:items-center">
      <p className="text-xs text-[#849187]">
        News and industry coverage relating to the Lagos Commodities and Futures Exchange.
      </p>

      <Link
        href="/bulletin"
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#08743C] hover:gap-3"
      >
        Visit LCFE Bulletin <span>→</span>
      </Link>
    </div>

  </div>
</Section>

      {/* =====================================================
          11. MEMBERSHIP
          DEEP FOREST GREEN
      ====================================================== */}

      <section className="bg-[#F1F0E9] py-12 sm:py-14">
  <Container>
    <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">

      {/* NEWSLETTER */}
      <Reveal className="flex flex-col justify-center">
        <p className="mb-3 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A7650]">
          <span className="h-px w-7 bg-[#A68B5B]" />
          LCFE Market Briefing
        </p>

        <h2 className="max-w-lg text-3xl font-semibold leading-tight tracking-tight text-[#25352A] sm:text-4xl">
          Stay informed.
          <span className="text-[#A68B5B]"> Stay ahead.</span>
        </h2>

        <p className="mt-3 max-w-md text-sm leading-6 text-[#73796F]">
          Receive exchange announcements, commodity market developments
          and important updates directly in your inbox.
        </p>

        <form
          action="/api/newsletter"
          method="POST"
          className="mt-6 flex max-w-xl flex-col gap-2 sm:flex-row"
        >
          <input
            type="email"
            name="email"
            required
            placeholder="Enter your email address"
            aria-label="Email address"
            className="min-h-12 min-w-0 flex-1 border border-[#D8D7CC] bg-[#FAF9F5] px-4 text-sm text-[#25352A] outline-none transition placeholder:text-[#A0A197] focus:border-[#A68B5B]"
          />

          <button
            type="submit"
            className="min-h-12 bg-[#263B2D] px-6 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#3A5741]"
          >
            Subscribe <span className="ml-2">→</span>
          </button>
        </form>

        <p className="mt-3 text-[10px] leading-5 text-[#92958B]">
          By subscribing, you agree to receive LCFE news and updates.
          You can unsubscribe at any time.
        </p>
      </Reveal>

      
    
{/* FIND A DEALING MEMBER FIRM */}
<Reveal delay={120}>
  <div className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden border border-[#D8D6CC] bg-[#E9E7DE] p-6 sm:p-8">

    {/* Background graphic */}
    <div className="pointer-events-none absolute -right-10 -top-12 opacity-60">
      <svg
        viewBox="0 0 320 320"
        fill="none"
        className="h-[280px] w-[280px] text-[#B9B6A7] sm:h-[340px] sm:w-[340px]"
      >
        <circle cx="160" cy="160" r="145" stroke="currentColor" />
        <circle cx="160" cy="160" r="112" stroke="currentColor" />
        <circle cx="160" cy="160" r="78" stroke="currentColor" />
        <path d="M15 160H305M160 15V305" stroke="currentColor" />
        <path d="M57 57L263 263M263 57L57 263" stroke="currentColor" />
        <circle cx="160" cy="160" r="8" fill="#A68B5B" />
      </svg>
    </div>

    {/* Content */}
    <div className="relative z-10">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A7650]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#A68B5B]" />
          Exchange access
        </span>

        <span className="font-mono text-[10px] tracking-widest text-[#9B988B]">
          LCFE / 002
        </span>
      </div>

      <h3 className="mt-8 max-w-[380px] text-3xl font-semibold leading-[1.08] tracking-tight text-[#25372B] sm:text-4xl">
        Access the market through a
        <span className="text-[#A68B5B]"> Dealing Member Firm.</span>
      </h3>

      <p className="mt-4 max-w-sm text-sm leading-6 text-[#73766C]">
        Discover LCFE's Dealing Member Firms and find the right
        point of contact to begin your market participation journey.
      </p>
    </div>

    {/* Action */}
    <div className="relative z-10 mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#CECBBD] pt-5">
      <div>
        <p className="text-xs font-semibold text-[#344536]">
          Dealing Member Directory
        </p>
        <p className="mt-1 text-[10px] text-[#929083]">
          Explore member firms and contact information
        </p>
      </div>

      <Link
        href="/find-a-broker"
        className="inline-flex h-11 items-center gap-4 bg-[#263B2D] px-5 text-xs font-bold text-white transition-all duration-300 hover:bg-[#3D5A43]"
      >
        Find a firm
        <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </div>
  </div>
</Reveal>
    </div>
  </Container>
</section>

    </main>
  );
}
