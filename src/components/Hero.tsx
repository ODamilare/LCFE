
import { MEDIA } from "@/lib/media";
import { Backdrop } from "./Backdrop";
import { Button } from "./Button";
import { Container } from "./Container";
import { MarketHighlights } from "./MarketHighlights";

type HeroProps = {
  image?: string | null;
  imageAlt?: string;
};

export function Hero({
  image,
  imageAlt = "Commodities and agricultural markets",
}: HeroProps) {
  const heroImage = image ?? MEDIA.hero;

  // Keep the rest of your existing component here.



  return (
    <section className="grain relative overflow-hidden bg-forest-950 pb-24 pt-44 text-white sm:pt-52 lg:pb-32">
      <Backdrop image={image} alt={imageAlt} />

      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="eyebrow mb-6">
              Lagos Commodities &amp; Futures Exchange
            </p>

            <h1 className="display text-[2.9rem] leading-[1.02] sm:text-6xl lg:text-[4.6rem]">
              The marketplace for{" "}
              <em className="font-normal italic text-gold-300">
                Nigeria&rsquo;s
              </em>{" "}
              commodities.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/70">
              One institutional home for LCFE&rsquo;s markets, platforms,
              market information and resources.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="/platforms">Explore platforms</Button>
              <Button href="/market-data" variant="outline">
                View market data
              </Button>
            </div>
          </div>

      <div className="flex justify-center lg:justify-end">
  <MarketHighlights />
</div>
        </div>
      </Container>
    </section>
  );
}
