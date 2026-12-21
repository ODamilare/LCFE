
import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";

export function EkoGoldSection() {
  return (
    <section
      className="eko-gold-section relative isolate overflow-hidden bg-white py-7 text-forest-950 sm:py-9 lg:py-11"
      aria-labelledby="eko-gold-heading"
    >
      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -left-40 top-1/2 h-[350px] w-[350px] -translate-y-1/2 rounded-full bg-gold-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 top-0 h-[300px] w-[300px] rounded-full bg-gold-500/10 blur-[100px]" />

      <Container>
        <div className="relative grid items-center gap-4 lg:grid-cols-[1.05fr_0.85fr] lg:gap-8">

          {/* Text content */}
          <Reveal className="relative z-10">
            <div className="mb-3 inline-flex items-center gap-3 border border-gold-400/30 bg-gold-400/[0.06] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-gold-600">
                Discover EKO Gold
              </span>
            </div>

            <p className="eyebrow mb-2 text-gold-600">
              A new perspective on gold
            </p>

            <h2
              id="eko-gold-heading"
              className="display max-w-xl text-5xl leading-[0.95] tracking-tight text-forest-950 sm:text-6xl lg:text-7xl"
            >
              The value of
              <span className="eko-gold-gradient block italic">gold.</span>
              A new way forward.
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-6 text-ink/70 sm:text-base">
              Discover EKO Gold and explore its place within the Lagos
              Commodities & Futures Exchange. Learn about the offering,
              its features and how to get involved.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link
                href="/contact?type=eko-gold"
                className="group inline-flex items-center gap-3 bg-gold-400 px-6 py-3.5 text-xs font-semibold text-forest-950 transition-all duration-300 hover:bg-gold-300"
              >
                Enquire about EKO Gold
                <ArrowRight
                  width={16}
                  height={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <span className="text-xs text-ink/50">
                Through LCFE
              </span>
            </div>
          </Reveal>

          {/* Gold visual */}
          <div className="eko-gold-visual relative mx-auto flex aspect-square w-full max-w-[390px] items-center justify-center lg:max-w-[420px]">

            {/* Orbital rings */}
            <div className="eko-orbit eko-orbit-one absolute h-[94%] w-[94%] rounded-full border border-gold-400/15" />
            <div className="eko-orbit eko-orbit-two absolute h-[76%] w-[76%] rounded-full border border-dashed border-gold-400/20" />
            <div className="absolute h-[58%] w-[58%] rounded-full border border-gold-400/10" />

            {/* Orbiting points */}
            <span className="eko-orbit-dot absolute left-[13%] top-[26%] h-2 w-2 rounded-full bg-gold-300 shadow-[0_0_15px_rgba(212,175,55,0.9)]" />
            <span className="eko-orbit-dot eko-orbit-delay absolute bottom-[20%] right-[15%] h-2.5 w-2.5 rounded-full bg-gold-400 shadow-[0_0_18px_rgba(212,175,55,0.9)]" />

            {/* Light */}
            <div className="absolute h-[65%] w-[65%] rounded-full bg-gold-400/10 blur-[55px]" />

            {/* Coin */}
            <div className="eko-coin relative z-10 flex aspect-square w-[54%] items-center justify-center rounded-full border border-[#f5d98b] bg-[radial-gradient(circle_at_35%_25%,#fff0b3_0%,#d9ad48_24%,#a87522_55%,#4c3210_100%)] shadow-[0_20px_55px_rgba(0,0,0,0.35),0_0_55px_rgba(212,175,55,0.2)]">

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

              <div className="eko-coin-shine pointer-events-none absolute inset-0 overflow-hidden rounded-full" />
            </div>

            {/* Floating labels */}
            <div className="eko-float absolute left-0 top-[22%] border border-forest-900/10 bg-white/90 px-3 py-2 shadow-lg backdrop-blur-md">
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-gold-600">
                Explore
              </p>
              <p className="mt-0.5 text-xs font-medium text-forest-950">
                EKO Gold
              </p>
            </div>

            <div className="eko-float eko-float-delayed absolute bottom-[19%] right-0 border border-forest-900/10 bg-white/90 px-3 py-2 shadow-lg backdrop-blur-md">
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-gold-600">
                Exchange
              </p>
              <p className="mt-0.5 text-xs font-medium text-forest-950">
                LCFE
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
