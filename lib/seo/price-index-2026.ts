// 2026 Contractor Insurance Price Index (Kevin 2026-12-16 overnight SEO/LLM-search ask).
// One citable table of the lowest real prices from our own book, each labelled bound or quote, built only from:
//   - insurance-app .claude/skills/seo/references/price-evidence.md (CRM pull 2026-09-22, restaurant update 2026-09-26),
//     which the site already publishes in lib/seo/trade-prices.ts, restaurant-prices.ts and church-content.ts;
//   - Kevin's 2026-12-16 approved figures: tree $1,371/yr; roofing $1,795/yr and $1,895/yr (about $150/mo); restoration $1,799/yr.
// No carrier names, no client names, no averages invented from a handful of cases. Cleaning is left out on purpose
// (SEO-only trade; no new cleaning pages, Kevin 2026-12-16). Bars are left out until the bar pages (PR #165) are live.

export const PRICE_INDEX_SLUG = "contractor-insurance-price-index-2026";
export const PRICE_INDEX_PATH = `/guides/${PRICE_INDEX_SLUG}`;
export const PRICE_INDEX_UPDATED = "2026-12-16";

// Kevin 2026-12-16 approved figures, shared with near-miss-meta.ts so titles and the index cannot drift.
export const APPROVED_2026_12 = {
  roofOccurrence: 1795, // one roofer at about $377K revenue, residential and commercial roofing, occurrence GL quote
  roofCommon: 1895, // most common roofing occurrence GL quote since mid-November 2026
  tree: 1371, // most common tree claims-made GL quote since November 16, 2026, no height limit
  restoration: 1799, // bound GL, water and fire damage restoration company
} as const;

export type IndexRow = {
  trade: string;
  href: string;
  usd: number;
  kind: "Bound policy" | "Quote";
  coverage: string;
  basis: string;
};

const GL = "General liability, $1M/$2M";

// Lowest-first inside each group. Focus trades first because they are what buyers ask about most.
export const FOCUS_ROWS: IndexRow[] = [
  { trade: "Roofing", href: "/insurance/roofer", usd: APPROVED_2026_12.roofOccurrence, kind: "Quote", coverage: "Occurrence general liability, $1M/$2M, residential and commercial roofing", basis: "A roofer at about $377K revenue with $133K subcontracted" },
  { trade: "Roofing (most common)", href: "/insurance/roofer", usd: APPROVED_2026_12.roofCommon, kind: "Quote", coverage: "Occurrence general liability, $1M/$2M", basis: "Our most common roofing quote since mid-November 2026" },
  { trade: "Tree service and arborists", href: "/insurance/tree-service", usd: APPROVED_2026_12.tree, kind: "Quote", coverage: "Claims-made general liability, $1M/$2M, no height limit", basis: "Our most common tree service quote since November 16, 2026" },
  { trade: "Water and fire damage restoration", href: "/insurance/restoration", usd: APPROVED_2026_12.restoration, kind: "Bound policy", coverage: GL, basis: "A water and fire damage restoration company" },
];

export const OTHER_ROWS: IndexRow[] = [
  { trade: "Painting", href: "/insurance/painter", usd: 378, kind: "Quote", coverage: GL, basis: "A solo painting contractor" },
  { trade: "Church general liability", href: "/insurance/church", usd: 445, kind: "Bound policy", coverage: "General liability", basis: "Churches at the class minimum premium" },
  { trade: "Electrical", href: "/insurance/electrician", usd: 500, kind: "Quote", coverage: GL, basis: "An electrical contractor" },
  { trade: "Restaurant liability", href: "/insurance/restaurant", usd: 597, kind: "Bound policy", coverage: "General liability", basis: "A caterer" },
  { trade: "Pool contractor", href: "/insurance/pool", usd: 916, kind: "Bound policy", coverage: GL, basis: "A pool contractor" },
  { trade: "Church property or package", href: "/insurance/church", usd: 1050, kind: "Bound policy", coverage: "Property or package", basis: "A church insuring its building" },
  { trade: "Plumbing", href: "/insurance/plumber", usd: 1117, kind: "Bound policy", coverage: GL, basis: "A plumbing contractor" },
  { trade: "Restaurant liability and property", href: "/insurance/restaurant", usd: 1153, kind: "Bound policy", coverage: "Businessowners policy (liability and property)", basis: "A full-service restaurant" },
];

export const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;
export const perMonth = (n: number) => `$${Math.round(n / 12).toLocaleString("en-US")}`;

// Answers reused by the visible sections and the FAQPage JSON-LD, so the two always match.
export const PRICE_INDEX_FAQS: { id: string; q: string; a: string; href: string; cta: string }[] = [
  {
    id: "roofing",
    q: "How much does roofing insurance cost in 2026?",
    a: `Roofing insurance costs from ${fmt(APPROVED_2026_12.roofOccurrence)} a year, about ${perMonth(APPROVED_2026_12.roofOccurrence)} a month, for $1M/$2M occurrence general liability that covers residential and commercial roofing. That was a real quote for a roofer at about $377K revenue with $133K subcontracted. Since mid-November 2026 our most common roofing quote is ${fmt(APPROVED_2026_12.roofCommon)} a year, also occurrence. Revenue and subcontracted work move the price most.`,
    href: "/insurance/roofer",
    cta: "Roofing insurance cost by state and revenue",
  },
  {
    id: "tree-service",
    q: "How much does tree service insurance cost in 2026?",
    a: `Tree service insurance costs ${fmt(APPROVED_2026_12.tree)} a year, about ${perMonth(APPROVED_2026_12.tree)} a month, for $1M/$2M claims-made general liability with no height limit. That is our most common tree service quote since November 16, 2026, and arborists are rated the same way. Workers' comp, commercial auto and equipment coverage are priced separately.`,
    href: "/insurance/tree-service",
    cta: "Tree service insurance cost by state and revenue",
  },
  {
    id: "restoration",
    q: "How much does restoration contractor insurance cost in 2026?",
    a: `A water and fire damage restoration company bound $1M/$2M general liability with us at ${fmt(APPROVED_2026_12.restoration)} a year, about ${perMonth(APPROVED_2026_12.restoration)} a month. That is a policy a client bought, not an estimate. Mold remediation, pollution liability and drying equipment are separate questions to cover on the application.`,
    href: "/insurance/restoration",
    cta: "Restoration contractor insurance",
  },
  {
    id: "cheapest-trade",
    q: "Which contractors pay the least for general liability?",
    a: "In our own book the lowest real general liability prices are painting at $378 a year (a quote), electrical at $500 (a quote), pool contractors at $916 (a bound policy) and plumbing at $1,117 (a bound policy). Roofing, tree work and restoration cost more because of heights, falling trees and water damage to other people's property.",
    href: "#index",
    cta: "See the full index",
  },
  {
    id: "bound-vs-quote",
    q: "What is the difference between a bound price and a quote here?",
    a: "A bound price is a policy a business actually bought from us. A quote is a real carrier price we received for a real business that has not been bought yet. Every row in this index says which one it is, and none of them is an average.",
    href: "#methodology",
    cta: "How we built the index",
  },
];
