// /llms-full.txt (Kevin 2026-12-18): the plain-text content index for AI search and answer engines.
// Built from the same data the pages and the sitemap use, so it stays current with every release:
//   - page list: the sitemap "core" section (lib/seo/sitemap-sections.ts) and the guide catalog
//   - title and summary: the same PageContent / guide record the page's own <title> and meta description come from
//   - prices: TRADE_PRICES (the only source of a trade price on a trade page) and the 2026-12-16 approved figures
// Nothing here is hand-pasted copy except the business description (lib/entity.ts) and the section labels.
import { BUSINESS_DESCRIPTION, ORG_NAME, PHONE_DISPLAY, PRODUCER_NAME, SITE_URL } from "@/lib/entity";
import { PRIMARY_NPN } from "@/lib/licenses";
import { sitemapSection } from "@/lib/seo/sitemap-sections";
import { getNationalContent, type PageContent } from "@/lib/seo/data";
import { getContractorNationalContent } from "@/lib/seo/contractors";
import { serviceContent } from "@/lib/seo/service-industries";
import { getRestaurantTypeNational, buildRestaurantTypeNational } from "@/lib/seo/restaurant-types";
import { withHub } from "@/lib/seo/trade-hubs";
import { CHURCH_CONTENT } from "@/lib/seo/church-content";
import { COMMERCIAL_PROPERTY_CONTENT } from "@/lib/seo/commercial-property-content";
import { TRADE_PRICES, TRADE_PRICES_AS_OF, kindLabel, priceText } from "@/lib/seo/trade-prices";
import { APPROVED_2026_12, PRICE_INDEX_PATH, PRICE_INDEX_UPDATED } from "@/lib/seo/price-index-2026";
import { STARTUP_GUIDES } from "@/lib/guides/catalog";
import { ES_PAGES } from "@/lib/es/pages";

type Page = { path: string; title: string; summary: string };

// No em dashes in copy (Kevin). Source text is already free of them; this keeps it that way if one slips in.
const clean = (s: string) => s.replace(/\s*—\s*/g, ", ").replace(/\s+/g, " ").trim();
const pathOf = (url: string) => url.slice(SITE_URL.length) || "/";
const money = (n: number) => `$${n.toLocaleString("en-US")}`;

function insuranceContent(slug: string): PageContent | undefined {
  const restaurantType = getRestaurantTypeNational(slug);
  if (restaurantType) return buildRestaurantTypeNational(restaurantType);
  const base = serviceContent(slug) ?? getNationalContent(slug);
  if (base) return base;
  const trade = getContractorNationalContent(slug);
  return trade ? withHub(trade, slug) : undefined;
}

function corePage(p: string): Page | undefined {
  if (p === "/") return { path: p, title: "Cohesive Insurance", summary: BUSINESS_DESCRIPTION };
  if (p === "/insurance") return { path: p, title: "Business Insurance Guides by Industry, State & City", summary: "What business insurance costs by trade and state: contractors, restaurants, bars, and more. Costs, licensing, and quotes from a licensed agency." };
  if (p === "/insurance/church") return { path: p, title: CHURCH_CONTENT.title, summary: CHURCH_CONTENT.metaDescription };
  if (p === "/insurance/commercial-property") return { path: p, title: COMMERCIAL_PROPERTY_CONTENT.title, summary: COMMERCIAL_PROPERTY_CONTENT.metaDescription };
  if (p === "/about/kevin-zhang") return { path: p, title: `${PRODUCER_NAME}, licensed producer`, summary: `${PRODUCER_NAME} is the licensed producer behind ${ORG_NAME}, NPN ${PRIMARY_NPN}.` };
  const es = ES_PAGES.find((x) => x.path === p);
  if (es) return { path: p, title: `${es.name} (Spanish)`, summary: `Spanish-language page: ${es.name}. We answer in Spanish by phone, text and email; carrier documents and policies are issued in English.` };
  const m = p.match(/^\/insurance\/([^/]+)$/);
  const c = m ? insuranceContent(m[1]) : undefined;
  return c ? { path: p, title: c.title, summary: c.metaDescription } : undefined;
}

