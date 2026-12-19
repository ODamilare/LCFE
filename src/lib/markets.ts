import type { Sector } from "./sample-data";

export interface MarketPage {
  slug: string; name: string; sector: Sector; tagline: string; overview: string;
}

/** Overview copy is deliberately generic. Replace with LCFE-approved text. */
export const MARKETS: MarketPage[] = [
  { slug: "agriculture", name: "Agriculture", sector: "Agriculture",
    tagline: "Price discovery for agricultural commodities.",
    overview: "This page presents LCFE's agricultural market: the commodities available, how they are traded and where to follow their prices. Instruments shown below are illustrative until LCFE confirms its product list." },
  { slug: "solid-minerals", name: "Solid Minerals", sector: "Solid Minerals",
    tagline: "A transparent venue for solid mineral commodities.",
    overview: "This page presents LCFE's solid minerals market. Instruments shown below are illustrative until LCFE confirms its product list and quality standards." },
  { slug: "oil-gas", name: "Oil & Gas", sector: "Oil & Gas",
    tagline: "Energy markets, brought into one view.",
    overview: "This page presents LCFE's oil and gas market. Instruments shown below are illustrative until LCFE confirms its product list." },
  { slug: "currency", name: "Currency", sector: "Currency",
    tagline: "Foreign exchange reference rates and activity.",
    overview: "This page presents LCFE's currency market. Pairs shown below are illustrative until LCFE confirms its offering." },
];

export const SPEC_FIELDS = [
  "Contract size and unit", "Quality grades and standards", "Delivery locations",
  "Trading hours and calendar", "Margin and settlement terms", "Participant eligibility",
];
