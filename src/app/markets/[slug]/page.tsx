import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { SampleBadge } from "@/components/SampleBadge";
import { Sparkline } from "@/components/Sparkline";
import { PriceChart } from "@/components/PriceChart";
import { MARKETS, SPEC_FIELDS } from "@/lib/markets";
import { MEDIA } from "@/lib/media";
import { getSeries, getSnapshot } from "@/lib/sample-data";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return MARKETS.map((m) => ({ slug: m.slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = MARKETS.find((x) => x.slug === slug);
  return m ? { title: `${m.name} Market`, description: m.tagline } : {};
}

export default async function MarketPage({ params }: Props) {
  const { slug } = await params;
  const m = MARKETS.find((x) => x.slug === slug);
  if (!m) notFound();
  const quotes = getSnapshot().filter((q) => q.sector === m.sector);
  const lead = quotes[0];
  return (
    <>
      <PageHeader eyebrow="Market" title={m.name} intro={m.tagline} image={MEDIA[m.slug]} crumbs={[{ label: "Markets", href: "/markets" }, { label: m.name }]} />
      <Section tone="paper">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="eyebrow mb-4">Overview</p>
            <p className="text-lg leading-relaxed text-ink/75">{m.overview}</p>
            <dl className="mt-10 divide-y divide-forest-900/10 border-y border-forest-900/10">
              {SPEC_FIELDS.map((f) => (
                <div key={f} className="flex items-baseline justify-between gap-6 py-3.5 text-sm"><dt className="text-forest-900">{f}</dt><dd className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40">To be supplied by LCFE</dd></div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={100}>
            <div className="bg-forest-950 p-6 text-white">
              <div className="mb-4 flex items-center justify-between"><p className="display text-2xl">{lead.name}</p><SampleBadge /></div>
              <PriceChart compact data={getSeries(lead.symbol, "6M")} label={`${lead.name}, 6 months`} />
            </div>
          </Reveal>
        </div>
      </Section>
      <Section tone="white">
        <SectionHeading eyebrow="Instruments" title={`${m.name} at a glance.`} intro="Illustrative instruments and index-point series. Not LCFE's confirmed product list or prices." />
        <div className="overflow-x-auto border border-forest-900/10">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="border-b border-forest-900/10 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50"><tr><th className="px-6 py-4 font-normal">Instrument</th><th className="px-6 py-4 font-normal">30 days</th><th className="px-6 py-4 text-right font-normal">Last (idx)</th><th className="px-6 py-4 text-right font-normal">Change</th></tr></thead>
            <tbody>
              {quotes.map((q) => (
                <tr key={q.symbol} className="border-b border-forest-900/5 last:border-0">
                  <td className="px-6 py-4 font-medium text-forest-900">{q.name}</td>
                  <td className="px-6 py-4"><Sparkline data={q.spark} up={q.chg >= 0} /></td>
                  <td className="num px-6 py-4 text-right">{q.last.toFixed(2)}</td>
                  <td className={`num px-6 py-4 text-right ${q.chg >= 0 ? "text-emerald-700" : "text-rose-700"}`}>{q.chg >= 0 ? "+" : ""}{q.chgPct.toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-8 flex flex-wrap gap-4"><Button href="/market-data" variant="dark">Open market terminal</Button><Button href="/platforms" variant="line">Go to platforms</Button></div>
        <p className="mt-12 text-sm text-ink/60">Other markets: {MARKETS.filter((x) => x.slug !== m.slug).map((x, i, a) => <span key={x.slug}><Link className="text-forest-700 underline underline-offset-4 hover:text-gold-600" href={`/markets/${x.slug}`}>{x.name}</Link>{i < a.length - 1 ? ", " : ""}</span>)}</p>
      </Section>
    </>
  );
}
