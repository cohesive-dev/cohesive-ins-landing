// National roofing and tree service hubs (Kevin 2026-12-08: "dominate roofing and tree insurance").
// /insurance/roofer and /insurance/tree-service are the one page per trade for the head searches ("tree service
// insurance cost", "how much is roofing insurance", "arborist insurance cost", "... quotes"). Every figure here is
// read from roof-tree-price-data.ts (CRM pull, Oct 20 to Nov 26, 2026) or the earlier Sep 25 to Nov 19 pricing study
// (lib/guides/pricing-study.ts history, now 301ed to these hubs). Nothing is typed in by hand except the study medians
// below, which are copied from that study. Encore-closed states stay price-free: a state appears in a price table only
// when tradePrice(slug, abbr) prices it and its state page is built.
import {
  COMMON_QUOTES,
  PRICE_BANDS,
  PRICE_BINDS,
  PRICE_DATA_UPDATED,
  PRICE_DATA_WINDOW,
  PRICE_SUMMARY,
  type BandRow,
} from "@/lib/seo/roof-tree-price-data";
import { LINE_QUOTES, STATE_PRICES, STATE_PRICES_WINDOW, type LineStat } from "@/lib/seo/roof-tree-state-prices";
import { tradePrice } from "@/lib/seo/trade-prices";
import type { PageContent } from "@/lib/seo/data";
import { CONTRACTOR_STATE_SLUGS, contractorStateBuildable, getContractorState } from "@/lib/seo/contractor-states";

export type HubSlug = "roofer" | "tree-service";
export const HUB_SLUGS: HubSlug[] = ["roofer", "tree-service"];
export const isHubSlug = (slug: string | undefined): slug is HubSlug => slug === "roofer" || slug === "tree-service";

// Head-term anchors used for every link up to a hub (state pages, guides, homepage, contractor index).
export const HUB_ANCHORS: Record<HubSlug, { cost: string; nationwide: string; href: string }> = {
  roofer: { cost: "Roofing insurance cost", nationwide: "roofing insurance cost nationwide", href: "/insurance/roofer" },
  "tree-service": { cost: "Tree service insurance cost", nationwide: "tree service insurance cost nationwide", href: "/insurance/tree-service" },
};

// Earlier study (Sep 25 to Nov 19, 2026), formerly /guides/{roofing,tree-service}-insurance-cost-2026-data.
// Roofing's study median was retired 2026-12-16 (Kevin approved $1,795 and $1,895 as the roofing figures).
const STUDY = {
  "tree-service": { businesses: 226, otherCarrierMedian: 1742 },
} as const;

export const usd = (n: number | null | undefined) =>
  n == null ? "-" : `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const whole = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const monthly = (n: number) => `$${Math.round(n / 12).toLocaleString("en-US")}`;
const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const longDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
};
const shortDate = (iso: string) => {
  const [, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1].slice(0, 3)} ${d}`;
};
export const HUB_DATA_UPDATED = PRICE_DATA_UPDATED;
const WINDOW = `${shortDate(PRICE_DATA_WINDOW.start)} to ${shortDate(PRICE_DATA_WINDOW.end)}, 2026`;

const ABBR_TO_SLUG: Record<string, string> = Object.fromEntries(
  CONTRACTOR_STATE_SLUGS.map((s) => [getContractorState(s)?.abbr, s]).filter(([a]) => a) as [string, string][],
);

export type HubStateRow = {
  name: string; href: string; businesses: number;
  occLow: number | null; occMedian: number | null; occN: number;
  cmLow: number | null; cmMedian: number | null; cmN: number;
};
// Competitor-gap build (Kevin 2026-12-23 "Sure for both"): cost by coverage, workers' comp, method and reviewer.
export type HubCoverageCost = { line: string; seen: string; rated: string };
export type HubWc = { h: string; paras: string[]; links: { label: string; href: string }[] };
// Date this hub's copy was last reviewed (shown on the page and as dateModified in the Article JSON-LD).
export const HUB_REVIEWED = "2026-12-23";
export type HubBandRow = BandRow;

export type TradeHub = {
  slug: HubSlug;
  key: "roof" | "tree";
  noun: string; // "roofers" / "tree services"
  title: string;
  metaDescription: string;
  heroH1: string;
  heroSub: string;
  summary: string; // 2-3 quotable sentences: price, number quoted, date
  states: HubStateRow[];
  bands: HubBandRow[];
  bandNote: string;
  stateNote: string;
  binds: { form: string; count: number; median: number; low: number }[];
  costByCoverage: HubCoverageCost[];
  costByCoverageNote: string;
  wc: HubWc;
  method: string[];
  coverages: { name: string; desc: string }[];
  // Short H2 answers under the summary for the head searches the hub shows for but does not yet rank on (2026-12-23,
  // Kevin approved "remember to use our cheapest prices": tree $1,371/yr, roofing from $1,795/yr).
  answers: { id: string; h: string; p: string }[];
  faqs: { q: string; a: string }[];
  // Questions already on the page that the hub FAQs replace (same intent, older wording).
  replaces: RegExp;
};

