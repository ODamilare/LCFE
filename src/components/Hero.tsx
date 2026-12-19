import { MEDIA } from "@/lib/media";
import { DATA_MODE, getSeries, getSnapshot } from "@/lib/sample-data";
import { Backdrop } from "./Backdrop";
import { Button } from "./Button";
import { Container } from "./Container";
import { PriceChart } from "./PriceChart";
import { SampleBadge } from "./SampleBadge";

export function Hero() {
  const q = getSnapshot().find((x) => x.symbol === "GOLD")!;
  return (
    <section className="grain relative overflow-hidden bg-forest-950 pb-24 pt-44 text-white sm:pt-52 lg:pb-32">
      <Backdrop image={MEDIA.hero} alt="Commodities" />
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="eyebrow mb-6">Lagos Commodities &amp; Futures Exchange</p>
            <h1 className="display text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-[4.6rem]">
              The marketplace for <em className="font-normal italic text-gold-300">Nigeria&rsquo;s</em> commodities.
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
              One institutional home for LCFE&rsquo;s markets, platforms, market information and resources.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/platforms">Explore platforms</Button>
              <Button href="/market-data" variant="outline">View market data</Button>
            </div>
          </div>
          <div className="border border-white/10 bg-forest-950/70 p-5 shadow-[0_40px_100px_-30px_rgba(0,0,0,.8)] backdrop-blur-sm sm:p-6">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">{q.sector} · {q.symbol}</p>
                <p className="display mt-1 text-2xl">{q.name}</p>
              </div>
              <div className="text-right">
                <p className="num text-2xl">{q.last.toFixed(2)}</p>
                <p className={`num text-xs ${q.chg >= 0 ? "text-emerald-400" : "text-rose-400"}`}>{q.chg >= 0 ? "+" : ""}{q.chgPct.toFixed(2)}%</p>
              </div>
            </div>
            <PriceChart compact data={getSeries("GOLD", "3M")} label="Gold, 3 months" />
            {DATA_MODE === "sample" && <div className="mt-4 flex items-center gap-3"><SampleBadge /><span className="text-xs text-white/45">Illustrative index points</span></div>}
          </div>
        </div>
      </Container>
    </section>
  );
}
