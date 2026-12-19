
import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { MarketTerminal } from "@/components/MarketTerminal";
import { DATA_MODE } from "@/lib/sample-data";

export const metadata: Metadata = {
  title: "Market Data Centre",
  description:
    "Explore commodity prices, market activity, market intelligence and publications from the Lagos Commodities & Futures Exchange.",
};

const marketFeatures = [
  {
    number: "01",
    title: "Commodity prices",
    description:
      "Explore available commodity pricing information and understand how prices are presented across the exchange.",
    tag: "PRICE INFORMATION",
  },
  {
    number: "02",
    title: "Market activity",
    description:
      "Follow available market activity indicators and review information relating to commodity market participation.",
    tag: "MARKET ACTIVITY",
  },
  {
    number: "03",
    title: "Market performance",
    description:
      "Use charts and historical information, where available, to examine market movements and performance over time.",
    tag: "MARKET ANALYSIS",
  },
  {
    number: "04",
    title: "Exchange publications",
    description:
      "Access market reports, exchange announcements and publications that provide additional market context.",
    tag: "RESEARCH & REPORTS",
  },
];

const dataGuide = [
  {
    number: "01",
    title: "Prices",
    description:
      "Price information helps market participants understand the quoted value of commodities and monitor price movements.",
  },
  {
    number: "02",
    title: "Volumes",
    description:
      "Where reported, volume information provides context about the quantity of commodities traded or recorded within a reporting period.",
  },
  {
    number: "03",
    title: "Market trends",
    description:
      "Charts and historical observations can help visitors understand how market values have changed over time.",
  },
];

const resources = [
  {
    number: "01",
    category: "MARKET PUBLICATIONS",
    title: "Market reports and bulletins",
    description:
      "Explore exchange publications and market information designed to support a better understanding of commodity markets.",
    href: "/bulletin",
    link: "Explore publications",
  },
  {
    number: "02",
    category: "EXCHANGE PRODUCTS",
    title: "Discover our products",
    description:
      "Learn about the commodities, products and instruments available across LCFE's market offerings.",
    href: "/products",
    link: "View products",
  },
  {
    number: "03",
    category: "MARKET PARTICIPATION",
    title: "How trading works",
    description:
      "Understand the trading process, participation requirements and relevant exchange procedures.",
    href: "/how-trading-works",
    link: "Explore trading",
  },
];