// Per-state low and median (roof-tree-state-prices.ts, Kevin 2026-12-23): rows with at least five businesses quoted;
// a form quoted for fewer than five of them is shown and labelled as a small sample.
function hubStates(slug: HubSlug, key: "roof" | "tree"): HubStateRow[] {
  return STATE_PRICES[key]
    .filter((r) => r.businesses >= 5 && tradePrice(slug, r.abbr) && ABBR_TO_SLUG[r.abbr] && contractorStateBuildable(slug, ABBR_TO_SLUG[r.abbr]))
    .map((r) => ({
      name: getContractorState(ABBR_TO_SLUG[r.abbr])?.name ?? r.abbr,
      href: `/insurance/${slug}/${ABBR_TO_SLUG[r.abbr]}`,
      businesses: r.businesses,
      occLow: r.occ?.low ?? null, occMedian: r.occ?.median ?? null, occN: r.occ?.n ?? 0,
      cmLow: r.cm?.low ?? null, cmMedian: r.cm?.median ?? null, cmN: r.cm?.n ?? 0,
    }));
}

// Lowest real price in one state for a trade (state pages; Kevin 2026-12-23). Undefined where we have no quote or the
// state is price-free.
export function stateLowest(key: "roof" | "tree", abbr: string): { occ: number | null; cm: number | null; businesses: number } | undefined {
  const r = STATE_PRICES[key].find((x) => x.abbr === abbr);
  if (!r || (!r.occ && !r.cm)) return undefined;
  return { occ: r.occ?.low ?? null, cm: r.cm?.low ?? null, businesses: r.businesses };
}
export const STATE_WINDOW = `${shortDate(STATE_PRICES_WINDOW.start)} to ${shortDate(STATE_PRICES_WINDOW.end)}, 2026`;

const span = (l: LineStat) => (l.first && l.last ? `${shortDate(l.first)} to ${shortDate(l.last)}, 2026` : "");
// A coverage figure only where 5 or more businesses were quoted (never a competitor number).
function lineCost(line: string, l: LineStat, noun: string, rated: string, none: string): HubCoverageCost {
  return l.businesses >= 5 && l.median != null && l.low != null
    ? { line, seen: `Median ${usd(l.median)} a year, lowest ${usd(l.low)} (${l.businesses} ${noun} quoted, ${span(l)})`, rated }
    : { line, seen: `${none}, quote needed${l.businesses ? ` (fewer than 5 ${noun} quoted so far)` : ""}`, rated };
}

const WC_LINKS = {
  ncci: { label: "Ohio BWC: NCCI classification of industries (OAC 4123-17-04 appendix)", href: "https://codes.ohio.gov/assets/laws/administrative-code/pdfs/4123/0/17/4123-17-04_FF_A_APP2_20260526_1320.pdf" },
  texas: { label: "Texas Department of Insurance, DWC: employer coverage", href: "https://www.tdi.texas.gov/wc/employer/index.html" },
  ohio: { label: "Ohio Bureau of Workers' Compensation", href: "https://info.bwc.ohio.gov/" },
  washington: { label: "Washington L&I: workers' compensation insurance", href: "https://lni.wa.gov/insurance/" },
  northDakota: { label: "North Dakota Workforce Safety & Insurance", href: "https://www.workforcesafety.com/" },
  wyoming: { label: "Wyoming Department of Workforce Services: workers' compensation", href: "https://dws.wyo.gov/dws-division/workers-compensation/" },
};
const WC_COMMON = [
  "Workers' comp is priced per $100 of payroll: each class code has a rate set for your state, the rate is multiplied by your payroll in that class divided by 100, and an experience modification moves it up or down once you have enough history. Policies are audited after the term, so the final premium follows your actual payroll.",
  "In Texas, private employers can choose to carry workers' comp, but it is not required in most cases. Employers without it (non-subscribers) must notify their employees and the Texas Department of Insurance, Division of Workers' Compensation. Many general contractors still require a certificate before you start.",
  "In Ohio, Washington, North Dakota and Wyoming, the workers' comp the state requires comes from the state fund, so private carriers and brokers, including us, can't sell it there. Get it from the state agency.",
];

function bindStats(key: "roof" | "tree") {
  return (["occurrence", "claims-made"] as const)
    .map((form) => {
      const p = PRICE_BINDS.filter((b) => b.trade === key && b.form === form).map((b) => b.premium);
      return { form, count: p.length, median: p.length ? median(p) : 0, low: p.length ? Math.min(...p) : 0 };
    })
    .filter((b) => b.count >= 3);
}

