import Link from "next/link";
import { MARKET_LINKS, NAV, SITE } from "@/lib/site";
import { DATA_MODE } from "@/lib/sample-data";
import { Container } from "./Container";
import { Logo } from "./Logo";

const col = "mb-5 font-mono text-[11px] uppercase tracking-[0.2em] text-gold-400";
const link = "text-sm text-white/65 transition-colors hover:text-gold-300";

export function Footer() {
  const c = SITE.contact;
  return (
    <footer className="grain relative bg-forest-950 pt-20 text-white">
      <Container>
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">{SITE.description}</p>
            {(c.email || c.phone || c.address) && (
              <address className="mt-6 space-y-1 text-sm not-italic text-white/70">
                {c.address && <div>{c.address}</div>}{c.phone && <div>{c.phone}</div>}
                {c.email && <div><a className="hover:text-gold-300" href={`mailto:${c.email}`}>{c.email}</a></div>}
              </address>
            )}
          </div>
          <div><h2 className={col}>Markets</h2><ul className="space-y-3">{MARKET_LINKS.map((l) => <li key={l.href}><Link className={link} href={l.href}>{l.label}</Link></li>)}</ul></div>
          <div><h2 className={col}>Explore</h2><ul className="space-y-3">{NAV.filter((n) => n.label !== "Markets").map((n) => <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>)}<li><Link className={link} href="/contact">Contact</Link></li></ul></div>
          <div><h2 className={col}>Legal</h2><ul className="space-y-3">{["privacy", "terms", "cookies"].map((s) => <li key={s}><Link className={link} href={`/legal/${s}`}>{s[0].toUpperCase() + s.slice(1)}</Link></li>)}</ul></div>
        </div>
        <div className="flex flex-col gap-3 py-8 text-xs leading-relaxed text-white/45 sm:flex-row sm:items-start sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          {DATA_MODE === "sample" && <p className="max-w-xl sm:text-right">Market figures on this site are illustrative sample data until live feeds are connected. They do not represent LCFE prices, volumes or activity.</p>}
        </div>
      </Container>
    </footer>
  );
}
