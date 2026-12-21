
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact the Lagos Commodities & Futures Exchange for general and institutional enquiries.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;

  const contactDetails = [
    { label: "Email", value: SITE.email },
    { label: "Phone", value: SITE.phone },
    { label: "Location", value: SITE.location },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Institutional and general enquiries."
        intro="Send us a message and the right team will respond."
        crumbs={[{ label: "Contact" }]}
      />

      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <ContactForm defaultType={type} />

          <aside className="space-y-8 text-sm">
            {contactDetails.map(({ label, value }) => (
              <div key={label}>
                <h2 className="eyebrow mb-2">{label}</h2>
                <p className="text-ink/80">{value}</p>
              </div>
            ))}
          </aside>
        </div>
      </Section>
    </>
  );
}