function roofHub(): TradeHub {
  const q = COMMON_QUOTES.roof;
  const n = PRICE_SUMMARY.roof.businesses;
  const b = PRICE_BANDS.roof;
  const binds = bindStats("roof");
  const occBind = binds.find((x) => x.form === "occurrence");
  const states = hubStates("roofer", "roof");
  // Kevin 2026-12-23: lead with the lowest real price. $1,359.42 claims-made was quoted and bound by roofers (PRICE_BINDS).
  const cm = q.before.claimsMade;
  const occ = q.before.occurrence;
  const summary = `Roofing insurance costs from ${usd(cm)} a year (about ${monthly(cm)} a month) for $1M/$2M claims-made general liability, or from ${usd(occ)} (about ${monthly(occ)} a month) for occurrence, residential and commercial roofing included. Since November 16, 2026 the most common quote is ${usd(q.since.occurrence)} occurrence or ${usd(q.since.claimsMade)} claims-made, across ${n} roofing businesses we quoted ${WINDOW} (data updated ${longDate(PRICE_DATA_UPDATED)}). Price stays flat up to about $500K in revenue, then rises with revenue and subcontracting.`;
  return {
    slug: "roofer",
    key: "roof",
    noun: "roofers",
    title: `Roofing Insurance Cost 2026: From ${whole(cm)}/yr | Cohesive`,
    metaDescription: `Roofing insurance cost in 2026: from ${usd(cm)}/yr claims-made or ${usd(occ)}/yr occurrence GL (about ${monthly(occ)}/mo), most common ${usd(q.since.occurrence)}, from ${n} real roofer quotes. Prices by state and revenue, coverage explained, fast quotes.`,
    heroH1: "Roofing Insurance Cost in 2026: Real Quotes by State and Revenue",
    heroSub: `From about ${monthly(cm)}/mo: ${usd(cm)} a year for $1M/$2M claims-made general liability, or ${usd(occ)} occurrence (about ${monthly(occ)}/mo), residential and commercial roofing included. See what ${n} roofing businesses were quoted, by state and by revenue, then get your own quote in minutes.`,
    summary,
    states,
    bands: b,
    bandNote: `Median and lowest $1M/$2M general liability quote by the gross revenue each quote was rated on, ${WINDOW}. "n" is the number of roofing businesses quoted in that band.`,
    stateNote: `Lowest and median $1M/$2M general liability quote in each state where we quoted at least five roofing businesses, ${STATE_WINDOW}, cheapest quote per business and form; "n" is the number of businesses quoted in that form, and fewer than five is marked as a small sample. State is read from the insured address on each quote letter. Your state not listed? Your state page still has the local rules and a quote form.`,
    binds,
    costByCoverage: [
      { line: "General liability ($1M/$2M)", seen: `From ${usd(cm)} a year claims-made (about ${monthly(cm)}/mo) or ${usd(occ)} occurrence (about ${monthly(occ)}/mo) (${n} roofing businesses quoted, ${WINDOW})`, rated: "On revenue, subcontracted costs, residential vs commercial share and claims. Claims-made and occurrence are labelled separately." },
      lineCost("Workers' comp", LINE_QUOTES.roof_wc, "roofing businesses", "Per $100 of payroll by class code (roofing usually NCCI 5551, office-only staff 8810), times your experience mod. The spread is wide because payroll is: small owner-run crews sit near the low end, crews with large roofing payroll near the top.", "Priced on payroll"),
      lineCost("Commercial auto", LINE_QUOTES.roof_auto, "roofing businesses", "On the vehicles (trucks, trailers), drivers and their records, garaging location and how far you travel.", "Priced on vehicles and drivers"),
      lineCost("Tools and equipment (inland marine)", LINE_QUOTES.roof_im, "roofing businesses", "On the value of the tools and equipment you insure, scheduled or as a blanket limit, and the deductible.", "Priced on equipment value"),
      lineCost("Umbrella", LINE_QUOTES.roof_umb, "roofing businesses", "On the limit you add and the policies underneath it (general liability, auto, employer's liability).", "Priced on the limit and underlying policies"),
    ],
    costByCoverageNote: "Cheapest quote per business. A number is shown only where we quoted at least five roofing businesses for that coverage; we never use other sites' figures. Workers' comp and equipment figures are from businesses whose names show they are roofing companies.",
    wc: {
      h: "Workers' comp for roofers: class 5551 and how it is rated",
      paras: [
        "Roofing payroll is classified as NCCI class 5551, Roofing, all kinds, and drivers, in the NCCI classification index the Ohio Bureau of Workers' Compensation publishes. Office staff who never go on a job site are usually rated as clerical office employees, class 8810, at a much lower rate, so send roofer and office payroll separately.",
        ...WC_COMMON,
        LINE_QUOTES.roof_wc.businesses >= 5 && LINE_QUOTES.roof_wc.median != null
          ? `What we have seen: workers' comp for ${LINE_QUOTES.roof_wc.businesses} roofing businesses we quoted ${span(LINE_QUOTES.roof_wc)} came in at a median ${usd(LINE_QUOTES.roof_wc.median)} a year, lowest ${usd(LINE_QUOTES.roof_wc.low)}. That reflects their payroll, not a rate for yours.`
          : "We have not quoted enough roofing workers' comp policies to publish a figure, so we quote it on your payroll.",
      ],
      links: [WC_LINKS.ncci, WC_LINKS.texas, WC_LINKS.ohio, WC_LINKS.washington, WC_LINKS.northDakota, WC_LINKS.wyoming],
    },
    method: [
      `General liability: the cheapest $1M per occurrence / $2M aggregate quote per business and policy form for ${n} roofing businesses we quoted ${WINDOW} (data updated ${longDate(PRICE_DATA_UPDATED)}). Claims-made and occurrence are labelled; "bound" means a policy we wrote, "quote" means a real quote.`,
      `By state: ${STATE_WINDOW}, state from the insured address on each quote letter, low and median with counts.`,
      "Other coverages: cheapest quote per business, shown only with five or more businesses quoted.",
      "Carriers: several admitted and surplus lines carriers and programs that write roofing, reported in aggregate; we do not name a carrier per figure.",
    ],
    coverages: [
      { name: "General liability: occurrence vs claims-made", desc: `Occurrence covers damage or injury that happens during the policy year, even if the claim comes years later, which matters for a roof that leaks long after you finish. Claims-made covers claims made while the policy is active and costs less (${usd(q.since.claimsMade)} vs ${usd(q.since.occurrence)} on our most common quote), but you need tail coverage if you stop renewing. Many general contractors require occurrence.` },
      { name: "Workers' comp", desc: "Required in almost every state once you have employees, and roofing is one of the highest-rated classes, so it is often the largest line for a crew. It is priced on payroll by role, so send roofer and office payroll separately. Uninsured subcontractors can be charged back to you at audit." },
      { name: "Commercial auto", desc: "Covers trucks and trailers used for work, including hauling shingles and tear-off debris. A personal auto policy usually will not pay a claim that happens on the job." },
      { name: "Inland marine (tools and equipment)", desc: "Covers ladders, nail guns, hoists, roofing kettles and other gear on the job site or in the truck. It is priced on what the equipment is worth, separate from general liability." },
      { name: "Umbrella", desc: "Adds limits on top of general liability, auto and employer's liability. Commercial and multi-family jobs often ask for $2M to $5M total, which an umbrella reaches more cheaply than raising each policy." },
      { name: "Additional insured and waivers", desc: "General contractors and property managers usually require additional insured status for ongoing and completed work, often primary and non-contributory with a waiver of subrogation. These are endorsements on the policy, not just wording on a certificate." },
    ],
    answers: [
      {
        id: "roofing-insurance-cost-per-month",
        h: "Roofing insurance cost per month",
        p: `Roofing general liability starts at about ${monthly(cm)} a month: ${usd(cm)} a year for $1M/$2M claims-made. Occurrence starts at ${usd(occ)} a year, about ${monthly(occ)} a month, residential and commercial roofing included. Our most common roofing quote since November 16, 2026, ${usd(q.since.occurrence)} a year, is about ${monthly(q.since.occurrence)} a month. These are annual premiums divided by 12; many carriers offer monthly installments, and a financed plan can cost more in total than paying in full.`,
      },
      {
        id: "cheapest-roofing-insurance",
        h: "Cheapest roofing insurance",
        p: `The cheapest roofing general liability we have quoted is ${usd(cm)} a year (about ${monthly(cm)} a month) for $1M/$2M claims-made, and roofers have bound it at that price. Claims-made covers claims made while the policy is active, so you need tail coverage if you stop renewing, and many general contractors require occurrence. The cheapest occurrence policy is ${usd(occ)} a year (about ${monthly(occ)} a month), covering residential and commercial roofing. We compare several carriers that write roofing on one application, so you see the lowest price your business qualifies for.`,
      },
    ],
    faqs: [
      {
        q: "How much does roofing insurance cost?",
        a: `Roofing insurance costs from ${usd(cm)} a year for $1M/$2M claims-made general liability (about ${monthly(cm)} a month), or from ${usd(occ)} for occurrence (about ${monthly(occ)} a month), covering residential and commercial roofing. Since November 16, 2026 the most common quote we see is ${usd(q.since.occurrence)} occurrence or ${usd(q.since.claimsMade)} claims-made. That is from ${n} roofing businesses we quoted ${WINDOW}. Workers' comp, commercial auto and equipment coverage are priced separately.`,
      },
      {
        q: "What is the average cost of roofing insurance?",
        a: `For roofers under $250K in revenue the median general liability quote was ${usd(b[0].occMedian)} occurrence; from $250K to $500K it was ${usd(b[1].occMedian)}; from $500K to $1M ${usd(b[2].occMedian)}; from $1M to $2M ${usd(b[3].occMedian)}; and over $2M ${usd(b[4].occMedian)}.${occBind ? ` Roofers who bound occurrence general liability with us pay a median ${usd(occBind.median)} a year (${occBind.count} policies).` : ""}`,
      },
      {
        q: "What is the cheapest roofing insurance?",
        a: `The lowest general liability price we quote roofers is ${usd(cm)} a year for $1M/$2M claims-made, about ${monthly(cm)} a month. Claims-made needs tail coverage if you stop renewing, and some general contractors require occurrence; the lowest occurrence price is ${usd(occ)} (about ${monthly(occ)} a month), covering residential and commercial roofing, and the most common occurrence quote since November 16, 2026 is ${usd(q.since.occurrence)}. No carrier is cheapest for every roofer, so we compare several on the same application.`,
      },
      {
        q: "How much is roofing insurance per month?",
        a: `From about ${monthly(cm)} a month for $1M/$2M claims-made general liability (${usd(cm)} a year), or about ${monthly(occ)} a month for occurrence (${usd(occ)} a year), residential and commercial roofing included; our most common roofing quote since November 16, 2026 is about ${monthly(q.since.occurrence)} a month (${usd(q.since.occurrence)} a year). Workers' comp, auto and equipment coverage are extra.`,
      },
      {
        q: "How do I get roofing insurance quotes?",
        a: "Fill in the short form on this page or call us. We need your revenue, the share of residential and commercial work, subcontracted costs, payroll if you have employees, years in business and claims. We compare several carriers that write roofing and send you the quotes, usually the same day.",
      },
      {
        q: "Does roofing insurance cost more in some states?",
        a: (() => {
          const meds = states.filter((s) => s.occN >= 5 && s.occMedian != null).map((s) => s.occMedian as number);
          return `For small roofing businesses, the starting price is the same almost everywhere, but the typical price moves a little. The lowest quote was the same ${usd(occ)} occurrence in ${states.filter((s) => s.occLow === occ).length} of the ${states.length} states in the table on this page${meds.length ? `, while the median occurrence quote ranged from ${usd(Math.min(...meds))} to ${usd(Math.max(...meds))} across the ${meds.length} states with at least five occurrence quotes` : ""}. Revenue, subcontracting and commercial work move the price far more than the state does. Workers' comp rates do vary a lot by state.`;
        })(),
      },
    ],
    replaces: /^(How much (does|is) roof(ing|er)( contractor)? insurance cost\??|Who has the cheapest roofing insurance\??)$/i,
  };
}

