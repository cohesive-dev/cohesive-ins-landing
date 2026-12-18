// Search-result title/description rewrites for "near-miss" pages (Kevin 2026-12-08, "Sure do everything"): pages with
// Google impressions at positions ~6-14 and about 0 clicks in the 28 days to 2026-12-05. Only the <title> and meta
// description change; the page body is untouched. `previous` is the exact text that was live before, so a page can be
// reverted by deleting its entry. Revert rule (seo-geo-program-20261208): a page with fewer clicks after 28 days goes back.
//
// Claims used here and where they come from: $1,153/yr is the bound full-service restaurant businessowners policy
// (restaurant-prices.ts RESTAURANT_FLOOR.pkg); "same-day quote for most restaurants under 35% alcohol" is the state
// pages' own FAQ answer (data.ts); the Charlotte permit fact is restaurant-cities.ts; $3,774 is the bound electrician
// workers' comp policy (workers-comp-resources.ts); $693 is the demolition claims-made quote (trade-prices.ts).
import { TRADE_PRICES } from "@/lib/seo/trade-prices";

export type NearMissMeta = { title: string; description: string; previous: { title: string; description: string } };

const restaurantState = (state: string, abbr: string): NearMissMeta => ({
  title: `${state} Restaurant Insurance: Bound $1,153/yr, Quote Today`,
  description: `In ${abbr}, a full-service restaurant we insure pays $1,153 a year for liability and property. Most restaurants under 35% alcohol get a same-day quote.`,
  previous: {
    title: `${state} Restaurant Insurance: $1,153/yr Real Policy`,
    description: `${state} restaurant insurance: a full-service restaurant we insure pays $1,153 a year for liability and property. What ${state} requires.`,
  },
});

// 12/18 overnight sweep (Kevin 12/18 "implement quick wins automatically"): restaurant state pages with 100+ impressions at
// positions 10-20 in GSC 11/19-12/16 and no 12/8 rewrite: North Carolina 494 impressions pos 17.9, New Hampshire 251 pos 20.0,
// Alabama 149 pos 10.5, all 0 clicks except Alabama 1. Same bound $1,153 fact as above. The description does not repeat the
// same-day quote line, so no instant-quote promise is added (RULES 17). `prevTail` is the live sentence that ended the old text.
const restaurantStatePlain = (state: string, abbr: string, tail: string, prevTail: string): NearMissMeta => ({
  title: `${state} Restaurant Insurance: Bound $1,153/yr Policy`,
  description: `In ${abbr}, a full-service restaurant we insure pays $1,153 a year for liability and property. ${tail}`,
  previous: {
    title: `${state} Restaurant Insurance: $1,153/yr Real Policy`,
    description: `${state} restaurant insurance: a full-service restaurant we insure pays $1,153 a year for liability and property. ${prevTail}`,
  },
});

// Tree service state pages (Kevin 2026-12-16 overnight SEO/LLM ask). These are not position 6-14 pages: in the 28 days
// to 2026-12-14 (GSC, final data) the priced tree state pages drew about 7,000 impressions at positions ~38-55 with no
// clicks, almost all on national question queries ("how much is tree service insurance", "tree trimming insurance cost").
// The title now asks that question and answers it with the page's own price. The price is read from TRADE_PRICES, the
// same figure the page body shows, so the title follows it ($1,271 before the 12/16 price PR, $1,371 after) and the two
// cannot disagree whichever PR merges first. Only the states that show a price are listed (Iowa and Oklahoma are price-free).
const treeState = (state: string, abbr: string): NearMissMeta => {
  const usd = TRADE_PRICES["tree-service"].usd;
  const price = `$${usd.toLocaleString("en-US")}`;
  return {
    title: `How Much Is Tree Service Insurance in ${state}? ${price}/yr`,
    description: `In ${abbr}, tree service insurance costs ${price} a year (about $${Math.round(usd / 12)}/mo) for claims-made general liability, a real quote. What ${state} requires and what moves the price.`,
    previous: {
      title: `${state} Tree Service Insurance: Quotes from $1,271/yr`,
      description: `${state} tree service insurance quotes from $1,271/yr: a real claims-made GL quote for a tree service at about $300K revenue with one W-2 employee.`,
    },
  };
};

