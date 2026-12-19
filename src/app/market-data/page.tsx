import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { MarketTerminal } from "@/components/MarketTerminal";
import { DATA_MODE } from "@/lib/sample-data";

export const metadata: Metadata = { title: "Market Data", description: "Commodity price charts, market activity and reports from the Lagos Commodities & Futures Exchange." };

export default function MarketDataPage() {
  return (
    <>
      <PageHeader eyebrow="Market data" title="Financial intelligence, in one terminal." intro="Interactive charts, a sector watchlist, market activity and report downloads." crumbs={[{ label: "Market Data" }]} />
      <Section tone="forest" className="!py-12 sm:!py-16">
        {DATA_MODE === "sample" && (
          <div role="note" className="mb-6 border border-gold-400/40 bg-gold-400/10 px-5 py-4 text-sm leading-relaxed text-gold-300">
            <strong className="font-medium">Sample data.</strong> Every figure below is generated for layout and interaction purposes. It is not LCFE market data. Connect the live feed in <code className="font-mono text-xs">src/lib/sample-data.ts</code> to replace it.
          </div>
        )}
        <MarketTerminal />
      </Section>
    </>
  );
}