function treeHub(): TradeHub {
  const q = COMMON_QUOTES.tree;
  const n = PRICE_SUMMARY.tree.businesses;
  const b = PRICE_BANDS.tree;
  const binds = bindStats("tree");
  const cmBind = binds.find((x) => x.form === "claims-made");
  const states = hubStates("tree-service", "tree");
  const study = STUDY["tree-service"];
  // Kevin 2026-12-23: lead with the lowest real price. Lowest tree claims-made bind ($1,222.18, higher deductible) and the
  // standard-deductible claims-made price ($1,271.18), both bound by tree services (PRICE_BINDS).
  const floor = Math.min(...PRICE_BINDS.filter((x) => x.trade === "tree" && x.form === "claims-made").map((x) => x.premium));
  const std = q.before.claimsMade;
  const from = `from ${usd(floor)} a year (about ${monthly(floor)} a month) for $1M/$2M claims-made general liability with a higher deductible, or ${usd(std)} claims-made at the standard deductible`;
  const summary = `Tree service insurance costs ${from}, with no height limit, and cranes and bucket trucks are fine. Tree services have bound both prices with us. Since November 16, 2026 the most common quote is ${usd(q.since.claimsMade)} claims-made (occurrence: ${usd(q.since.occurrence)}), across ${n} tree services we quoted ${WINDOW} (data updated ${longDate(PRICE_DATA_UPDATED)}).${cmBind ? ` Tree services that bound claims-made with us pay a median ${usd(cmBind.median)} a year.` : ""}`;
  return {
    slug: "tree-service",
    key: "tree",
    noun: "tree services",
    title: `Tree Service Insurance Cost 2026: From ${whole(floor)}/yr | Cohesive`,
    metaDescription: `Tree service insurance cost in 2026: from ${usd(floor)}/yr claims-made (higher deductible), ${usd(std)} standard deductible, most common ${usd(q.since.claimsMade)}. No height limit, cranes and bucket trucks fine. Real quotes from ${n} tree services by state and revenue, arborist costs, fast quotes.`,
    heroH1: "Tree Service Insurance Cost in 2026: Real Quotes by State and Revenue",
    heroSub: `From about ${monthly(floor)}/mo: ${usd(floor)} a year for $1M/$2M claims-made general liability with a higher deductible, or ${usd(std)} at the standard deductible (about ${monthly(std)}/mo), for tree services and arborists, with no height limit; cranes and bucket trucks are fine. See what ${n} tree services were quoted, by state and by revenue, then get your own quote in minutes.`,
    summary,
    states,
    bands: b,
    bandNote: `Median and lowest $1M/$2M general liability quote by the gross receipts each quote was rated on, ${WINDOW}. "n" is the number of tree services quoted in that band; small bands are shown as quoted.`,
    stateNote: `Lowest and median $1M/$2M general liability quote in each state where we quoted at least five tree services, ${STATE_WINDOW}, cheapest quote per business and form; "n" is the number of tree services quoted in that form, and fewer than five is marked as a small sample. State is read from the insured address on each quote letter. Your state not listed? Your state page still has the local rules and a quote form.`,
    binds,
    costByCoverage: [
      { line: "General liability ($1M/$2M)", seen: `From ${usd(floor)} a year claims-made with a higher deductible (about ${monthly(floor)}/mo), ${usd(std)} at the standard deductible (about ${monthly(std)}/mo) (${n} tree services quoted, ${WINDOW})`, rated: "On gross receipts, the split between trimming, removal and stump work, working height, crane and utility work, and claims. Claims-made and occurrence are labelled separately." },
      lineCost("Workers' comp", LINE_QUOTES.tree_wc, "tree services", "Per $100 of payroll by class code (tree work is usually NCCI 0106, climbers and ground crew alike; office-only staff 8810), times your experience mod.", "Priced on payroll"),
      lineCost("Commercial auto", LINE_QUOTES.tree_auto, "tree services", "On the vehicles (bucket trucks, chip trucks, pickups, trailers), drivers and their records, garaging location and radius.", "Priced on vehicles and drivers"),
      lineCost("Tools and equipment (inland marine)", LINE_QUOTES.tree_im, "tree services", "On the value of the chippers, stump grinders, saws and gear you insure, scheduled or as a blanket limit, and the deductible. The spread follows the equipment value insured.", "Priced on equipment value"),
      lineCost("Umbrella", LINE_QUOTES.tree_umb, "tree services", "On the limit you add and the policies underneath it (general liability, auto, employer's liability).", "Priced on the limit and underlying policies"),
    ],
    costByCoverageNote: "Cheapest quote per business. A number is shown only where we quoted at least five tree services for that coverage; we never use other sites' figures. Workers' comp and equipment figures are from businesses whose names show they are tree companies.",
    wc: {
      h: "Workers' comp for tree services: class 0106 and how it is rated",
      paras: [
        "Tree work is classified as NCCI class 0106, Tree pruning, spraying, repairing, all operations and drivers, in the NCCI classification index the Ohio Bureau of Workers' Compensation publishes; stump removal by tree contractors falls under it too. The class covers all operations, so climbers and ground crew are normally rated in the same class; what changes the premium is how much payroll sits in it. Office staff who never go on a job site are usually rated as clerical office employees, class 8810, so send field and office payroll separately.",
        ...WC_COMMON,
        "We have not quoted enough tree service workers' comp policies to publish a figure, so we quote it on your payroll.",
      ],
      links: [WC_LINKS.ncci, WC_LINKS.texas, WC_LINKS.ohio, WC_LINKS.washington, WC_LINKS.northDakota, WC_LINKS.wyoming],
    },
    method: [
      `General liability: the cheapest $1M per occurrence / $2M aggregate quote per business and policy form for ${n} tree services we quoted ${WINDOW} (data updated ${longDate(PRICE_DATA_UPDATED)}). The ${usd(floor)} and ${usd(std)} prices are claims-made and were bound by tree services; claims-made and occurrence are labelled.`,
      `By state: ${STATE_WINDOW}, state from the insured address on each quote letter, low and median with counts.`,
      "Other coverages: cheapest quote per business, shown only with five or more businesses quoted.",
      "Carriers: several admitted and surplus lines carriers and programs that write tree work, reported in aggregate; we do not name a carrier per figure.",
    ],
    coverages: [
      { name: "General liability: claims-made vs occurrence", desc: `Claims-made covers claims made while the policy is active and is the cheaper form for tree work (${usd(q.since.claimsMade)} vs ${usd(q.since.occurrence)} on our most common quote). Occurrence covers anything that happened during the policy year, even if the claim comes later, with no tail to buy when you stop renewing. Some property managers and general contractors require occurrence.` },
      { name: "No height limit, cranes and bucket trucks", desc: `Our ${usd(q.since.claimsMade)} claims-made quote has no height limit, and cranes and bucket trucks are fine. Many tree policies restrict height or exclude crane work, so check the proposal for a height restriction, crane wording and work near power lines before you take a big removal.` },
      { name: "Workers' comp", desc: "Required in most states once you have employees. Tree trimming and removal is a high-hazard class, so workers' comp is often the largest line for a crew. Send payroll by role (climbers, ground crew, office) so the quote uses the right class." },
      { name: "Commercial auto", desc: "Covers bucket trucks, chip trucks, pickups and the trailers they tow. A personal auto policy usually will not pay a claim that happens on the job." },
      { name: "Inland marine (equipment)", desc: "Covers chippers, stump grinders, saws and climbing gear against theft and damage on site or in transit. It is priced on what the equipment is worth, separate from general liability." },
      { name: "Umbrella", desc: "Adds limits above general liability, auto and employer's liability. Municipal, utility and commercial contracts often ask for more than $1M, and an umbrella is usually the cheapest way to get there." },
    ],
    answers: [
      {
        id: "how-much-is-tree-service-insurance",
        h: "How much is tree service insurance?",
        p: `Tree service insurance costs ${from}, with no height limit; cranes and bucket trucks are fine. Our most common tree service quote since November 16, 2026 is ${usd(q.since.claimsMade)} claims-made, across ${n} tree services we quoted ${WINDOW}. Workers' comp, commercial auto and equipment coverage are priced separately.`,
      },
      {
        id: "tree-service-insurance-cost-per-month",
        h: "Tree service insurance cost per month",
        p: `From about ${monthly(floor)} a month: ${usd(floor)} a year for $1M/$2M claims-made general liability with a higher deductible, or about ${monthly(std)} a month (${usd(std)} a year) at the standard deductible. Our most common claims-made quote since November 16, 2026, ${usd(q.since.claimsMade)}, is about ${monthly(q.since.claimsMade)} a month. Occurrence, most commonly ${usd(q.since.occurrence)} a year, is about ${monthly(q.since.occurrence)} a month. These are annual premiums divided by 12; many carriers offer monthly installments, and a financed plan can cost more in total than paying in full.`,
      },
      {
        id: "arborist-insurance-cost",
        h: "Arborist insurance cost",
        p: `Arborists are rated as tree work, so the same prices apply: ${from}; the most common claims-made quote since November 16, 2026 is ${usd(q.since.claimsMade)}. Consulting-only arborists who never climb or cut can need professional liability as well, so tell us how much of your work is consulting, pruning and removal.`,
      },
      {
        id: "tree-removal-insurance",
        h: "Tree removal insurance",
        p: `Tree removal is quoted in the same tree service class as trimming, most commonly ${usd(q.since.claimsMade)} a year claims-made with no height limit; cranes and bucket trucks are fine. Many tree policies restrict height or exclude crane work, so check the proposal for height, crane and power line wording before a big removal. Your share of removals, working heights, crew and claims move the price.`,
      },
      {
        id: "tree-trimming-insurance",
        h: "Tree trimming insurance",
        p: `Tree trimming and pruning crews get the same general liability price as removal: most commonly ${usd(q.since.claimsMade)} a year for $1M/$2M claims-made, about ${monthly(q.since.claimsMade)} a month. Send your split between trimming, removal and stump grinding so the quote matches your work.`,
      },
    ],
    faqs: [
      {
        q: "How much does tree service insurance cost?",
        a: `Tree service insurance costs ${from}, with no height limit; cranes and bucket trucks are fine. The most common quote since November 16, 2026 is ${usd(q.since.claimsMade)} claims-made; occurrence is most commonly ${usd(q.since.occurrence)}. That is from ${n} tree services we quoted ${WINDOW}. Workers' comp, auto and equipment coverage are priced separately.`,
      },
      {
        q: "What is the average cost of tree service insurance?",
        a: `For tree services under $500K in gross receipts the most common claims-made general liability quote since November 16, 2026 is ${usd(q.since.claimsMade)}; from $500K to $1M the median was ${usd(b[2].cmMedian)}.${cmBind ? ` Tree services that bound claims-made with us pay a median ${usd(cmBind.median)} a year (${cmBind.count} policies).` : ""} In our earlier study of ${study.businesses} tree services, other carriers' median quote for the same businesses was ${whole(study.otherCarrierMedian)}.`,
      },
      {
        q: "How much does arborist insurance cost?",
        a: `Arborists are rated as tree work, so the same prices apply: ${usd(q.since.claimsMade)} a year for $1M/$2M claims-made general liability, the most common quote since November 16, 2026. Consulting-only arborists who never climb or cut can need professional liability as well. Tell us how much of your work is consulting, pruning and removal.`,
      },
      {
        q: "How much is tree trimming insurance?",
        a: `Tree trimming is quoted in the same tree-service class as removal, so trimming crews see the same price: most commonly ${usd(q.since.claimsMade)} a year claims-made. Your share of removals, working heights, crane and utility work, crew and claims move the quote.`,
      },
      {
        q: "What is the cheapest tree service insurance?",
        a: `The cheapest tree service general liability we have placed is ${usd(floor)} a year for $1M/$2M claims-made with a higher deductible, and ${usd(std)} at the standard deductible, with no height limit. Our most common quote since November 16, 2026 is ${usd(q.since.claimsMade)} claims-made. No single carrier is cheapest for every crew, so we compare several that write tree work on the same application, and check height and crane terms, not just the premium.`,
      },
      {
        q: "How much is tree service insurance per month?",
        a: `From about ${monthly(floor)} a month for $1M/$2M claims-made general liability with a higher deductible (${usd(floor)} a year), or about ${monthly(std)} a month at the standard deductible (${usd(std)} a year), no height limit. The most common claims-made quote since November 16, 2026 is about ${monthly(q.since.claimsMade)} a month (${usd(q.since.claimsMade)} a year). Occurrence is about ${monthly(q.since.occurrence)} a month (${usd(q.since.occurrence)} a year). Workers' comp, auto and equipment coverage are extra.`,
      },
      {
        q: "Do I need separate tree removal insurance?",
        a: `No. Removal is quoted in the same tree service general liability class as trimming, most commonly ${usd(q.since.claimsMade)} a year claims-made with no height limit, and cranes and bucket trucks are fine. Check any proposal for height, crane and power line restrictions before you take removal work.`,
      },
      {
        q: "How do I get tree service insurance quotes?",
        a: "Fill in the short form on this page or call us. We need your gross receipts, the split between trimming, removal and stump grinding, maximum working height, crane or bucket truck use, payroll if you have employees, and claims. We compare several carriers that write tree work and send you the quotes, usually the same day.",
      },
      {
        q: "Does tree service insurance cost more in some states?",
        a: (() => {
          const lowSame = states.filter((s) => s.cmLow === std).length;
          const meds = states.filter((s) => s.cmN >= 5 && s.cmMedian != null).map((s) => s.cmMedian as number);
          return `For small tree services, barely. The lowest standard-deductible claims-made quote was the same ${usd(std)} in ${lowSame} of the ${states.length} states in the table on this page${meds.length ? `, and the median claims-made quote ranged from ${usd(Math.min(...meds))} to ${usd(Math.max(...meds))} across the ${meds.length} states with at least five claims-made quotes` : ""}. Receipts, removal work and claims move the price far more than the state. Workers' comp rates do vary by state.`;
        })(),
      },
      {
        q: "Does tree service insurance cover work near power lines?",
        a: "It depends on the policy. Many tree general liability policies exclude or limit work within a set distance of energized lines, and utility line clearance is often rated separately or written only by certain carriers. Tell us if you do any utility or line-clearance work, or storm work near lines, so the quote covers it; then check the proposal for power line wording before you take the job.",
      },
      {
        q: "Are chippers and bucket trucks covered?",
        a: "Not by general liability. Bucket trucks, chip trucks and the pickups that tow chippers need commercial auto, which covers driving and the vehicle. The chipper, stump grinder and other equipment are covered for theft and damage under inland marine (tools and equipment). Ask that the auto policy lists every truck and trailer, and that the equipment schedule or blanket limit matches what your gear is worth.",
      },
      {
        q: "Does a landscaping policy cover tree work?",
        a: "Usually not beyond small trimming. Landscaping policies are rated for mowing and planting and commonly limit tree work by height or exclude removal, climbing and crane work. If you take tree removals or climb, get a policy rated for tree work so a claim isn't refused for being outside your classification.",
      },
      {
        q: "Do TCIA, ISA or OSHA credentials lower tree service insurance?",
        a: "They can help. ISA arborist certification, TCIA accreditation and OSHA safety training show a carrier that your crew is trained, which can help with underwriting and pricing, especially on workers' comp and larger removals. Include them with your application. We don't yet have enough of our own quotes to say by how much.",
      },
    ],
    replaces: /^(How much (does|is) tree(-| )service insurance cost\??|How much does tree trimming insurance cost\??|Who offers the lowest insurance rates for a small tree trimming business\??)$/i,
  };
}

