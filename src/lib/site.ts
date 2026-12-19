/**
 * Central site configuration. Anything LCFE has not yet supplied is `null`
 * and is hidden (or shown as pending) rather than invented.
 */
export const SITE = {
  name: "Lagos Commodities & Futures Exchange",
  shortName: "LCFE",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "The central digital headquarters of the Lagos Commodities & Futures Exchange: markets, platforms, market data and institutional resources in one place.",
  contact: {
    email: null as string | null,
    phone: null as string | null,
    address: null as string | null,
  },
};

export const MARKET_LINKS = [
  { label: "Agriculture", href: "/markets/agriculture" },
  { label: "Solid Minerals", href: "/markets/solid-minerals" },
  { label: "Oil & Gas", href: "/markets/oil-gas" },
  { label: "Currency", href: "/markets/currency" },
];

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const NAV: NavItem[] = [
  { label: "Market Data", href: "/market-data" },
  { label: "Markets", href: "/markets", children: MARKET_LINKS },
  { label: "Platforms", href: "/platforms" },
  { label: "Insights", href: "/insights" },
  { label: "Membership", href: "/membership" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Corporate profile", href: "/about#profile" },
      { label: "Leadership", href: "/about#leadership" },
      { label: "Governance & regulation", href: "/about#governance" },
      { label: "Partnerships", href: "/about#partnerships" },
    ],
  },
];
