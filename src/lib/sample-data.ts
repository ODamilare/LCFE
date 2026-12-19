/**
 * SAMPLE DATA ONLY.
 * Everything in this file is generated, illustrative and NOT real LCFE market
 * data. Series are index points from a seeded random walk. To connect a real
 * feed, replace `getSnapshot`, `getSeries` and `getActivity` with calls to the
 * live source and set DATA_MODE to "live" (the UI hides the sample banners).
 */
export const DATA_MODE: "sample" | "live" = "sample";
export const SAMPLE_AS_OF = "2026-12-01";

export type Sector = "Agriculture" | "Solid Minerals" | "Oil & Gas" | "Currency";
export type Range = "1M" | "3M" | "6M" | "1Y";
export const RANGES: Record<Range, number> = { "1M": 22, "3M": 65, "6M": 126, "1Y": 252 };

export interface Instrument {
  symbol: string; name: string; sector: Sector;
  seed: number; base: number; drift: number; vol: number;
}
export interface Point { t: string; v: number }
export interface Quote {
  symbol: string; name: string; sector: Sector;
  last: number; chg: number; chgPct: number; spark: number[];
}

export const INSTRUMENTS: Instrument[] = [
  { symbol: "COCOA", name: "Cocoa", sector: "Agriculture", seed: 11, base: 112, drift: 0.0004, vol: 0.011 },
  { symbol: "SESAME", name: "Sesame", sector: "Agriculture", seed: 23, base: 96, drift: 0.0002, vol: 0.008 },
  { symbol: "SOYBEAN", name: "Soybeans", sector: "Agriculture", seed: 37, base: 104, drift: -0.0001, vol: 0.009 },
  { symbol: "MAIZE", name: "Maize", sector: "Agriculture", seed: 41, base: 88, drift: 0.0003, vol: 0.007 },
  { symbol: "GOLD", name: "Gold", sector: "Solid Minerals", seed: 53, base: 131, drift: 0.0005, vol: 0.006 },
  { symbol: "TIN", name: "Tin", sector: "Solid Minerals", seed: 61, base: 99, drift: 0.0001, vol: 0.01 },
  { symbol: "LITHIUM", name: "Lithium", sector: "Solid Minerals", seed: 73, base: 84, drift: -0.0004, vol: 0.014 },
  { symbol: "CRUDE", name: "Crude oil", sector: "Oil & Gas", seed: 89, base: 108, drift: -0.0002, vol: 0.012 },
  { symbol: "NATGAS", name: "Natural gas", sector: "Oil & Gas", seed: 97, base: 92, drift: 0.0001, vol: 0.016 },
  { symbol: "USDNGN", name: "USD / NGN", sector: "Currency", seed: 103, base: 120, drift: 0.0003, vol: 0.004 },
  { symbol: "EURNGN", name: "EUR / NGN", sector: "Currency", seed: 109, base: 115, drift: 0.0002, vol: 0.005 },
];

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function businessDays(n: number): string[] {
  const out: string[] = [];
  const d = new Date(`${SAMPLE_AS_OF}T00:00:00Z`);
  while (out.length < n) {
    const day = d.getUTCDay();
    if (day !== 0 && day !== 6) out.unshift(d.toISOString().slice(0, 10));
    d.setUTCDate(d.getUTCDate() - 1);
  }
  return out;
}

const cache = new Map<string, Point[]>();
function fullSeries(i: Instrument): Point[] {
  const hit = cache.get(i.symbol);
  if (hit) return hit;
  const r = rng(i.seed);
  const dates = businessDays(252);
  let v = i.base;
  const pts = dates.map((t) => {
    const shock = (r() + r() + r() - 1.5) / 1.5;
    v = v * (1 + i.drift + i.vol * shock);
    return { t, v: Math.round(v * 100) / 100 };
  });
  cache.set(i.symbol, pts);
  return pts;
}

export function getInstrument(symbol: string) {
  return INSTRUMENTS.find((i) => i.symbol === symbol);
}

export function getSeries(symbol: string, range: Range = "3M"): Point[] {
  const i = getInstrument(symbol);
  if (!i) return [];
  return fullSeries(i).slice(-RANGES[range]);
}

export function getSnapshot(): Quote[] {
  return INSTRUMENTS.map((i) => {
    const s = fullSeries(i);
    const last = s[s.length - 1].v;
    const prev = s[s.length - 2].v;
    return {
      symbol: i.symbol, name: i.name, sector: i.sector, last,
      chg: Math.round((last - prev) * 100) / 100,
      chgPct: Math.round(((last - prev) / prev) * 10000) / 100,
      spark: s.slice(-30).map((p) => p.v),
    };
  });
}

/** Illustrative share of session activity by sector (sums to 100). */
export function getActivity(): { sector: Sector; share: number }[] {
  const sectors: Sector[] = ["Agriculture", "Solid Minerals", "Oil & Gas", "Currency"];
  const r = rng(2026);
  const raw = sectors.map(() => 10 + r() * 40);
  const total = raw.reduce((a, b) => a + b, 0);
  return sectors.map((sector, k) => ({ sector, share: Math.round((raw[k] / total) * 100) }));
}

export function toCsv(symbol: string, range: Range): string {
  const rows = getSeries(symbol, range).map((p) => `${p.t},${p.v}`);
  return ["# SAMPLE DATA - illustrative index points, not LCFE market data", "date,index_points", ...rows].join("\n");
}
