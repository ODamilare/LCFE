import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { ContactForm } from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: "Contact the Lagos Commodities & Futures Exchange for general and institutional enquiries." };

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const c = SITE.contact;
  return (
    <>
      <PageHeader eyebrow="Contact" title="Institutional and general enquiries." intro="Send us a message and the right team will respond." crumbs={[{ label: "Contact" }]} />
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <ContactForm defaultType={type} />
          <aside className="space-y-8 text-sm">
            {[["Email", c.email], ["Phone", c.phone], ["Address", c.address]].map(([k, v]) => (
              <div key={k as string}>
                <h2 className="eyebrow mb-2">{k}</h2>
                <p className={v ? "text-ink/80" : "font-mono text-[11px] uppercase tracking-[0.14em] text-ink/40"}>{v ?? "To be supplied by LCFE"}</p>
              </div>
            ))}
          </aside>
        </div>
      </Section>
    </>
  );
}
