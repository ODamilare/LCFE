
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
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#07351F] via-[#062A19] to-[#03180F]" />
    );
  }

  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-[#062A19]">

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

      {/* Deep green contrast layer */}
      <div className="absolute inset-0 bg-[#031C11]/65" />

      {/* Stronger left-side contrast for the headline */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#031C11]/95 via-[#062A19]/75 to-[#062A19]/35" />

      {/* Bottom depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#031C11]/90 via-transparent to-[#031C11]/20" />

      {/* Subtle visual texture */}
      <div className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:72px_72px]" />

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
