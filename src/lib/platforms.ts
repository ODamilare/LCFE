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

const slot = "Directory slot reserved. Add the platform description and URL in src/lib/platforms.ts.";

export const PLATFORMS: Platform[] = [
  { id: "trading", name: "Trading platform", category: "Trading", audience: "Members", summary: slot, href: null, confirmed: false },
  { id: "member-portal", name: "Member portal", category: "Membership", audience: "Members", summary: slot, href: null, confirmed: false },
  { id: "market-data", name: "Market data services", category: "Data", audience: "Participants and public", summary: slot, href: null, confirmed: false },
  { id: "post-trade", name: "Clearing & settlement", category: "Post-trade", audience: "Members", summary: slot, href: null, confirmed: false },
  { id: "delivery", name: "Warehousing & delivery", category: "Operations", audience: "Participants", summary: slot, href: null, confirmed: false },
  { id: "client", name: "Client services", category: "Support", audience: "Clients", summary: slot, href: null, confirmed: false },
];
