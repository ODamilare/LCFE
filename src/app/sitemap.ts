import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { MARKETS } from "@/lib/markets";
import { INSIGHTS } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/market-data", "/platforms", "/markets", "/about", "/insights", "/membership", "/contact",
    ...MARKETS.map((m) => `/markets/${m.slug}`), ...INSIGHTS.map((a) => `/insights/${a.slug}`)];
  return paths.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 }));
}