export default function MarketDataPage() {
  return (
    <>
      <PageHeader
        eyebrow="LCFE MARKET INTELLIGENCE"
        title="Market Data Centre"
        intro="Discover commodity market information, explore price movements and access insights from the Lagos Commodities & Futures Exchange."
        crumbs={[{ label: "Market Data" }]}
      />

      {/* INTRODUCTION */}
      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#037537]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#037537]">
                Information for informed decisions
              </span>
            </div>

            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-[#173B28] sm:text-4xl lg:text-[46px]">
              Bringing greater visibility to
              <span className="text-[#037537]"> commodity markets.</span>
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-[#68766C] sm:text-base">
              Reliable market information is essential to the development of
              organised commodity markets. The LCFE Market Data Centre brings
              relevant market information and exchange resources together in
              one accessible destination.
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-8 text-[#68766C]">
              Whether you are a market participant, investor, producer,
              processor or researcher, this centre provides a starting point
              for exploring the information available through the exchange.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center justify-center bg-[#037537] px-6 py-3.5 text-xs font-bold text-white transition-colors hover:bg-[#025D2C]"
              >
                Explore exchange products <span className="ml-3">→</span>
              </Link>

              <Link
                href="/bulletin"
                className="inline-flex items-center justify-center border border-[#DCE6DE] px-6 py-3.5 text-xs font-bold text-[#245237] transition-colors hover:border-[#037537] hover:bg-[#F4F8F4]"
              >
                View market reports
              </Link>
            </div>
          </div>

          {/* INFORMATION PANEL */}
          <div className="relative overflow-hidden bg-[#037537] p-7 text-white sm:p-9">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10"
            />

            <div className="relative">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
                The role of market intelligence
              </p>

              <h3 className="mt-5 text-2xl font-semibold leading-snug sm:text-3xl">
                Better information.
                <br />
                Stronger markets.
              </h3>

              <p className="mt-5 text-sm leading-7 text-white/75">
                Market transparency helps participants assess available
                information, understand market conditions and make more
                informed commercial decisions.
              </p>

              <div className="mt-8 border-t border-white/20 pt-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
                  Explore the exchange
                </p>
                <Link
                  href="/about"
                  className="mt-3 inline-flex items-center gap-3 text-sm font-semibold text-white hover:text-white/75"
                >
                  About Lagos Commodities & Futures Exchange
                  <span>↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARKET TERMINAL */}
      <Section tone="white" className="!py-12 sm:!py-16 lg:!py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#037537]">
                Live market interface
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#173B28] sm:text-4xl">
                Explore the market
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#748078]">
                Access the available market dashboard, review commodity
                information and explore market activity through the LCFE
                interface.
              </p>
            </div>

            <div className="flex items-center gap-3 border border-[#E1E9E2] bg-white px-4 py-3">
              <span
                className={`h-2 w-2 rounded-full ${
                  DATA_MODE === "sample" ? "bg-amber-500" : "bg-[#037537]"
                }`}
              />
              <div>
                <p className="text-[9px] font-bold uppercase tracking-wider text-[#929B93]">
                  Information status
                </p>
                <p className="mt-1 text-xs font-semibold text-[#245237]">
                  {DATA_MODE === "sample"
                    ? "Demonstration environment"
                    : "Configured data environment"}
                </p>
              </div>
            </div>
          </div>

          {DATA_MODE === "sample" && (
            <div
              role="note"
              className="mb-6 flex gap-3 border border-[#E9DDBB] bg-[#FFFCF4] p-5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#F6EFD9] text-sm font-bold text-[#98752C]">
                i
              </span>

              <div>
                <p className="text-sm font-semibold text-[#745B27]">
                  Demonstration data notice
                </p>
                <p className="mt-1 text-xs leading-6 text-[#81765D]">
                  The figures currently displayed are sample information for
                  demonstration and interface testing. They are not official
                  LCFE prices, volumes or trading activity. Live market
                  information must be connected and verified before being
                  presented as official exchange data.
                </p>
              </div>
            </div>
          )}

          <div className="overflow-hidden border border-[#DFE8E0] bg-white shadow-[0_12px_40px_rgba(20,60,35,0.06)]">
            <MarketTerminal />
          </div>

          <p className="mt-4 text-[11px] leading-6 text-[#8A948C]">
            Market information is subject to the availability, reporting
            frequency and verification of the relevant exchange data.
          </p>
        </div>
      </Section>

      {/* MARKET INFORMATION COVERAGE */}
      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#037537]">
                What you can explore
              </p>

              <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#173B28] sm:text-4xl">
                A broader view of commodity markets.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#748078]">
                Market intelligence extends beyond individual price points.
                It includes the information, analysis and publications that
                help provide context to commodity market developments.
              </p>

              <Link
                href="/products"
                className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-[#037537] hover:text-[#025D2C]"
              >
                Explore LCFE products <span>→</span>
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {marketFeatures.map((feature) => (
                <div
                  key={feature.number}
                  className="border border-[#E5EBE5] bg-[#FAFCFA] p-6 transition-colors hover:border-[#A8C8B0] hover:bg-[#F3F8F3]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#037537]">
                      {feature.number}
                    </span>
                    <span className="h-px w-8 bg-[#B6CDBB]" />
                  </div>

                  <p className="mt-7 text-[9px] font-bold tracking-[0.15em] text-[#8A978C]">
                    {feature.tag}
                  </p>

                  <h3 className="mt-2 text-lg font-semibold text-[#173B28]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-[#758078]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UNDERSTANDING MARKET DATA */}
      <section className="bg-[#F2F7F2] px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#037537]">
              Market data explained
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#173B28] sm:text-4xl">
              Making market information easier to understand.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#748078]">
              Different types of market information provide different
              perspectives. Understanding what each represents helps visitors
              interpret the information presented by the exchange.
            </p>
          </div>

          <div className="grid gap-0 border border-[#DFE8DF] bg-white md:grid-cols-3">
            {dataGuide.map((item, index) => (
              <div
                key={item.number}
                className={`p-7 sm:p-8 ${
                  index !== 2 ? "border-b border-[#E7EDE7] md:border-b-0 md:border-r" : ""
                }`}
              >
                <span className="text-xs font-bold tracking-widest text-[#037537]">
                  {item.number}
                </span>

                <h3 className="mt-8 text-xl font-semibold text-[#173B28]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#758078]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICATIONS AND RESOURCES */}
      <section className="bg-white px-5 py-14 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#037537]">
                Knowledge and resources
              </p>

              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#173B28] sm:text-4xl">
                Go beyond the numbers.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#748078]">
              Explore additional exchange information and resources to
              understand the products, publications and processes behind the
              market.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            {resources.map((resource) => (
              <Link
                key={resource.number}
                href={resource.href}
                className="group flex min-h-[250px] flex-col border border-[#E2EAE3] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#037537]/40 hover:shadow-[0_12px_35px_rgba(20,60,35,0.07)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#037537]">
                    {resource.number}
                  </span>
                  <span className="text-xl text-[#037537] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>

                <p className="mt-9 text-[9px] font-bold tracking-[0.17em] text-[#89958B]">
                  {resource.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-[#173B28]">
                  {resource.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#748078]">
                  {resource.description}
                </p>

                <span className="mt-7 text-xs font-bold text-[#037537]">
                  {resource.link} <span className="ml-1">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#037537] px-5 py-14 text-white sm:px-8 lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
              Participate in the market
            </p>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to explore the LCFE market?
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/75">
              Discover the exchange, learn about available products and
              understand how to participate in organised commodity trading.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/how-trading-works"
              className="bg-white px-6 py-4 text-xs font-bold text-[#037537] transition-colors hover:bg-[#EDF5ED]"
            >
              How trading works →
            </Link>

            <Link
              href="/find-a-broker"
              className="border border-white/40 px-6 py-4 text-xs font-bold text-white transition-colors hover:bg-white/10"
            >
              Find a broker
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
