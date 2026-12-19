import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { INSIGHTS } from "@/lib/insights";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return INSIGHTS.map((a) => ({ slug: a.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = INSIGHTS.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.excerpt, robots: a.placeholder ? { index: false } : undefined } : {};
}

export default async function InsightPage({ params }: Props) {
  const { slug } = await params;
  const a = INSIGHTS.find((x) => x.slug === slug);
  if (!a) notFound();
  return (
    <>
      <PageHeader eyebrow={a.category} title={a.title} crumbs={[{ label: "Insights", href: "/insights" }, { label: a.category }]} />
      <Section tone="paper">
        <article className="mx-auto max-w-3xl text-lg leading-relaxed text-ink/75">
          <p>{a.excerpt}</p>
          {a.placeholder && <p className="mt-8 border-l-2 border-gold-500 pl-5 text-base text-ink/60">This is a placeholder article. Published content will appear here.</p>}
          <div className="mt-12"><Button href="/insights" variant="line" arrow={false}>← All insights</Button></div>
        </article>
      </Section>
    </>
  );
}
