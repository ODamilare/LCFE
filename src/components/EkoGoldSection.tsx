
import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Backdrop } from "@/components/Backdrop";
import { ArrowRight } from "@/components/Icons";

export function EkoGoldSection() {
  return (
    <section
      className="eko-gold-section relative isolate overflow-hidden bg-white py-24 text-forest-950 sm:py-32"
      aria-labelledby="eko-gold-heading"
    >
      

      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -left-40 top-1/2 h-[450px] w-[450px] -translate-y-1/2 rounded-full bg-gold-400/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-gold-500/10 blur-[120px]" />

      <Container>
        <div className="relative grid items-center gap-16 lg:grid-cols-[1fr_0.9fr] lg:gap-12">

          {/* Text content */}
          <Reveal className="relative z-10">
            <div className="mb-7 inline-flex items-center gap-3 border border-gold-400/30 bg-gold-400/[0.06] px-4 py-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-500" />
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-gold-600">
                Discover EKO Gold
              </span>
            </div>

            <p className="eyebrow mb-5 text-gold-600">
              A new perspective on gold
            </p>

            <h2
              id="eko-gold-heading"
              className="display max-w-xl text-5xl leading-[1.05] tracking-tight text-forest-950 sm:text-6xl lg:text-7xl"
            >
              The value of
              <span className="eko-gold-gradient block italic">
                gold.
              </span>
              A new way forward.
            </h2>

            <p className="mt-7 max-w-lg text-base leading-8 text-ink/70 sm:text-lg">
              Discover EKO Gold and explore its place within the Lagos
              Commodities & Futures Exchange. Learn more about the offering,
              its features and how to get involved.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                href="/contact?type=eko-gold"
                className="group inline-flex items-center gap-4 bg-gold-400 px-7 py-4 text-sm font-semibold text-forest-950 transition-all duration-300 hover:bg-gold-300 hover:shadow-[0_0_35px_rgba(212,175,55,0.2)]"
              >
                Enquire about EKO Gold
                <ArrowRight
                  width={17}
                  height={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <span className="text-xs tracking-wide text-ink/50">
                Through LCFE
              </span>
            </div>

            <div className="mt-12 flex items-center gap-4 border-t border-forest-900/10 pt-6">
              <div className="h-8 w-[2px] bg-gold-500" />
              <p className="max-w-sm text-xs leading-6 text-ink/60">
                Explore the offering and contact LCFE for official information
                and participation details.
              </p>
            </div>
          </Reveal>

          {/* Animated gold visual */}
          <div className="eko-gold-visual relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center">

            {/* Outer orbital rings */}
            <div className="eko-orbit eko-orbit-one absolute h-[94%] w-[94%] rounded-full border border-gold-400/15" />
            <div className="eko-orbit eko-orbit-two absolute h-[76%] w-[76%] rounded-full border border-dashed border-gold-400/20" />
            <div className="absolute h-[58%] w-[58%] rounded-full border border-gold-400/10" />

            {/* Orbiting points */}
            <span className="eko-orbit-dot absolute left-[13%] top-[26%] h-2 w-2 rounded-full bg-gold-300 shadow-[0_0_15px_rgba(212,175,55,0.9)]" />
            <span className="eko-orbit-dot eko-orbit-delay absolute bottom-[20%] right-[15%] h-2.5 w-2.5 rounded-full bg-gold-400 shadow-[0_0_18px_rgba(212,175,55,0.9)]" />

            {/* Decorative light */}
            <div className="absolute h-[65%] w-[65%] rounded-full bg-gold-400/10 blur-[65px]" />

            {/* Gold coin */}
            <div className="eko-coin relative z-10 flex aspect-square w-[52%] items-center justify-center rounded-full border border-[#f5d98b] bg-[radial-gradient(circle_at_35%_25%,#fff0b3_0%,#d9ad48_24%,#a87522_55%,#4c3210_100%)] shadow-[0_25px_80px_rgba(0,0,0,0.5),0_0_65px_rgba(212,175,55,0.2)]">

              <div className="absolute inset-[5%] rounded-full border border-[#fff0b3]/70" />
              <div className="absolute inset-[9%] rounded-full border border-[#754b16]/50" />
              <div className="absolute inset-[13%] rounded-full border border-[#fff0b3]/40" />

              <div className="relative flex flex-col items-center text-center text-[#51350f]">
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.35em] sm:text-xs">
                  LCFE
                </span>

                <span className="display my-1 text-6xl font-semibold leading-none sm:text-8xl">
                  E
                </span>

                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.3em] sm:text-xs">
                  EKO GOLD
                </span>
              </div>

              {/* Coin shine */}
              <div className="eko-coin-shine pointer-events-none absolute inset-0 overflow-hidden rounded-full" />
            </div>

            {/* Floating labels */}
            <div className="eko-float absolute left-0 top-[22%] border border-forest-900/10 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold-600">
                Explore
              </p>
              <p className="mt-1 text-sm font-medium text-forest-950">
                EKO Gold
              </p>
            </div>

            <div className="eko-float eko-float-delayed absolute bottom-[19%] right-0 border border-forest-900/10 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md">
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold-600">
                Exchange
              </p>
              <p className="mt-1 text-sm font-medium text-forest-950">
                LCFE
              </p>
            </div>

            {/* Bottom decorative marker */}
            <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap">
              <span className="h-px w-8 bg-gold-400/40" />
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink/40">
                Lagos Commodities & Futures Exchange
              </span>
              <span className="h-px w-8 bg-gold-400/40" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