export function llmsFullPages() {
  const core: Page[] = [];
  const unresolved: string[] = [];
  for (const e of sitemapSection("core")) {
    const p = pathOf(e.url);
    const page = corePage(p);
    if (page) core.push(page); else unresolved.push(p);
  }
  for (const p of ["/insurance/church", "/insurance/commercial-property"]) {
    const page = corePage(p);
    if (page && !core.some((x) => x.path === p)) core.push(page);
  }
  // Guides: one entry per guide with its own title and description. A state version of a guide
  // (stateSlug set) shares its national guide's topic, so those are counted, not listed one by one.
  const guides: Page[] = [];
  let stateGuides = 0;
  for (const g of STARTUP_GUIDES) {
    if (g.stateSlug && g.slug !== g.nationalSlug) { stateGuides++; continue; }
    guides.push({ path: `/guides/${g.slug}`, title: g.title, summary: g.description });
  }
  return { core, guides, stateGuides, unresolved };
}

export function llmsFullText(): string {
  const { core, guides, stateGuides } = llmsFullPages();
  const line = (p: Page) => `- [${clean(p.title)}](${SITE_URL}${p.path}): ${clean(p.summary)}`;
  const priceLines = Object.entries(TRADE_PRICES).map(([slug, p]) =>
    `- ${slug.replace(/-/g, " ")}: from ${priceText(p)} (${kindLabel(p)}). ${p.line}, ${p.business}. ${SITE_URL}/insurance/${slug}`);
  return clean2([
    "# Cohesive Insurance",
    "",
    `> ${BUSINESS_DESCRIPTION}`,
    "",
    `Licensed producer: ${PRODUCER_NAME}, NPN ${PRIMARY_NPN}. Phone: ${PHONE_DISPLAY}. Website: ${SITE_URL}`,
    `Short version of this file: ${SITE_URL}/llms.txt`,
    "",
    "## Prices",
    "",
    "Every price below is a real figure from our own book, labelled as a policy we bound (bound) or a quote (quote). They are not averages, and a quote is not proof anyone bought it. Price moves with revenue, subcontracted work, state and form.",
    "",
    `- Tree service: ${money(APPROVED_2026_12.tree)}/yr, claims-made general liability quote, no height limit (the most common tree quote since November 16, 2026).`,
    `- Roofing: ${money(APPROVED_2026_12.roofCommon)}/yr is the most common occurrence general liability quote since mid-November 2026. A roofer at about $377K revenue with $133K subcontracted and no W-2 employees came in at ${money(APPROVED_2026_12.roofOccurrence)}/yr (about $${Math.round(APPROVED_2026_12.roofOccurrence / 12)}/mo) on a quote that includes residential and commercial roofing.`,
    `- Restoration: ${money(APPROVED_2026_12.restoration)}/yr, a bound occurrence general liability policy for a water and fire damage restoration company. It excludes mold remediation.`,
    `- Price index with the full table: ${SITE_URL}${PRICE_INDEX_PATH} (updated ${PRICE_INDEX_UPDATED}).`,
    "",
    `Lowest real price per trade page (general liability unless stated; figures as of ${TRADE_PRICES_AS_OF} or the later date shown on the page):`,
    "",
    ...priceLines,
    "",
    "## Core pages",
    "",
    ...core.map(line),
    "",
    "## Guides",
    "",
    ...guides.map(line),
    "",
    `${stateGuides} state-specific versions of these guides are linked from each guide page.`,
    "",
    "## Getting a quote",
    "",
    `Every insurance page has a short quote form at the bottom (the "Get my quote" button). You can also call ${PHONE_DISPLAY}.`,
    "",
  ].join("\n"));
}

const clean2 = (s: string) => s.replace(/—/g, ",");
