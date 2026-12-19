/**
 * Platform directory. LCFE operates its own platforms; this site only links
 * to them. Entries below are RESERVED SLOTS, not claims about what exists.
 * For each real platform: set `name`, `summary`, `href`, and `confirmed: true`.
 * Unconfirmed entries render a "Placeholder" badge and no outbound link.
 */
export interface Platform {
  id: string; name: string; category: string; audience: string;
  summary: string; href: string | null; confirmed: boolean;
}

const slot = "Directory slot reserved.Platfoem will be added upon commencement of project";

export const PLATFORMS: Platform[] = [
  {
    id: "fgn-import-export",
    name: "FGN Import & Export Portal",
    category: "Trade",
    audience: "Importers and exporters",
    summary:
      "A portal supporting import and export-related activities and access to trade information.",
    href: null,
    confirmed: false,
  },
  {
    id: "currency-converter",
    name: "Currency Converter",
    category: "Currency",
    audience: "Market participants and the public",
    summary:
      "A currency conversion tool for viewing equivalent values across different currencies.",
    href: null,
    confirmed: false,
  },
  {
    id: "market-plus",
    name: "Market+ Show",
    category: "Market Information",
    audience: "Market participants and the public",
    summary:
      "A platform for market-related shows, insights and commodity market information.",
    href: null,
    confirmed: false,
  },
];