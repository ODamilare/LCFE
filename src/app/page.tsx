import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { InsightCard, MarketCard, PlatformCard, StatCard } from "@/components/Cards";
import { SampleBadge } from "@/components/SampleBadge";
import { Sparkline } from "@/components/Sparkline";
import { Backdrop } from "@/components/Backdrop";
import { ArrowRight } from "@/components/Icons";
import { INSIGHTS } from "@/lib/insights";
import { MARKETS } from "@/lib/markets";
import { PLATFORMS } from "@/lib/platforms";
import { INSTRUMENTS, SAMPLE_AS_OF, getActivity, getSnapshot } from "@/lib/sample-data";
import { EkoGoldSection } from "@/components/EkoGoldSection";
export default function HomePage() {
  const movers = [...getSnapshot()].sort((a, b) => Math.abs(b.chgPct) - Math.abs(a.chgPct)).slice(0, 6);
  const sectors = new Set(INSTRUMENTS.map((i) => i.sector)).size;
  const activity = getActivity();
  return (
    <>
      <Hero
  image="/assets/market-hero.jpg"
  imageAlt="Agricultural commodities trading"
/>

      <section
  className="relative overflow-hidden bg-[#F5F2E9] py-20 text-[#171D18] sm:py-24"
  aria-label="About LCFE"
>
  <Container>
    <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      {/* Left: About LCFE */}
      <div>
        <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-[#037537]">
          <span className="h-px w-8 bg-[#037537]" />
          About LCFE
        </span>

        <h2 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.6rem]">
          The exchange that brings{" "}
          <span className="text-[#037537]">order and fair prices</span> to
          Nigeria&apos;s commodity trade.
        </h2>

        <p className="mt-7 max-w-xl text-base leading-8 text-[#626960] sm:text-lg">
          The Lagos Commodities and Futures Exchange is a private exchange
          licensed by the Securities and Exchange Commission. We set the
          standards goods must meet, accredit the warehouses that store them
          and the brokers who trade them, and publish the prices for everyone
          to see.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <Link
            href="/about"
            className="inline-flex items-center gap-3 bg-[#037537] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#025B2B]"
          >
            About the Exchange
            <span aria-hidden="true">↗</span>
          </Link>

          <Link
            href="/regulation"
            className="inline-flex items-center gap-3 border border-[#D5D8CE] px-6 py-4 text-sm font-semibold text-[#202820] transition hover:border-[#037537] hover:text-[#037537]"
          >
            Regulation and disclosures
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      {/* Right: Exchange statistics */}
      <div className="grid grid-cols-2 border-l border-t border-[#DCDDD3]">
        <div className="min-h-48 border-b border-r border-[#DCDDD3] p-6 sm:p-8">
          <span className="text-4xl font-semibold tracking-tight text-[#037537] sm:text-5xl">
            50+
          </span>
          <p className="mt-5 text-sm font-semibold text-[#252D26] sm:text-base">
            Dealing member firms
          </p>
          <p className="mt-2 text-xs leading-5 text-[#777E74]">
            Firms participating in the exchange.
          </p>
        </div>

        <div className="min-h-48 border-b border-r border-[#DCDDD3] p-6 sm:p-8">
          <span className="text-4xl font-semibold tracking-tight text-[#037537] sm:text-5xl">
            30
          </span>
          <p className="mt-5 text-sm font-semibold text-[#252D26] sm:text-base">
            Accredited warehouses
          </p>
          <p className="mt-2 text-xs leading-5 text-[#777E74]">
            Infrastructure supporting commodity storage.
          </p>
        </div>

        <div className="col-span-2 border-b border-r border-[#DCDDD3] p-6 sm:p-8">
          <span className="text-5xl font-semibold tracking-tight text-[#037537] sm:text-6xl">
            15+
          </span>
          <p className="mt-4 text-sm font-semibold text-[#252D26] sm:text-base">
            SEC-approved commodities
          </p>
          <p className="mt-2 max-w-sm text-xs leading-5 text-[#777E74]">
            Commodities approved for trading within the exchange&apos;s
            regulatory framework.
          </p>
        </div>
      </div>
    </div>

    {/* Bottom note */}
    <div className="mt-10 flex flex-col gap-3 border-t border-[#DCDDD3] pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-xs text-[#858B81]">
        Figures are indicative and subject to confirmation by LCFE.
      </p>
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#037537]">
        Standards · Infrastructure · Price Transparency
      </span>
    </div>
  </Container>
</section>

      <Section tone="paper">
        <SectionHeading eyebrow="Market highlights" title="The day's movers, at a glance." intro="A snapshot of the largest moves across LCFE's market sectors. The full terminal is one click away." />
        <Reveal>
          <div className="overflow-x-auto border border-forest-900/10 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">Largest sample price moves</caption>
              <thead className="border-b border-forest-900/10 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50">
                <tr><th className="px-6 py-4 font-normal">Instrument</th><th className="px-6 py-4 font-normal">Sector</th><th className="px-6 py-4 font-normal">30 days</th><th className="px-6 py-4 text-right font-normal">Last (idx)</th><th className="px-6 py-4 text-right font-normal">Change</th></tr>
              </thead>
              <tbody>
                {movers.map((m) => (
                  <tr key={m.symbol} className="border-b border-forest-900/5 last:border-0 hover:bg-forest-50/60">
                    <td className="px-6 py-4"><span className="font-medium text-forest-900">{m.name}</span> <span className="ml-1 font-mono text-[11px] text-ink/40">{m.symbol}</span></td>
                    <td className="px-6 py-4 text-ink/60">{m.sector}</td>
                    <td className="px-6 py-4"><Sparkline data={m.spark} up={m.chg >= 0} /></td>
                    <td className="num px-6 py-4 text-right">{m.last.toFixed(2)}</td>
                    <td className={`num px-6 py-4 text-right ${m.chg >= 0 ? "text-emerald-700" : "text-rose-700"}`}>{m.chg >= 0 ? "+" : ""}{m.chgPct.toFixed(2)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="flex items-center gap-3 text-xs text-ink/55"><SampleBadge className="!text-gold-600 !border-gold-500/40" /> Illustrative series as of {SAMPLE_AS_OF}. Not LCFE market data.</p>
            <Button href="/market-data" variant="line">Open market terminal</Button>
          </div>
        </Reveal>
      </Section>
      
      <EkoGoldSection />

     <Section tone="dark" className="grain relative overflow-hidden py-24 lg:py-32">
  <Backdrop intensity={0.5} />

  <div className="relative z-10">
    {/* Section introduction */}
    <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
      <div>
        <div className="mb-6 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#B8D9BE]">
          <span className="h-px w-9 bg-[#B8D9BE]" />
          Explore our markets
        </div>

        <SectionHeading
          dark
          eyebrow="The LCFE marketplace"
          title="Four markets. One exchange."
          intro="A structured marketplace connecting commodity producers, traders, investors and market participants through organised trading and transparent price discovery."
        />
      </div>

      <div className="max-w-md border-l border-white/20 pl-6 lg:ml-auto">
        <p className="text-sm leading-7 text-white/65">
          Explore the markets that make up the LCFE ecosystem. Each market
          provides dedicated information, instruments and resources for
          understanding its role in Nigeria's commodity economy.
        </p>
      </div>
    </div>

    {/* Market cards */}
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {MARKETS.map((m, i) => (
        <Reveal key={m.slug} delay={i * 80}>
          <MarketCard m={m} index={i} />
        </Reveal>
      ))}
    </div>

    {/* Bottom information strip */}
    <div className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm font-semibold text-white">
          Discover the LCFE market structure
        </p>
        <p className="mt-1 text-sm text-white/50">
          Learn how the exchange organises and supports commodity trading.
        </p>
      </div>

      <Link
        href="/markets"
        className="inline-flex w-fit items-center gap-3 border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:border-[#B8D9BE] hover:bg-[#037537]"
      >
        Explore all markets
        <span aria-hidden="true">↗</span>
      </Link>
    </div>
  </div>
</Section>

      <Section tone="white">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
          <SectionHeading className="!mb-0" eyebrow="Our platforms" title="Every LCFE platform, one front door." intro="A central directory to LCFE's existing applications. This site links to them; it does not replace them." />
          <Link href="/platforms" className="inline-flex items-center gap-2 text-sm text-forest-900 hover:text-gold-600">All platforms <ArrowRight width={16} height={16} /></Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORMS.slice(0, 4).map((p, i) => <Reveal key={p.id} delay={i * 80}><PlatformCard p={p} /></Reveal>)}
        </div>
      </Section>

      <Section tone="paper">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
          <SectionHeading className="!mb-0" eyebrow="Insights" title="News, research and reports." />
          <Link href="/insights" className="inline-flex items-center gap-2 text-sm text-forest-900 hover:text-gold-600">All insights <ArrowRight width={16} height={16} /></Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {INSIGHTS.slice(0, 3).map((a, i) => <Reveal key={a.slug} delay={i * 80}><InsightCard a={a} /></Reveal>)}
        </div>
      </Section>

      <section className="grain relative overflow-hidden bg-forest-950 py-24 text-white">
        <Backdrop intensity={0.7} />
        <Container>
          <Reveal className="max-w-3xl">
            <p className="eyebrow mb-5">Membership</p>
            <h2 className="display text-4xl leading-tight sm:text-5xl">Join the LCFE participant community.</h2>
            <p className="mt-6 max-w-xl text-lg text-white/70">Learn about participation, the onboarding journey and how to make an enquiry.</p>
            <div className="mt-9 flex flex-wrap gap-4"><Button href="/membership">Membership information</Button><Button href="/contact?type=membership" variant="outline">Make an enquiry</Button></div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
