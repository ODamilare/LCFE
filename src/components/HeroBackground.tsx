
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type HeroBackgroundProps = {
  images: string[];
  interval?: number;
};

export function HeroBackground({
  images,
  interval = 6000,
}: HeroBackgroundProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, interval);

    return () => window.clearInterval(timer);
  }, [images.length, interval]);

  if (images.length === 0) {
    return (
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#164C30] via-[#0D3B25] to-[#082D1D]" />
    );
  }

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-[#164C30]">
      {images.map((src, index) => (
        <div
          key={`${src}-${index}`}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
            activeIndex === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={src}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      {/* Balanced overall green tint */}
<div className="absolute inset-0 bg-[#082D1D]/25" />

{/* Stronger contrast behind the headline */}
<div className="absolute inset-0 bg-gradient-to-r from-[#082D1D]/60 via-[#082D1D]/35 to-[#082D1D]/10" />

{/* Gentle bottom shading */}
<div className="absolute inset-0 bg-gradient-to-t from-[#082D1D]/50 via-transparent to-[#082D1D]/10" />
      {/* Subtle visual texture */}
      <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:72px_72px]" />

      {/* Slide indicators */}
      {images.length > 1 && (
        <div className="absolute bottom-7 right-6 z-20 flex items-center gap-2 sm:right-12">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show hero slide ${index + 1}`}
              aria-pressed={activeIndex === index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-9 bg-white"
                  : "w-3 bg-white/40 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
