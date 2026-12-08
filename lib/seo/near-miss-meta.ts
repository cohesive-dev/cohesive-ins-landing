// Search-result title/description rewrites for "near-miss" pages (Kevin 2026-12-08, "Sure do everything"): pages with
// Google impressions at positions ~6-14 and about 0 clicks in the 28 days to 2026-12-05. Only the <title> and meta
// description change; the page body is untouched. `previous` is the exact text that was live before, so a page can be
// reverted by deleting its entry. Revert rule (seo-geo-program-20261208): a page with fewer clicks after 28 days goes back.
//
// Claims used here and where they come from: $1,153/yr is the bound full-service restaurant businessowners policy
// (restaurant-prices.ts RESTAURANT_FLOOR.pkg); "same-day quote for most restaurants under 35% alcohol" is the state
// pages' own FAQ answer (data.ts); the Charlotte permit fact is restaurant-cities.ts; $3,774 is the bound electrician
// workers' comp policy (workers-comp-resources.ts); $693 is the demolition claims-made quote (trade-prices.ts).
export type NearMissMeta = { title: string; description: string; previous: { title: string; description: string } };

const restaurantState = (state: string, abbr: string): NearMissMeta => ({
  title: `${state} Restaurant Insurance: Bound $1,153/yr, Quote Today`,
  description: `A full-service restaurant we insure pays $1,153/yr for liability and property. Most ${abbr} restaurants under 35% alcohol sales can get a quote the same day.`,
  previous: {
    title: `${state} Restaurant Insurance: $1,153/yr Real Policy`,
    description: `${state} restaurant insurance: a full-service restaurant we insure pays $1,153 a year for liability and property. What ${state} requires.`,
  },
});

export const NEAR_MISS_META: Record<string, NearMissMeta> = {
  "/insurance/restaurant/tennessee": restaurantState("Tennessee", "TN"),
  "/insurance/restaurant/wisconsin": restaurantState("Wisconsin", "WI"),
  "/insurance/restaurant/indiana": restaurantState("Indiana", "IN"),
  "/insurance/restaurant/georgia": restaurantState("Georgia", "GA"),
  "/insurance/restaurant/illinois": restaurantState("Illinois", "IL"),
  "/insurance/restaurant/north-carolina/charlotte": {
    title: "Charlotte, NC Restaurant Insurance: Bound $1,153/yr Policy",
    description: "A full-service restaurant we insure pays $1,153/yr for liability and property. Buying a Charlotte restaurant? Mecklenburg permits do not transfer to you.",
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
};

// Applies a page's near-miss title/description (and the matching Open Graph/Twitter text where the page sets them).
export function withNearMissMeta<T extends { title?: unknown; description?: unknown; openGraph?: unknown; twitter?: unknown }>(path: string, meta: T): T {
  const m = NEAR_MISS_META[path];
  if (!m) return meta;
  const og = meta.openGraph && typeof meta.openGraph === "object" ? { ...meta.openGraph, title: m.title, description: m.description } : meta.openGraph;
  const tw = meta.twitter && typeof meta.twitter === "object" ? { ...meta.twitter, title: m.title, description: m.description } : meta.twitter;
  return { ...meta, title: { absolute: m.title }, description: m.description, ...(og ? { openGraph: og } : {}), ...(tw ? { twitter: tw } : {}) } as T;
}
