import Link from "next/link";
import type { Platform } from "@/lib/platforms";
import type { MarketPage } from "@/lib/markets";
import type { Insight } from "@/lib/insights";
import { SECTOR_ICON, ArrowRight, ArrowUpRight, Layers } from "./Icons";
import { SampleBadge } from "./SampleBadge";

export function PlatformCard({ p }: { p: Platform }) {
  const live = p.confirmed && p.href;
  const inner = (
    <>
      <div className="mb-8 flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center border border-gold-400/40 text-gold-500"><Layers /></span>
        {live ? <ArrowUpRight className="text-forest-900/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-500" /> : <SampleBadge label="Placeholder" className="!text-gold-600 !border-gold-500/40" />}
      </div>
      <p className="eyebrow mb-2">{p.category}</p>
      <h3 className="display text-2xl text-forest-900">{p.name}</h3>
      <p className="mt-3 text-sm leading-relaxed text-ink/65">{p.summary}</p>
      <p className="mt-6 border-t border-forest-900/10 pt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/50">
        {live ? `For ${p.audience}` : "Link pending confirmation"}
      </p>
    </>
  );
  const cls = "group block h-full border border-forest-900/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-[0_24px_60px_-30px_rgba(10,34,23,.45)]";
  return live ? <a href={p.href!} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a> : <div className={cls}>{inner}</div>;
}

export function MarketCard({ m, index }: { m: MarketPage; index: number }) {
  const Icon = SECTOR_ICON[m.sector];
  return (
    <Link href={`/markets/${m.slug}`} className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden border border-white/10 bg-forest-900 p-7 text-white transition-colors duration-500 hover:border-gold-400/60">
      <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-gold-400/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-40" aria-hidden />
      <div className="flex items-start justify-between">
        <Icon width={30} height={30} className="text-gold-400" />
        <span className="font-mono text-xs text-white/40">0{index + 1}</span>
      </div>
      <div>
        <h3 className="display text-3xl">{m.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/65">{m.tagline}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm text-gold-300">Explore market <ArrowRight width={16} height={16} className="transition-transform duration-300 group-hover:translate-x-1.5" /></span>
      </div>
    </Link>
  );
}

export function InsightCard({ a }: { a: Insight }) {
  return (
    <Link href={`/insights/${a.slug}`} className="group flex h-full flex-col border border-forest-900/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(10,34,23,.45)]">
      <div className="relative aspect-[16/9] overflow-hidden bg-forest-900">
        <svg className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-110" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <g fill="none" stroke="#d4b66a" strokeOpacity=".22">{[0, 1, 2, 3, 4, 5].map((k) => <ellipse key={k} cx="230" cy="70" rx={30 + k * 34} ry={16 + k * 18} transform="rotate(-14 230 70)" />)}</g>
        </svg>
        <span className="absolute left-4 top-4 bg-gold-400 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-forest-950">{a.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="display text-xl leading-snug text-forest-900">{a.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65">{a.excerpt}</p>
        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-gold-600">{a.placeholder ? "Placeholder article" : "Read more"}</p>
      </div>
    </Link>
  );
}

export function StatCard({ value, label, sample = true }: { value: string; label: string; sample?: boolean }) {
  return (
    <div className="border-l border-white/15 pl-6">
      <div className="num display text-5xl text-white sm:text-6xl">{value}</div>
      <div className="mt-3 text-sm text-white/65">{label}</div>
      {sample && <div className="mt-3"><SampleBadge /></div>}
    </div>
  );
}
