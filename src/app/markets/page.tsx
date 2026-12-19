import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { MarketCard } from "@/components/Cards";
import { Reveal } from "@/components/Reveal";
import { MARKETS } from "@/lib/markets";

export const metadata: Metadata = { title: "Markets", description: "LCFE's Agriculture, Solid Minerals, Oil & Gas and Currency markets." };

export default function MarketsPage() {
  return (
    <>
      <PageHeader eyebrow="Markets" title="Four markets, one exchange." intro="Explore each LCFE market." crumbs={[{ label: "Markets" }]} />
      <Section tone="dark">
        <div className="grid gap-4 sm:grid-cols-2">
          {MARKETS.map((m, i) => <Reveal key={m.slug} delay={(i % 2) * 80}><MarketCard m={m} index={i} /></Reveal>)}
        </div>
      </Section>
    </>
  );
}