// Built on first use (not at import) so this module can sit beside the contractor/state builders without an
// import-order dependency.
const built: Partial<Record<HubSlug, TradeHub>> = {};
export function tradeHub(slug: HubSlug): TradeHub {
  return (built[slug] ??= slug === "roofer" ? roofHub() : treeHub());
}

// The national page content with the hub's title, meta, H1, hero, coverages and head-query FAQs (first, replacing
// older questions with the same intent). Everything else on the page is kept.
export function withHub(content: PageContent, slug: string): PageContent {
  if (!isHubSlug(slug)) return content;
  const hub = tradeHub(slug);
  const asked = new Set(hub.faqs.map((f) => f.q.toLowerCase()));
  return {
    ...content,
    title: hub.title,
    metaDescription: hub.metaDescription,
    heroH1: hub.heroH1,
    heroSub: hub.heroSub,
    coverages: hub.coverages,
    // The lead quote ($1,795.09 roofing occurrence, $1,371.18 tree claims-made since 2026-12-16) has also been bound in that
    // form (PRICE_BINDS, Oct 20 to Nov 25, 2026; tree $1,371.18 also bound in Dec), so the hub never calls it "not a bound policy".
    costRows: content.costRows.map((r) => ({ ...r, note: r.note.replace("A quote, not a bound policy.", `${hub.noun[0].toUpperCase()}${hub.noun.slice(1)} have also bound ${slug === "roofer" ? "occurrence" : "claims-made"} general liability with us at this price.`) })),
    costDisclaimer: content.costDisclaimer?.replace("(a real quote, not a bound policy)", `(a real quote; ${hub.noun} have also bound at this price)`),
    faqs: [...hub.faqs, ...content.faqs.filter((f) => !hub.replaces.test(f.q.trim()) && !asked.has(f.q.toLowerCase()))],
  };
}
