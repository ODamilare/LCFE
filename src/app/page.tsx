
import Link from "next/link";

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
import { SampleBadge } from "@/components/SampleBadge";
import { Sparkline } from "@/components/Sparkline";
import { EkoGoldSection } from "@/components/EkoGoldSection";

import { INSIGHTS } from "@/lib/insights";
import { MARKETS } from "@/lib/markets";
import { PLATFORMS } from "@/lib/platforms";
import {
  INSTRUMENTS,
  SAMPLE_AS_OF,
  getSnapshot,
} from "@/lib/sample-data";

const GREEN = "#037537";

const institutionalStats = [
  {
    value: "50+",
    label: "Dealing member firms",
    description: "Exchange participation network",
  },
  {
    value: "30",
    label: "Accredited warehouses",
    description: "Commodity storage infrastructure",
  },
  {
    value: "15+",
    label: "Approved commodities",
    description: "Instruments within the exchange framework",
  },
];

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
    .sort(
      (a, b) => Math.abs(b.chgPct) - Math.abs(a.chgPct)
    )
    .slice(0, 6);

  const sectorCount = new Set(
    INSTRUMENTS.map((instrument) => instrument.sector)
  ).size;

  return (
    <main className="overflow-hidden bg-white">

      {/* =====================================================
          01. HERO
      ====================================================== */}

      <Hero
  images={[
    "/assets/market-hero.jpg",
    "/assets/hero-agriculture.jpg",
    "/assets/hero-warehouse.jpg",
    "/assets/hero-trading.jpg",
  ]}
/>

      {/* =====================================================
          02. EXCHANGE INFORMATION STRIP
      ====================================================== */}

      <section className="border-b border-[#E5EAE5] bg-white">
        <Container>
          <div className="grid grid-cols-2 divide-x divide-y divide-[#E5EAE5] sm:grid-cols-4 sm:divide-y-0">

            <div className="flex items-center gap-3 py-5 sm:px-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#EAF4ED] text-[#037537]">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path d="M12 3 4 7v2h16V7l-8-4ZM5 10v8m4-8v8m6-8v8m4-8v8M3 21h18M4 18h16" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold text-[#18271D]">
                  Licensed exchange
                </p>
                <p className="mt-1 text-[10px] text-[#7A857C]">
                  SEC regulatory framework
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 py-5 pl-4 sm:px-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#EAF4ED] text-[#037537]">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path d="M3 7h18M5 7v12h14V7M8 11h8M8 15h5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold text-[#18271D]">
                  Organised markets
                </p>
                <p className="mt-1 text-[10px] text-[#7A857C]">
                  Structured commodity trading
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 py-5 sm:px-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#EAF4ED] text-[#037537]">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path d="M12 3 4 6v5c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6l-8-3Z" stroke="currentColor" strokeWidth="1.5" /><path d="m8.5 12 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold text-[#18271D]">
                  Market integrity
                </p>
                <p className="mt-1 text-[10px] text-[#7A857C]">
                  Standards and oversight
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 py-5 pl-4 sm:px-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#EAF4ED] text-[#037537]">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <rect x="3" y="4" width="18" height="16" rx="1" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M7 9h10M7 13h6M7 17h3" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold text-[#18271D]">
                  Digital platforms
                </p>
                <p className="mt-1 text-[10px] text-[#7A857C]">
                  Connected exchange services
                </p>
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* =====================================================
          03. ABOUT THE EXCHANGE
      ====================================================== */}

      <section className="relative bg-[#F5F7F4] py-20 sm:py-28">
        <Container>

          <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">

            <Reveal>
              <div className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#037537]">
                <span className="h-px w-9 bg-[#037537]" />
                About the exchange
              </div>

              <h2 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#14251A] sm:text-5xl lg:text-[3.65rem]">
                Building a more structured commodity economy.
              </h2>

              <p className="mt-7 max-w-xl text-[15px] leading-8 text-[#68736A]">
                The Lagos Commodities and Futures Exchange provides an
                organised marketplace designed to strengthen commodity
                trading, improve price transparency and connect market
                participants through structured exchange infrastructure.
              </p>

              <p className="mt-4 max-w-xl text-[15px] leading-8 text-[#68736A]">
                Through market standards, accredited infrastructure,
                trading participation and digital services, LCFE supports
                the development of a more accessible and transparent
                commodity marketplace.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/about">
                  Discover LCFE
                </Button>

                <Link
                  href="/regulation"
                  className="inline-flex items-center gap-3 border border-[#D4DDD5] px-6 py-3.5 text-xs font-semibold text-[#203328] transition hover:border-[#037537] hover:text-[#037537]"
                >
                  Regulatory information
                  <span>↗</span>
                </Link>
              </div>
            </Reveal>

            {/* Institutional statistics */}

            <Reveal delay={120}>
              <div className="border border-[#E0E7DF] bg-white shadow-[0_20px_60px_-40px_rgba(20,50,30,0.2)]">

                <div className="flex items-center justify-between border-b border-[#E8EDE8] px-6 py-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#037537]">
                      Exchange overview
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#1A2B20]">
                      Institutional footprint
                    </p>
                  </div>

                  <span className="flex h-8 w-8 items-center justify-center bg-[#EAF4ED] text-[#037537]">
                    <span className="text-sm">↗</span>
                  </span>
                </div>

                {institutionalStats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`flex items-center justify-between gap-5 px-6 py-6 ${
                      index !== institutionalStats.length - 1
                        ? "border-b border-[#E8EDE8]"
                        : ""
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#233329]">
                        {stat.label}
                      </p>
                      <p className="mt-1 text-xs text-[#849087]">
                        {stat.description}
                      </p>
                    </div>

                    <span className="text-3xl font-semibold tracking-tight text-[#037537] sm:text-4xl">
                      {stat.value}
                    </span>
                  </div>
                ))}

                <div className="bg-[#F5F8F5] px-6 py-3">
                  <p className="text-[10px] leading-5 text-[#859087]">
                    Indicative institutional figures. All statistics
                    require confirmation by LCFE before publication.
                  </p>
                </div>
              </div>
            </Reveal>

          </div>
        </Container>
      </section>

      {/* =====================================================
          04. MARKET SNAPSHOT
      ====================================================== */}

  
<Section tone="white">
  <div className="relative">
    {/* Section heading */}
    <div className="mb-10 flex flex-col gap-6 border-b border-[#E5EBE5] pb-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-[#037537]" />
          <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#037537]">
            Market intelligence
          </span>
        </div>

        <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#173C27] sm:text-4xl lg:text-[2.75rem]">
          Market movements.
          <span className="block text-[#829487]">
            Informed decisions.
          </span>
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-[#69766D]">
          Explore selected commodity instruments and their indicative
          market movements through a unified view of price trends,
          performance and market activity.
        </p>
      </div>

      <Link
        href="/market-data"
        className="group inline-flex w-fit shrink-0 items-center gap-4 border border-[#037537]/20 px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#037537] transition duration-300 hover:border-[#037537] hover:bg-[#037537] hover:text-white"
      >
        Explore market data
        <span className="text-base transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </div>

    <Reveal>
      <div className="overflow-hidden border border-[#DCE6DD] bg-white shadow-[0_12px_40px_rgba(20,55,32,0.045)]">
        {/* Terminal header */}
        <div className="flex flex-col gap-5 border-b border-[#E3EAE4] bg-[#F7FAF7] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex items-center gap-4">
            <div className="flex h-11 w-11 items-center justify-center bg-[#037537] text-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="1.6"
              >
                <path d="M3 17.5 8.5 12l4 3.5L21 6" />
                <path d="M15 6h6v6" />
              </svg>
            </div>

            <div>
              <p className="text-sm font-bold tracking-tight text-[#203B2B]">
                Commodity market watch
              </p>
              <p className="mt-1 text-[10px] text-[#879389]">
                Selected instruments / Market overview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center">
            <span className="h-2 w-2 rounded-full bg-[#C68B2D]" />
            <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#8A7552]">
              Illustrative dataset
            </span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead className="border-b border-[#E7ECE7] bg-white">
              <tr className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#89968C]">
                <th className="px-6 py-5 sm:px-7">Instrument</th>
                <th className="px-5 py-5">Market sector</th>
                <th className="px-5 py-5">Price trend</th>
                <th className="px-5 py-5 text-right">Last index</th>
                <th className="px-6 py-5 text-right sm:px-7">Change</th>
              </tr>
            </thead>

            <tbody>
              {movers.map((item, index) => (
                <tr
                  key={item.symbol}
                  className="group border-b border-[#EDF1ED] transition-colors duration-200 last:border-0 hover:bg-[#F7FAF7]"
                >
                  <td className="px-6 py-5 sm:px-7">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#E4EBE4] bg-[#F8FAF8] text-[9px] font-bold text-[#8A998D] transition-colors group-hover:border-[#037537]/20 group-hover:text-[#037537]">
                        0{index + 1}
                      </span>

                      <div>
                        <p className="text-[13px] font-semibold text-[#203B2B]">
                          {item.name}
                        </p>
                        <p className="mt-1 font-mono text-[10px] tracking-wide text-[#9AA49B]">
                          {item.symbol}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-5">
                    <span className="inline-flex border border-[#E8EDE8] bg-[#FAFBFA] px-2.5 py-1.5 text-[10px] font-medium text-[#68776C]">
                      {item.sector}
                    </span>
                  </td>

                  <td className="px-5 py-5">
                    <Sparkline
                      data={item.spark}
                      up={item.chg >= 0}
                    />
                  </td>

                  <td className="num px-5 py-5 text-right">
                    <span className="text-[13px] font-semibold text-[#263D2E]">
                      {item.last.toFixed(2)}
                    </span>
                  </td>

                  <td className="px-6 py-5 text-right sm:px-7">
                    <span
                      className={`inline-flex min-w-[76px] items-center justify-center gap-1 px-2.5 py-2 text-[11px] font-bold ${
                        item.chg >= 0
                          ? "bg-[#EAF5ED] text-[#18743B]"
                          : "bg-[#FCEEEE] text-[#B34242]"
                      }`}
                    >
                      <span>{item.chg >= 0 ? "↑" : "↓"}</span>
                      {item.chgPct.toFixed(2)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table footer */}
        <div className="flex flex-col gap-4 border-t border-[#E5EBE5] bg-[#F8FAF8] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <div className="flex flex-wrap items-center gap-3">
            <SampleBadge className="!border-[#C68B2D]/40 !bg-[#C68B2D]/[0.06] !text-[#9A6A20]" />
            <p className="text-[10px] text-[#849087]">
              Sample market data · As of {SAMPLE_AS_OF}
            </p>
          </div>

          <Link
            href="/market-data"
            className="group inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#037537]"
          >
            View market intelligence
            <span className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </Reveal>

    {/* Supporting information */}
    <div className="mt-5 flex flex-col gap-2 text-[10px] leading-5 text-[#929D94] sm:flex-row sm:items-center sm:justify-between">
      <p>
        Market indicators shown are illustrative and do not represent
        confirmed live exchange prices.
      </p>
      <p className="font-semibold uppercase tracking-[0.12em] text-[#718276]">
        LCFE · Market information
      </p>
    </div>
  </div>
</Section>


      {/* =====================================================
          05. EKO GOLD
      ====================================================== */}

      <EkoGoldSection />

      {/* =====================================================
          06. MARKET ECOSYSTEM
      ====================================================== */}

      <Section
        tone="dark"
        className="relative overflow-hidden !py-20 sm:!py-28"
      >

        <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-[340px] w-[340px] rounded-full border border-white/[0.07]" />

        <div className="relative z-10">

          <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">

            <div>
              <SectionHeading
                dark
                eyebrow="The LCFE marketplace"
                title="An integrated commodity exchange ecosystem."
                intro="A structured marketplace connecting commodity producers, traders, investors and institutional market participants."
              />
            </div>

            <p className="max-w-md border-l border-white/20 pl-6 text-sm leading-7 text-white/55">
              Explore the markets that form the LCFE ecosystem,
              with dedicated information, instruments and services
              supporting Nigeria's evolving commodity economy.
            </p>

          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MARKETS.map((market, index) => (
              <Reveal key={market.slug} delay={index * 70}>
                <MarketCard
                  m={market}
                  index={index}
                />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">
                Understand the LCFE market structure
              </p>
              <p className="mt-1 text-xs text-white/50">
                Discover the markets, products and exchange framework.
              </p>
            </div>

            <Link
              href="/products"
              className="inline-flex w-fit items-center gap-3 border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white hover:text-[#14251A]"
            >
              Explore exchange products
              <span>↗</span>
            </Link>
          </div>

        </div>
      </Section>

      {/* =====================================================
          07. EXCHANGE INFRASTRUCTURE
      ====================================================== */}

      <section className="bg-[#F5F7F4] py-20 sm:py-28">
        <Container>

          <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-end">

            <div>
              <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#037537]">
                <span className="h-px w-8 bg-[#037537]" />
                Exchange infrastructure
              </p>

              <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[#17281D] sm:text-4xl lg:text-5xl">
                The infrastructure behind an organised market.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#748076]">
              LCFE's exchange ecosystem brings together market
              information, trading participation, storage infrastructure
              and digital services within a coordinated marketplace.
            </p>

          </div>

          <div className="grid border-l border-t border-[#DCE5DC] sm:grid-cols-2 lg:grid-cols-4">

            {exchangeServices.map((service) => (
              <div
                key={service.number}
                className="group border-b border-r border-[#DCE5DC] bg-transparent p-6 transition hover:bg-white sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#037537]">
                    {service.number}
                  </span>
                  <span className="text-lg text-[#A8B6AA] transition group-hover:translate-x-1 group-hover:text-[#037537]">
                    ↗
                  </span>
                </div>

                <h3 className="mt-12 text-lg font-semibold text-[#203328]">
                  {service.title}
                </h3>

                <p className="mt-3 text-xs leading-6 text-[#7C887E]">
                  {service.description}
                </p>
              </div>
            ))}

          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE5DC] pt-6">
            <p className="text-xs text-[#89938A]">
              Discover the exchange's infrastructure and services.
            </p>

            <Link
              href="/how-trading-works"
              className="text-xs font-bold text-[#037537] hover:underline"
            >
              How trading works →
            </Link>
          </div>

        </Container>
      </section>

      {/* =====================================================
          08. DIGITAL PLATFORMS
      ====================================================== */}

      <Section tone="white">

        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

          <SectionHeading
            className="!mb-0"
            eyebrow="Digital exchange"
            title="The digital infrastructure for market access."
            intro="A central directory to LCFE's digital applications and services. Each platform serves a distinct function within the exchange ecosystem."
          />

          <Link
            href="/platforms"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#037537] hover:underline"
          >
            All platforms →
          </Link>

        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORMS.slice(0, 4).map((platform, index) => (
            <Reveal key={platform.id} delay={index * 70}>
              <PlatformCard p={platform} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 border border-[#E4EAE4] bg-[#F7F9F7] p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">

          <div>
            <p className="text-sm font-semibold text-[#203328]">
              One institutional gateway. Multiple digital services.
            </p>
            <p className="mt-2 max-w-2xl text-xs leading-6 text-[#7C887E]">
              Access the platform directory to learn about available
              applications, their functions and how they support
              exchange participation.
            </p>
          </div>

          <Button href="/platforms">
            Explore digital platforms
          </Button>

        </div>

      </Section>

      {/* =====================================================
          09. QUICK ACCESS DIRECTORY
      ====================================================== */}

      <section className="border-y border-[#E5EAE5] bg-white">
        <Container>

          <div className="grid divide-y divide-[#E5EAE5] md:grid-cols-3 md:divide-x md:divide-y-0">

            {quickLinks.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                className="group py-8 transition md:px-7 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#037537]">
                    {item.number}
                  </span>
                  <span className="text-lg text-[#A7B3A8] transition group-hover:translate-x-1 group-hover:text-[#037537]">
                    ↗
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-[#203328]">
                  {item.title}
                </h3>

                <p className="mt-2 max-w-xs text-xs leading-6 text-[#849087]">
                  {item.description}
                </p>

                <p className="mt-5 text-[10px] font-bold uppercase tracking-wider text-[#037537]">
                  {item.label} →
                </p>
              </Link>
            ))}

          </div>

        </Container>
      </section>

      {/* =====================================================
          10. INSIGHTS AND PUBLICATIONS
      ====================================================== */}

      <Section tone="paper">

        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

          <SectionHeading
            className="!mb-0"
            eyebrow="Knowledge and information"
            title="Insights, research and publications."
            intro="Explore exchange updates, market perspectives and information resources."
          />

          <Link
            href="/bulletin"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#037537] hover:underline"
          >
            View publications →
          </Link>

        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {INSIGHTS.slice(0, 3).map((article, index) => (
            <Reveal key={article.slug} delay={index * 70}>
              <InsightCard a={article} />
            </Reveal>
          ))}
        </div>

      </Section>

      {/* =====================================================
          11. MEMBERSHIP
      ====================================================== */}

      <section className="relative overflow-hidden bg-[#07351F] py-20 text-white sm:py-28">

        <div className="pointer-events-none absolute -right-24 -top-40 h-[600px] w-[600px] rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -right-4 -top-20 h-[440px] w-[440px] rounded-full border border-white/[0.08]" />
        <div className="pointer-events-none absolute -right-20 bottom-[-250px] h-[500px] w-[500px] rounded-full bg-[#037537]/30 blur-3xl" />

        <Container>

          <div className="relative z-10 grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">

            <Reveal className="max-w-3xl">

              <p className="mb-6 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B8D9BE]">
                <span className="h-px w-9 bg-[#B8D9BE]" />
                Participation and membership
              </p>

              <h2 className="text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                Participate in the future of organised commodity markets.
              </h2>

              <p className="mt-7 max-w-xl text-sm leading-7 text-white/65">
                Discover the LCFE membership framework, participation
                requirements and services available to prospective
                market participants.
              </p>

            </Reveal>

            <Reveal delay={120}>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">

                <Button href="/membership">
                  Membership information
                </Button>

                <Button
                  href="/apply"
                  variant="outline"
                >
                  Explore application process
                </Button>

              </div>
            </Reveal>

          </div>

          <div className="relative z-10 mt-16 grid gap-5 border-t border-white/15 pt-7 sm:grid-cols-3">

            <div>
              <p className="text-xs font-semibold text-white">
                Membership framework
              </p>
              <p className="mt-2 text-[11px] leading-5 text-white/45">
                Understand the available participation categories.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-white">
                Application information
              </p>
              <p className="mt-2 text-[11px] leading-5 text-white/45">
                Review the application and onboarding process.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-white">
                Participant support
              </p>
              <p className="mt-2 text-[11px] leading-5 text-white/45">
                Access relevant information and enquiry channels.
              </p>
            </div>

          </div>

        </Container>
      </section>

    </main>
  );
}