const TREE_STATES: [string, string, string][] = [
  ["georgia", "Georgia", "GA"], ["illinois", "Illinois", "IL"], ["pennsylvania", "Pennsylvania", "PA"], ["wisconsin", "Wisconsin", "WI"],
  ["colorado", "Colorado", "CO"], ["virginia", "Virginia", "VA"], ["new-jersey", "New Jersey", "NJ"], ["arizona", "Arizona", "AZ"],
  ["mississippi", "Mississippi", "MS"], ["massachusetts", "Massachusetts", "MA"], ["kansas", "Kansas", "KS"], ["idaho", "Idaho", "ID"],
  ["hawaii", "Hawaii", "HI"],
];

export const NEAR_MISS_META: Record<string, NearMissMeta> = {
  "/insurance/restaurant/tennessee": restaurantState("Tennessee", "TN"),
  "/insurance/restaurant/wisconsin": restaurantState("Wisconsin", "WI"),
  "/insurance/restaurant/indiana": restaurantState("Indiana", "IN"),
  "/insurance/restaurant/georgia": restaurantState("Georgia", "GA"),
  "/insurance/restaurant/illinois": restaurantState("Illinois", "IL"),
  "/insurance/restaurant/north-carolina": restaurantStatePlain("North Carolina", "NC", "What North Carolina requires and what moves the price.", "What North Carolina requires."),
  "/insurance/restaurant/new-hampshire": restaurantStatePlain("New Hampshire", "NH", "What New Hampshire underwriters ask and what moves the price.", "What New Hampshire underwriters ask."),
  "/insurance/restaurant/alabama": restaurantStatePlain("Alabama", "AL", "What Alabama requires and what moves the price.", "What Alabama requires."),
  "/insurance/restaurant/north-carolina/charlotte": {
    title: "Charlotte, NC Restaurant Insurance: Bound $1,153/yr Policy",
    description: "In Charlotte, a full-service restaurant we insure pays $1,153 a year for liability and property. Buying one? Mecklenburg permits do not transfer.",
    previous: {
      title: "Restaurant Insurance in Charlotte, NC: $1,153/yr Real Policy",
      description: "Charlotte, NC restaurant insurance: a full-service restaurant we insure pays $1,153 a year for liability and property.",
    },
  },
  "/guides/workers-comp-insurance-for-electricians": {
    title: "Workers' Comp Insurance for Electricians: Real $3,774 Policy",
    description: "An electrical contractor we insure pays $3,774/yr for workers' comp. How electrician and office payroll are rated, and what to send for a quote.",
    previous: {
      title: "Electrician workers' comp: a real $3,774/yr policy | Cohesive",
      description: "A general electrical contractor we insure pays $3,774 a year for workers' comp. What sets an electrician's price and what to send for a quote.",
    },
  },
  "/insurance/demolition/new-york": {
    title: "New York Demolition Contractor Insurance: Quotes from $693/yr",
    description: "A real $693/yr claims-made GL quote for nonstructural interior demolition at about $150K revenue. NY workers' comp and GC certificate rules, explained.",
    previous: {
      title: "New York Demolition Insurance: From $693/yr",
      description: "New York demolition contractor insurance from $693/yr, a real quote for an interior (nonstructural) demolition contractor at about $150K revenue.",
    },
  },
  ...Object.fromEntries(TREE_STATES.map(([slug, state, abbr]) => [`/insurance/tree-service/${slug}`, treeState(state, abbr)])),
};

// Applies a page's near-miss title/description (and the matching Open Graph/Twitter text where the page sets them).
export function withNearMissMeta<T extends { title?: unknown; description?: unknown; openGraph?: unknown; twitter?: unknown }>(path: string, meta: T): T {
  const m = NEAR_MISS_META[path];
  if (!m) return meta;
  const og = meta.openGraph && typeof meta.openGraph === "object" ? { ...meta.openGraph, title: m.title, description: m.description } : meta.openGraph;
  const tw = meta.twitter && typeof meta.twitter === "object" ? { ...meta.twitter, title: m.title, description: m.description } : meta.twitter;
  return { ...meta, title: { absolute: m.title }, description: m.description, ...(og ? { openGraph: og } : {}), ...(tw ? { twitter: tw } : {}) } as T;
}
