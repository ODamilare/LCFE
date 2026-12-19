import Image from "next/image";

/** Cinematic backdrop: licensed photo if supplied (see lib/media.ts), otherwise generated topographic art. */
export function Backdrop({ image, alt = "", intensity = 1 }: { image?: string | null; alt?: string; intensity?: number }) {
  const rings = Array.from({ length: 16 }, (_, k) => k);
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden bg-forest-950" aria-hidden={!image}>
      {image ? (
        <>
          <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/80 to-forest-950/30" />
        </>
      ) : (
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="glowA" cx="78%" cy="38%" r="55%"><stop offset="0" stopColor="#2d7558" stopOpacity={0.55 * intensity} /><stop offset="1" stopColor="#06150e" stopOpacity="0" /></radialGradient>
            <radialGradient id="glowB" cx="12%" cy="95%" r="50%"><stop offset="0" stopColor="#c09a45" stopOpacity={0.16 * intensity} /><stop offset="1" stopColor="#06150e" stopOpacity="0" /></radialGradient>
          </defs>
          <rect width="1440" height="800" fill="url(#glowA)" />
          <rect width="1440" height="800" fill="url(#glowB)" />
          <g transform="rotate(-14 1100 330)" fill="none" stroke="#d4b66a">
            {rings.map((k) => (
              <ellipse key={k} cx="1100" cy="330" rx={90 + k * 46} ry={46 + k * 26} strokeWidth="0.8" strokeOpacity={Math.max(0.04, (0.3 - k * 0.017) * intensity)} />
            ))}
          </g>
          <g stroke="#ffffff" strokeOpacity="0.035">
            {Array.from({ length: 14 }, (_, k) => <line key={k} x1={k * 110} y1="0" x2={k * 110} y2="800" />)}
          </g>
        </svg>
      )}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-forest-950 to-transparent" />
    </div>
  );
}
