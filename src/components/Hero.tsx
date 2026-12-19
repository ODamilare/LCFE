
import { MEDIA } from "@/lib/media";
import { Button } from "./Button";
import { Container } from "./Container";
import { MarketHighlights } from "./MarketHighlights";
import { HeroBackground } from "./HeroBackground";

type HeroProps = {
  image?: string | null;
  images?: string[];
  imageAlt?: string;
};

export function Hero({
  image,
  images,
}: HeroProps) {
  const backgroundImages = images?.length
    ? images
    : image
      ? [image]
      : MEDIA.hero
        ? [MEDIA.hero]
        : [];

  return (
    <section className="relative isolate overflow-hidden bg-[#062A19] text-white">

      {/* Rotating photographic background */}
      <HeroBackground
        images={backgroundImages}
        interval={6000}
      />

      <Container>
        <div className="relative z-10">

          {/* Main hero content */}
          <div className="grid min-h-[650px] items-center gap-12 py-24 sm:py-28 lg:min-h-[690px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-24">

            {/* Left: Exchange introduction */}
            <div className="max-w-2xl">

              <div className="mb-8 inline-flex items-center gap-3 border border-white/20 bg-white/[0.06] px-4 py-2.5 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#73D69A]" />
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/80">
                  Lagos Commodities &amp; Futures Exchange
                </span>
              </div>

              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#A8D7B6]">
                Organised markets. Transparent price discovery.
              </p>

              <h1 className="max-w-[760px] text-[2.85rem] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.7rem]">
                Advancing the future of{" "}
                <span className="text-[#A9DAB7]">
                  commodity
                </span>{" "}
                markets.
              </h1>

              <p className="mt-7 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                A structured marketplace connecting commodity
                producers, traders, investors and institutions
                through organised trading, market infrastructure
                and digital exchange services.
              </p>

              {/* Primary actions */}
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/market-data">
                  Explore market data
                </Button>

                <Button href="/about" variant="outline">
                  Discover the exchange
                </Button>
              </div>

              {/* Institutional credentials */}
              <div className="mt-12 grid max-w-xl grid-cols-3 border-t border-white/20 pt-6">

                <div className="pr-3">
                  <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/45">
                    Market focus
                  </p>
                  <p className="mt-2 text-xs font-semibold text-white sm:text-sm">
                    Commodities
                  </p>
                </div>

                <div className="border-l border-white/20 px-4">
                  <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/45">
                    Infrastructure
                  </p>
                  <p className="mt-2 text-xs font-semibold text-white sm:text-sm">
                    Exchange-led
                  </p>
                </div>

                <div className="border-l border-white/20 pl-4">
                  <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/45">
                    Access
                  </p>
                  <p className="mt-2 text-xs font-semibold text-white sm:text-sm">
                    Digital services
                  </p>
                </div>

              </div>
            </div>

            {/* Right: Market intelligence */}
            <div className="relative mx-auto w-full max-w-[510px] lg:ml-auto lg:mr-0">

              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/60">
                    Exchange intelligence
                  </p>
                  <p className="mt-1 text-xs text-white/85">
                    Commodity market overview
                  </p>
                </div>

                <span className="border border-white/20 bg-black/20 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-white/70">
                  Market watch
                </span>
              </div>

              <div className="border border-white/20 bg-[#062A19]/90 p-2 shadow-[0_30px_90px_-30px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-3">
                <MarketHighlights />
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 text-[9px] text-white/50">
                <span>Selected commodity instruments</span>
                <a
                  href="/market-data"
                  className="font-semibold uppercase tracking-wider text-[#B5DCC0] transition hover:text-white"
                >
                  Open market terminal →
                </a>
              </div>

            </div>
          </div>

          {/* Bottom information bar */}
          <div className="grid border-t border-white/20 sm:grid-cols-3">

            <div className="flex items-center gap-4 py-5 sm:pr-6">
              <span className="text-xl text-[#A9DAB7]">01</span>
              <div>
                <p className="text-xs font-semibold text-white">
                  Organised commodity markets
                </p>
                <p className="mt-1 text-[10px] text-white/50">
                  Structured exchange participation
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-t border-white/15 py-5 sm:border-l sm:border-t-0 sm:px-6">
              <span className="text-xl text-[#A9DAB7]">02</span>
              <div>
                <p className="text-xs font-semibold text-white">
                  Market transparency
                </p>
                <p className="mt-1 text-[10px] text-white/50">
                  Information and price visibility
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-t border-white/15 py-5 sm:border-l sm:border-t-0 sm:pl-6">
              <span className="text-xl text-[#A9DAB7]">03</span>
              <div>
                <p className="text-xs font-semibold text-white">
                  Digital exchange services
                </p>
                <p className="mt-1 text-[10px] text-white/50">
                  Connected market applications
                </p>
              </div>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}
