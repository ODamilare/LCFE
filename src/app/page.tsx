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

export default function HomePage() {
  const movers = [...getSnapshot()].sort((a, b) => Math.abs(b.chgPct) - Math.abs(a.chgPct)).slice(0, 6);
  const sectors = new Set(INSTRUMENTS.map((i) => i.sector)).size;
  const activity = getActivity();
  return (
    <>
      <Hero />

      <section className="bg-forest-900 py-16 text-white" aria-label="Exchange statistics">
        <Container>
          <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            <StatCard value={String(sectors)} label="Market sectors" sample={false} />
            <StatCard value={String(INSTRUMENTS.length)} label="Illustrative instruments" />
            <StatCard value={`${activity[0].share}%`} label="Agriculture share of activity" />
            <StatCard value="00" label="Placeholder: replace with verified figure" />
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

      <Section tone="dark" className="grain overflow-hidden">
        <Backdrop intensity={0.5} />
        <SectionHeading dark eyebrow="Markets" title="Four markets. One exchange." intro="Dedicated pages for each LCFE market, with market information, instruments and resources." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MARKETS.map((m, i) => <Reveal key={m.slug} delay={i * 80}><MarketCard m={m} index={i} /></Reveal>)}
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
