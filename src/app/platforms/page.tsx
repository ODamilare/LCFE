import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { PlatformCard } from "@/components/Cards";
import { Reveal } from "@/components/Reveal";
import { PLATFORMS } from "@/lib/platforms";

export const metadata: Metadata = { title: "Our Platforms", description: "A central directory of LCFE's digital platforms and services." };

export default function PlatformsPage() {
  const pending = PLATFORMS.some((p) => !p.confirmed);
  return (
    <>
      <PageHeader eyebrow="Our platforms" title="One directory. Every LCFE platform." intro="LCFE operates its own trading and digital platforms. This page is the front door to them." crumbs={[{ label: "Platforms" }]} />
      <Section tone="white">
        {pending && <p role="note" className="mb-10 border border-gold-500/40 bg-gold-400/10 px-5 py-4 text-sm text-forest-900">Directory entries marked <strong>Placeholder</strong> are reserved slots. Add each confirmed platform&rsquo;s name, description and URL in <code className="font-mono text-xs">src/lib/platforms.ts</code>.</p>}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PLATFORMS.map((p, i) => <Reveal key={p.id} delay={(i % 3) * 80}><PlatformCard p={p} /></Reveal>)}
        </div>
      </Section>
    </>
  );
}
