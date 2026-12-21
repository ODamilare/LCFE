
"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Container } from "./Container";

type HeroProps = {
  video?: string;
  poster?: string;
};

export function Hero({
  video = "/videos/lcfe-hero.mp4",
  poster = "/images/lcfe-hero-poster.jpg",
}: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  async function toggleVideo() {
    const element = videoRef.current;
    if (!element) return;

    if (element.paused) {
      try {
        await element.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      element.pause();
      setIsPlaying(false);
    }
  }

  return (
    <section className="relative isolate mt-[124px] overflow-hidden bg-[#092D1E] text-white md:mt-[156px]">

      {/* BACKGROUND VIDEO */}
      <div className="absolute inset-0 -z-10">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="h-full w-full object-cover"
          aria-hidden="true"
        >
          <source src="/videos/lcfe-hero.webm" type="video/webm" />
          <source src={video} type="video/mp4" />
        </video>

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-[#092D1E]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#092D1E]/90 via-[#092D1E]/65 to-[#092D1E]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#092D1E]/65 via-transparent to-[#092D1E]/15" />

        {/* Subtle warm lighting */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(211,180,111,0.12),transparent_55%)]" />

        {/* Fine grid */}
        <div className="absolute inset-0 opacity-[0.055] [background-image:linear-gradient(rgba(255,255,255,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.2)_1px,transparent_1px)] [background-size:100px_100px]" />
      </div>

      <Container>
        <div className="relative flex min-h-[420px] flex-col justify-center py-12 sm:min-h-[450px] sm:py-14 lg:min-h-[480px] lg:py-16">

          {/* TOP LABEL */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#E4CA91]" />
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#E4CA91] sm:text-[11px]">
              Lagos Commodities & Futures Exchange
            </p>
          </div>

          {/* HEADLINE */}
          <div className="max-w-[850px]">
            <h1 className="text-[42px] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-[72px]">
              Bringing Nigeria's
              <span className="block text-[#E4CA91]">
                commodities to
              </span>
              organised markets.
            </h1>

            <p className="mt-5 max-w-[590px] text-sm leading-7 text-white/85 sm:text-base">
              Connecting commodity producers, buyers and market participants
              through transparent trading, structured market access and
              exchange infrastructure.
            </p>
          </div>

          {/* ACTIONS */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/market-data"
              className="group inline-flex h-12 items-center gap-5 bg-[#176B45] px-6 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#218657]"
            >
              Explore market data
              <span className="text-base transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="/how-trading-works"
              className="inline-flex h-12 items-center gap-3 border border-white/45 bg-white/[0.06] px-6 text-xs font-bold uppercase tracking-[0.1em] text-white backdrop-blur-sm transition hover:border-[#E4CA91] hover:bg-white/10"
            >
              How trading works
              <span className="text-[#E4CA91]">↗</span>
            </Link>
          </div>

          {/* VIDEO CONTROL */}
          <button
            type="button"
            onClick={toggleVideo}
            aria-label={isPlaying ? "Pause background video" : "Play background video"}
            aria-pressed={!isPlaying}
            className="absolute right-0 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-black/20 text-white backdrop-blur-md transition hover:border-[#E4CA91] hover:bg-black/40 sm:top-7"
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 h-3.5 w-3.5" aria-hidden="true">
                <path d="M7 4.8a1 1 0 0 1 1.5-.86l11 7.2a1 1 0 0 1 0 1.72l-11 7.2A1 1 0 0 1 7 19.2V4.8Z" />
              </svg>
            )}
          </button>

          {/* BOTTOM IDENTIFIER */}
          <div className="absolute bottom-0 left-0 flex w-full items-center justify-between border-t border-white/20 py-4">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/60">
              Nigeria's commodities marketplace
            </p>

            <p className="font-mono text-[9px] tracking-[0.15em] text-[#E4CA91]/80">
              LCFE
            </p>
          </div>
        </div>
      </Container>

      {/* BOTTOM ACCENT */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#C5A45D] via-[#C5A45D]/40 to-transparent" />
    </section>
  );
}
