import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { SampleBadge } from "@/components/SampleBadge";
import { Shield } from "@/components/Icons";

export const metadata: Metadata = { title: "About", description: "Corporate profile, leadership, governance, regulation and partnerships at the Lagos Commodities & Futures Exchange." };

const pending = "font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40";
const ph = <SampleBadge label="Placeholder" className="!text-gold-600 !border-gold-500/40" />;

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About LCFE" title="An exchange built on trust and transparency." intro="Corporate profile, leadership, governance, regulation and partnerships." crumbs={[{ label: "About" }]} />

      <Section id="profile" tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow="Corporate profile" title="Who we are." />
          <Reveal className="space-y-5 text-lg leading-relaxed text-ink/75">
            <p>Lagos Commodities &amp; Futures Exchange (LCFE) operates commodity markets across agriculture, solid minerals, oil &amp; gas and currency.</p>
            <p className="border-l-2 border-gold-500 pl-5 text-base text-ink/60">{ph} <span className="ml-2">Mission, history and mandate copy to be supplied by LCFE. Nothing further is stated here until it is confirmed.</span></p>
          </Reveal>
        </div>
      </Section>

      <Section id="leadership" tone="white">
        <SectionHeading eyebrow="Leadership" title="The people behind the exchange." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <Reveal key={n} delay={n * 60}>
              <div className="border border-forest-900/10 p-6">
                <div className="mb-5 flex aspect-[4/5] items-center justify-center bg-forest-50 text-forest-300"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4.500 4-6 8-6s7 1.500 8 6" /></svg></div>
                <p className="display text-xl text-forest-900">Name to be supplied</p>
                <p className={`mt-1 ${pending}`}>Title to be supplied</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="governance" tone="paper">
        <SectionHeading eyebrow="Governance & regulation" title="Oversight you can rely on." intro="This section will set out LCFE's regulatory standing and governance framework once confirmed by LCFE." />
        <div className="grid gap-5 md:grid-cols-3">
          {["Regulatory status", "Governance framework", "Rules & policies"].map((t, i) => (
            <Reveal key={t} delay={i * 80}>
              <div className="h-full border border-forest-900/10 bg-white p-7">
                <Shield className="mb-6 text-gold-500" width={28} height={28} />
                <h3 className="display text-2xl text-forest-900">{t}</h3>
                <p className={`mt-4 ${pending}`}>Content to be supplied by LCFE</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="partnerships" tone="white">
        <SectionHeading eyebrow="Partnerships" title="Working with the wider ecosystem." intro="No partnerships are listed until LCFE confirms them." />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((n) => <div key={n} className="flex h-28 items-center justify-center border border-dashed border-forest-900/20 text-center"><span className={pending}>Partner logo slot</span></div>)}
        </div>
        <div className="mt-12"><Button href="/contact" variant="dark">Institutional enquiries</Button></div>
      </Section>
    </>
  );
}
