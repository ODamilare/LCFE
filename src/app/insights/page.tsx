import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { InsightCard } from "@/components/Cards";
import { Reveal } from "@/components/Reveal";
import { INSIGHTS } from "@/lib/insights";

export const metadata: Metadata = { title: "Insights", description: "Industry news, research, market reports and announcements from LCFE." };

export default function InsightsPage() {
  const cats = ["News", "Research", "Market Report", "Announcement"] as const;
  return (
    <>
      <PageHeader eyebrow="Insights" title="News, research and market reports." intro="Announcements and analysis from LCFE and the commodities markets it serves." crumbs={[{ label: "Insights" }]} />
      <Section tone="paper">
        <p role="note" className="mb-10 border border-gold-500/40 bg-gold-400/10 px-5 py-4 text-sm text-forest-900">The articles below are placeholders showing the layout. Replace <code className="font-mono text-xs">src/lib/insights.ts</code> with a CMS or MDX source.</p>
        {cats.map((c) => {
          const items = INSIGHTS.filter((a) => a.category === c);
          return items.length ? (
            <div key={c} className="mb-16 last:mb-0">
              <h2 className="eyebrow mb-6">{c === "News" ? "Industry news" : c === "Research" ? "Research" : c === "Market Report" ? "Market reports" : "Announcements"}</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((a, i) => <Reveal key={a.slug} delay={i * 80}><InsightCard a={a} /></Reveal>)}</div>
            </div>
          ) : null;
        })}
      </Section>
    </>
  );
}
