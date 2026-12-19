# LCFE Website

Corporate website for the Lagos Commodities & Futures Exchange. Next.js 15 (App Router), TypeScript, Tailwind CSS 3.
This site is LCFE's digital headquarters. It links to LCFE's existing platforms and does not contain trading logic.

    npm install
    npm run dev        # http://localhost:3000
    npm run build

## Where to plug in real content (nothing below is invented)

| What | File |
|---|---|
| Logo | `src/components/Logo.tsx` (placeholder wordmark) |
| Photography | `src/lib/media.ts` (drop licensed images in `public/images`, set the path) |
| Live market data | `src/lib/sample-data.ts` (replace `getSnapshot/getSeries/getActivity`, set `DATA_MODE = "live"`) |
| Platform directory | `src/lib/platforms.ts` (set `confirmed: true` and `href` per platform) |
| Markets copy / specs | `src/lib/markets.ts` |
| Insights | `src/lib/insights.ts` (swap for CMS/MDX) |
| Contact details | `src/lib/site.ts` |
| Contact form delivery | set `CONTACT_WEBHOOK_URL`; returns 503 until set |
| Site URL (SEO) | set `NEXT_PUBLIC_SITE_URL` |

Placeholders are visibly labelled ("Sample data", "Placeholder", "To be supplied by LCFE").
About, legal text, fees, eligibility and partnerships stay empty until LCFE confirms them.
