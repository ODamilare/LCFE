
import Link from "next/link";
import { SITE } from "@/lib/site";
import { DATA_MODE } from "@/lib/sample-data";
import { Container } from "./Container";
import { FooterLogo } from "./Logo";

const heading =
  "mb-4 text-[11px] font-bold uppercase tracking-[0.12em] text-white";

const footerLink =
  "text-[12px] leading-6 text-white/70 transition-colors hover:text-white";

const directories = [
  {
    title: "Markets",
    links: [
      { label: "Market Data Centre", href: "/market-data" },
      { label: "Products", href: "/products" },
      { label: "Eko Gold Coin", href: "/eko-gold-coin" },
      { label: "Debt instruments", href: "/debt-instruments" },
      { label: "Market reports", href: "/bulletin" },
      { label: "Warehouses", href: "/warehouses" },
    ],
  },
  {
    title: "Trading",
    links: [
      { label: "How to trade", href: "/how-trading-works" },
      { label: "Find a broker", href: "/find-a-broker" },
      {
        label: "Documents and procedures",
        href: "/how-trading-works#documents",
      },
      {
        label: "Warehouse receipts",
        href: "/how-trading-works#receipts",
      },
      { label: "Verify a warehouse receipt", href: "/#verify" },
      { label: "Trading FAQ", href: "/faq" },
    ],
  },
  {
    title: "Membership",
    links: [
      { label: "Membership categories", href: "/membership" },
      { label: "Apply for membership", href: "/apply" },
      {
        label: "Member services and resources",
        href: "/membership#services",
      },
      { label: "Member notices", href: "/membership#notices" },
      { label: "Member directory", href: "/find-a-broker" },
      { label: "Member portal", href: "/login" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "The Exchange", href: "/about" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Regulation and disclosures", href: "/regulation" },
      { label: "Careers", href: "/careers" },
      { label: "Media", href: "/media" },
      { label: "Digital platforms", href: "/platforms" },
      { label: "Weekly bulletin", href: "/bulletin" },
    ],
  },
];

const offices = [
  {
    name: "Lagos Head Office",
    address:
      "1st Floor, Niger House, UAC Building, 1–5 Odunlami Street, Marina, Lagos.",
    map: "https://maps.google.com/?q=Niger+House+Odunlami+Street+Marina+Lagos",
  },
  {
    name: "Abuja Office",
    address:
      "2nd Floor, Left Wing, Labour House, behind the Federal Ministry of Finance, Central Business District, Abuja.",
    map: "https://maps.google.com/?q=Labour+House+Central+Business+District+Abuja",
  },
];

export function Footer() {
  return (
    <footer className="relative bg-[#075B32] text-white">
      <Container>
        {/* Main footer information */}
        <div className="grid gap-8 border-b border-white/20 py-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr] lg:gap-8">
          {/* Brand and description */}
          <div className="lg:pr-5">
          <FooterLogo />

            <p className="mt-5 max-w-xs text-[12px] leading-6 text-white/75">
              A private commodities exchange licensed and regulated by the
              Securities and Exchange Commission, Nigeria, since 14 June 2019.
            </p>

            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/90">
              Lagos Commodities and Futures Exchange
            </p>
          </div>

          {/* Navigation directories */}
          {directories.map((directory) => (
            <div key={directory.title}>
              <h2 className={heading}>{directory.title}</h2>

              <ul className="space-y-1">
                {directory.links.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className={footerLink}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact and office information */}
        <div className="grid gap-8 border-b border-white/20 py-8 md:grid-cols-[0.8fr_1.2fr]">
          {/* Client support */}
          <div>
            <h2 className={heading}>Client support</h2>

            <p className="text-[12px] leading-6 text-white/70">
              Monday to Friday · 8:00 AM to 5:00 PM WAT
            </p>

            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold">
              <a href="tel:+2349150009000" className="hover:text-white/75">
                +234 915 000 9000
              </a>
              <a href="tel:+2349150008000" className="hover:text-white/75">
                +234 915 000 8000
              </a>
            </div>

            <div className="mt-3 flex flex-wrap gap-4 text-[12px]">
              <a
                href="mailto:info@lcfe.ng"
                className="text-white/75 underline underline-offset-4 hover:text-white"
              >
                info@lcfe.ng
              </a>

              <Link
                href="/contact"
                className="text-white/75 underline underline-offset-4 hover:text-white"
              >
                Support options
              </Link>
            </div>
          </div>

          {/* Offices */}
          <div>
            <h2 className={heading}>Our offices</h2>

            <div className="grid gap-6 sm:grid-cols-2">
              {offices.map((office) => (
                <div key={office.name}>
                  <h3 className="text-[12px] font-semibold text-white">
                    {office.name}
                  </h3>

                  <p className="mt-2 text-[11px] leading-5 text-white/70">
                    {office.address}
                  </p>

                  <p className="mt-2 text-[11px] text-white/65">
                    Monday to Friday · 8:00 AM to 5:00 PM
                  </p>

                  <a
                    href={office.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-[11px] font-semibold text-white underline underline-offset-4 hover:text-white/70"
                  >
                    Open in Maps ↗
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legal and copyright */}
        <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-white/70">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            {["privacy", "terms", "cookies"].map((item) => (
              <Link
                key={item}
                href={`/legal/${item}`}
                className="text-[11px] capitalize text-white/70 hover:text-white"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* Sample data disclaimer */}
        {DATA_MODE === "sample" && (
          <div className="border-t border-white/15 py-4">
            <p className="text-[10px] leading-5 text-white/55">
              Market figures on this website are illustrative sample data
              until live feeds are connected. They do not represent official
              LCFE prices, volumes or activity.
            </p>
          </div>
        )}
      </Container>
    </footer>
  );
}
