export type InsightCategory = "News" | "Research" | "Market Report" | "Announcement";
export interface Insight {
  slug: string; category: InsightCategory; title: string; excerpt: string; placeholder: boolean;
}

/** Placeholder entries. Replace with a CMS or MDX source when content exists. */
export const INSIGHTS: Insight[] = [
  { slug: "sample-announcement", category: "Announcement", title: "Announcement headline goes here", excerpt: "Placeholder. Official LCFE announcements will be published in this stream.", placeholder: true },
  { slug: "sample-market-report", category: "Market Report", title: "Market report title goes here", excerpt: "Placeholder. Periodic market reports will be listed and downloadable from here.", placeholder: true },
  { slug: "sample-research", category: "Research", title: "Research paper title goes here", excerpt: "Placeholder. Commodity research and analysis will be published in this section.", placeholder: true },
  { slug: "sample-news", category: "News", title: "Industry news headline goes here", excerpt: "Placeholder. Industry news relevant to LCFE's markets will appear here.", placeholder: true },
  { slug: "sample-announcement-2", category: "Announcement", title: "Second announcement headline", excerpt: "Placeholder text used to demonstrate the layout of a published announcement.", placeholder: true },
  { slug: "sample-research-2", category: "Research", title: "Second research title", excerpt: "Placeholder text used to demonstrate the layout of a published research article.", placeholder: true },
];
