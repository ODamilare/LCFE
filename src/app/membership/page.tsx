import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section, SectionHeading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { MEDIA } from "@/lib/media";

export const metadata: Metadata = { title: "Membership", description: "Participation in LCFE's markets: who can join, how onboarding works and how to enquire." };

const STEPS = [
  ["Enquire", "Tell us about your organisation and the markets you are interested in."],
  ["Eligibility review", "LCFE reviews your enquiry against its participation requirements."],
  ["Documentation", "Submit the documents LCFE requires for your participant category."],
  ["Onboarding", "Receive guidance and access to the relevant LCFE platforms."],
];
const FAQ = [
  ["Who can become a participant?", "Participant categories and eligibility criteria will be published here once confirmed by LCFE."],
  ["What does onboarding involve?", "The steps above are indicative. The definitive process will follow LCFE's membership rules."],
  ["What does membership cost?", "Fees are not stated on this site until LCFE supplies them."],
];

export default function MembershipPage() {
  return (
    <>
      <PageHeader eyebrow="Membership" title="Participate in LCFE's markets." intro="Participant information, onboarding guidance and how to make an enquiry." image={MEDIA.membership} crumbs={[{ label: "Membership" }]}>
        <Button href="/contact?type=membership">Make a membership enquiry</Button>
      </PageHeader>
      <Section tone="paper">
        <SectionHeading eyebrow="Onboarding" title="An indicative journey." intro="Indicative only. To be confirmed against LCFE's membership rules before launch." />
        <ol className="grid gap-5 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <Reveal key={t} delay={i * 80}>
              <li className="h-full border border-forest-900/10 bg-white p-7">
                <span className="num display text-5xl text-gold-500">0{i + 1}</span>
                <h3 className="display mt-6 text-2xl text-forest-900">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>
      <Section tone="white">
        <SectionHeading eyebrow="FAQ" title="Common questions." />
        <div className="max-w-3xl divide-y divide-forest-900/10 border-y border-forest-900/10">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg text-forest-900 [&::-webkit-details-marker]:hidden">{q}<span className="text-2xl text-gold-500 transition-transform group-open:rotate-45" aria-hidden>+</span></summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/65">{a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
