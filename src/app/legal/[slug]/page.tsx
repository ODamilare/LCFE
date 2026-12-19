import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";

const PAGES: Record<string, string> = { privacy: "Privacy Policy", terms: "Terms of Use", cookies: "Cookie Policy" };
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(PAGES).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = PAGES[(await params).slug];
  return t ? { title: t, robots: { index: false } } : {};
}

export default async function LegalPage({ params }: Props) {
  const title = PAGES[(await params).slug];
  if (!title) notFound();
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} crumbs={[{ label: title }]} />
      <Section tone="paper"><p className="max-w-2xl text-lg text-ink/70">Placeholder. The approved {title.toLowerCase()} text must be supplied by LCFE&rsquo;s legal team before launch.</p></Section>
    </>
  );
}
