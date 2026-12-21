
import Link from "next/link";
import { SITE } from "@/lib/site";
import { DATA_MODE } from "@/lib/sample-data";
import { Container } from "./Container";
import { FooterLogo } from "./Logo";

const columns = [
  {
    title: "Markets",
    links: [
      ["Market Data", "/market-data"],
      ["Products", "/products"],
      ["Eko Gold Coin", "/eko-gold-coin"],
      ["Market Reports", "/bulletin"],
      ["Warehouses", "/warehouses"],
    ],
  },
  {
    title: "Trading",
    links: [
      ["How to Trade", "/how-trading-works"],
      ["Dealing Member Firms", "/find-a-broker"],
      ["Warehouse Receipts", "/how-trading-works#receipts"],
      ["Trading FAQ", "/faq"],
    ],
  },
  {
    title: "Membership",
    links: [
      ["Membership", "/membership"],
      ["Apply to Join", "/apply"],
      ["Member Directory", "/find-a-broker"],
      ["Member Portal", "/login"],
    ],
  },
  {
    title: "About LCFE",
    links: [
      ["About the Exchange", "/about"],
      ["Regulation", "/regulation"],
      ["Careers", "/careers"],
      ["Media", "/media"],
      ["Contact", "/contact"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#037537] text-white">
      <Container>
        {/* MAIN FOOTER */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-8 border-b border-white/25 py-8 sm:grid-cols-3 lg:grid-cols-[1.3fr_repeat(4,1fr)] lg:gap-10 lg:py-9">

          {/* BRAND */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <FooterLogo />

            <p className="mt-3 max-w-[280px] text-[13px] leading-6 text-white/90">
              Connecting Nigeria's commodities markets through transparent,
              efficient and accessible exchange infrastructure.
            </p>

            <a
              href="mailto:info@lcfe.ng"
              className="mt-3 inline-block text-[13px] font-semibold text-[#FFE3A3] transition hover:text-white"
            >
              info@lcfe.ng
            </a>
          </div>

          {/* NAVIGATION */}
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFE3A3]">
                {column.title}
              </h3>

              <ul className="space-y-1.5">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-[13px] font-medium leading-6 text-white transition-colors hover:text-[#FFE3A3]"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CONTACT STRIP */}
        <div className="flex flex-col gap-3 border-b border-white/25 py-4 text-[13px] font-medium text-white/90 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href="tel:+2349150009000"
              className="transition hover:text-[#FFE3A3]"
            >
              +234 915 000 9000
            </a>

            <a
              href="tel:+2349150008000"
              className="transition hover:text-[#FFE3A3]"
            >
              +234 915 000 8000
            </a>

            <span>Lagos, Nigeria</span>
          </div>

          <span>Monday – Friday · 8:00 AM – 5:00 PM WAT</span>
        </div>

        {/* LEGAL */}
        <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium text-white/85">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            {["privacy", "terms", "cookies"].map((item) => (
              <Link
                key={item}
                href={`/legal/${item}`}
                className="text-xs font-medium capitalize text-white/85 transition hover:text-[#FFE3A3]"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        {/* SAMPLE DATA DISCLAIMER */}
        {DATA_MODE === "sample" && (
          <p className="border-t border-white/20 py-3 text-xs leading-5 text-white/85">
            Market figures are illustrative sample data and do not represent
            official LCFE prices or trading activity.
          </p>
        )}
      </Container>
    </footer>
  );
}
