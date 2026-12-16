// Bar insurance pages: /insurance/bar, /insurance/bar/{state}, /insurance/bar/{state}/{city}
// (Kevin 2026-12-16: build the bar SEO pages and highlight liquor liability prices).
//
// A bar is not a restaurant with drinks. Alcohol is most of the sales, so liquor liability is the core
// coverage, and fights, security, ID checks, late hours and entertainment drive the underwriting.
// These builders therefore never use the restaurant price lines (restaurant-prices.ts) or the
// restaurant state quotes (restaurant-states.ts): every dollar figure on a bar page is a bar bind below.
//
// Price rules, as for restaurants:
//   1. Every figure is a BOUND policy, and the page says so.
//   2. The line of business is named: liquor liability is never shown as general liability.
//   3. Business descriptions only. Never a client name and never a state: these lines render on every
//      bar state and city page.
// State facts reuse the researched liquor facts (data.ts liquorFact, restaurant-states.ts). Nothing here
// names a dram shop statute or states carrier eligibility.
import type { Fact, PageContent } from "./data";
import { getState } from "./data";
import { extraLiquorFact, extraWcFact } from "./restaurant-states";
import type { RestaurantCity } from "./restaurant-cities";
import { fitTitle, usd } from "./restaurant-prices";
import { STATE_CODES } from "@/lib/licenses";
import type { RestaurantTypeState } from "./restaurant-types";

export const BAR_UPDATED = "2026-12-16";
export const BAR_PRICES_AS_OF = "2026-12-16";

export type BarBind = { usd: number; business: string; sales?: string };

// Lowest first. Approved by Kevin 2026-12-16 ("if it's high revenue give the revenue"). Sales are the
// insured's approximate yearly figures from the application, worded "about".
export const BAR_LIQUOR_BINDS: BarBind[] = [
  { usd: 626, business: "a bar and grill", sales: "about $56,000 in yearly alcohol sales (about $375,000 total sales)" },
  { usd: 850, business: "a bar", sales: "about $231,000 in yearly alcohol sales (about $288,000 total sales, 80% alcohol)" },
  { usd: 1120, business: "a cigar bar and lounge", sales: "about $130,000 in yearly alcohol sales" },
  { usd: 3093, business: "a wine bar and lounge", sales: "about $225,000 in yearly alcohol sales (about $375,000 total sales)" },
];
export const BAR_GL_BINDS: BarBind[] = [
  { usd: 550, business: "a tavern" },
  { usd: 743, business: "a tavern" },
];
// Every dollar figure a bar page may show: premiums plus the approved sales figures.
export const BAR_PRICE_FIGURES = [...BAR_LIQUOR_BINDS, ...BAR_GL_BINDS].map((b) => usd(b.usd));
export const BAR_SALES_FIGURES = ["$56,000", "$375,000", "$231,000", "$288,000", "$130,000", "$225,000"];

const LIQUOR_FLOOR = BAR_LIQUOR_BINDS[0];
const HIGH_VOLUME = BAR_LIQUOR_BINDS[1];
const LIQUOR_TOP = BAR_LIQUOR_BINDS[BAR_LIQUOR_BINDS.length - 1];
const [GL_LOW, GL_HIGH] = BAR_GL_BINDS;
const TITLE_TAG = `Liquor Liability Bound from ${usd(LIQUOR_FLOOR.usd)}/yr`;
const SHORT_TAG = `Liquor Bound from ${usd(LIQUOR_FLOOR.usd)}/yr`;

// First visible paragraph: the answer to "how much does bar insurance cost", with the real numbers.
export const BAR_PRICE_LEAD =
  `Liquor liability we have bound for bars starts at ${usd(LIQUOR_FLOOR.usd)}/yr, for ${LIQUOR_FLOOR.business} with about $56,000 in yearly alcohol sales. ` +
  `A bar doing about $288,000 a year, 80% of it alcohol, pays ${usd(HIGH_VOLUME.usd)}/yr. ` +
  `General liability we have bound for taverns runs ${usd(GL_LOW.usd)} to ${usd(GL_HIGH.usd)} a year.`;

export function barCostAnswer(): string {
  return `${BAR_PRICE_LEAD} Liquor liability is usually bought separately from general liability, so most bars carry both. ` +
    "Your price depends mostly on how much of your sales are alcohol, how late you stay open, your security, whether assault and battery is covered, and your claims.";
}

export const BAR_PRICE_DISCLAIMER =
  `These are premiums we have actually bound for bars and taverns, as of ${BAR_PRICES_AS_OF}, each labelled by line of business. ` +
  "They are not specific to any state. Your price depends on your alcohol share, hours, security, entertainment, " +
  "coverage choices, limits, location, and claims. They are not an offer of insurance.";

const BAR_PRICE_EXAMPLES: NonNullable<PageContent["priceExamples"]> = {
  heading: "Liquor liability prices we've bound",
  table: false,
  items: [
    ...BAR_LIQUOR_BINDS.map((b) => ({
      business: b.business,
      price: `${usd(b.usd)}/yr`,
      sentence: `${usd(b.usd)}/yr liquor liability: ${b.business}${b.sales ? `, ${b.sales}` : ""}.`,
    })),
    {
      business: "two taverns",
      price: `${usd(GL_LOW.usd)}/yr`,
      sentence: `${usd(GL_LOW.usd)}/yr and ${usd(GL_HIGH.usd)}/yr general liability: two taverns.`,
    },
  ],
  note: "Real bound policies, not estimates. Each figure is the yearly premium for the line of business named; sales are approximate.",
};

const listAnd = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

const BAR_COST_ROWS: PageContent["costRows"] = [
  {
    coverage: "Liquor liability (bound)",
    range: `from ${usd(LIQUOR_FLOOR.usd)}/yr`,
    note: `Our lowest bound bar liquor liability, for ${LIQUOR_FLOOR.business}. We have also bound ${listAnd(BAR_LIQUOR_BINDS.slice(1).map((b) => `${usd(b.usd)}/yr for ${b.business}`))}.`,
  },
  {
    coverage: "General liability (bound)",
    range: `from ${usd(GL_LOW.usd)}/yr`,
    note: `Our lowest bound bar general liability, for ${GL_LOW.business}. Another tavern we bound pays ${usd(GL_HIGH.usd)}/yr.`,
  },
  {
    coverage: "Assault and battery",
    range: "Ask",
    note: "Many bar policies exclude fights or cap them at a low limit. Ask whether it is included and at what limit.",
  },
  {
    coverage: "Property, workers' comp, and umbrella",
    range: "Priced separately",
    note: "Each is priced on its own exposure: build-out and stock values, payroll, and the limits your lease asks for.",
  },
];

const BAR_DRIVERS = [
  "Alcohol as a share of total sales. A bar that is mostly drinks is priced differently from a restaurant that serves some",
  "Closing time and late-night hours",
  "Security staff, door and ID checks, cameras, and incident logs",
  "Server training and how staff cut off a guest who has had too much",
  "Live music, DJs, dancing, private events, and capacity",
  "Whether assault and battery is covered, and at what limit",
  "Pool tables, darts, games, and how much food you serve",
  "Claims history, especially fights, falls, and liquor claims",
  "Build-out, bar equipment, and stock values for property",
];

const BAR_COVERAGES: PageContent["coverages"] = [
  {
    name: "Liquor liability",
    desc: "The core coverage for a bar. It answers claims that you served someone who then hurt another person. Many states let injured third parties sue the business that over-served, and general liability usually excludes those claims.",
  },
  {
    name: "Assault and battery",
    desc: "Fights are one of the most common bar claims, and many bar policies exclude assault and battery or cap it at a low limit. Ask whether it is included, at what limit, and whether it covers claims about your staff or security.",
  },
  {
    name: "Security and bouncers",
    desc: "Tell the insurer if you have door staff or hire a security company. Ask how claims involving your security staff are handled, and whether a contracted security company carries its own insurance.",
  },
  {
    name: "Entertainment, dancing, and games",
    desc: "Live music, DJs, a dance floor, pool tables, and darts each change the review. Describe the nights, the crowd size, and who runs the event.",
  },
  {
    name: "Cigar lounges and smoking",
    desc: "If guests smoke cigars indoors or on a patio, say so. Smoke, ventilation, ashtrays, and humidor stock are reviewed for both liability and property.",
  },
  {
    name: "General liability",
    desc: "Slips, falls, and guest injuries on the premises, plus damage to the space you rent. Your lease will usually name the limits and ask for your landlord on the certificate.",
  },
  {
    name: "Property and business income",
    desc: "Build-out, coolers, draft systems, TVs and sound, liquor stock, and lost income after a covered loss. Compare valuation, deductibles, and how long income is paid.",
  },
];

const BAR_QUESTIONS = [
  "What share of sales is alcohol, and what share is food?",
  "What time do you close on weekends?",
  "Do you check IDs at the door, and who does it?",
  "Do you have security staff, and are they employees or a contracted company?",
  "Are servers trained, and is it documented?",
  "Live music, DJs, dancing, or a cover charge?",
  "Pool tables, darts, or other games?",
  "Any fights, injuries, or liquor claims in the last five years?",
];

function questionsFact(where?: string): Fact {
  return { title: `What an underwriter will ask a bar${where ? ` in ${where}` : ""}`, body: BAR_QUESTIONS.join(" ") };
}

const BAR_FAQS = (where?: string): PageContent["faqs"] => [
  {
    q: "Is liquor liability separate from general liability?",
    a: "Usually. Most general liability policies exclude claims that come from selling or serving alcohol, so a bar buys liquor liability as its own policy or as a separate part of a package. Each is priced on its own. " +
      `General liability we have bound for taverns is ${usd(GL_LOW.usd)} and ${usd(GL_HIGH.usd)} a year, and liquor liability we have bound for bars starts at ${usd(LIQUOR_FLOOR.usd)} a year.`,
  },
  {
    q: "What makes liquor liability cost more for a bar?",
    a: "Mostly the share of sales that is alcohol. Late closing, dancing and live music, weak ID checks or security, and past claims push it up too. Asking for assault and battery coverage, or a higher limit on it, adds cost. " +
      `The liquor liability we have bound for bars ranges from ${usd(LIQUOR_FLOOR.usd)} to ${usd(LIQUOR_TOP.usd)} a year.`,
  },
  {
    q: "Does bar insurance cover fights?",
    a: "Only if assault and battery is covered. Many bar policies exclude it or cap it at a low limit. Ask whether it is included, what the limit is, and whether claims about your staff or security are covered before you buy.",
  },
  {
    q: "Do server training and security help?",
    a: "They help the application. Underwriters ask about server training, ID checks, security staff, cameras, and incident logs, and documented practices show a well-run bar. Check whether your state has a responsible server program.",
  },
  {
    q: `What information should a bar${where ? ` in ${where}` : ""} gather for a quote?`,
    a: "Your current policy if you have one, loss runs, total sales and the alcohol share, hours, capacity, square footage, security and ID practices, server training, entertainment, the food menu, property values, lease requirements, and the date you need coverage to start.",
  },
];

function barTitle(subjects: string[]): string {
  return fitTitle([
    ...subjects.map((s) => `${s}: ${TITLE_TAG}`),
    ...subjects.map((s) => `${s}: ${SHORT_TAG}`),
    ...subjects,
  ]);
}

function barMeta(lead: string, tails: string[] = []): string {
  const priced = `${lead}: liquor liability we've bound starts at ${usd(LIQUOR_FLOOR.usd)}/yr for ${LIQUOR_FLOOR.business}.`;
  const gl = ` Tavern general liability bound at ${usd(GL_LOW.usd)}/yr.`;
  const candidates = [...tails.map((t) => `${priced}${gl} ${t}`), `${priced}${gl}`, priced];
  return candidates.find((c) => c.length <= 155) ?? priced;
}

export const BAR_ALSO_COVERS = "For bars, taverns, pubs, lounges, cocktail bars, wine bars, and cigar lounges.";

export function buildBarNational(): PageContent {
  return {
    title: barTitle(["Bar Insurance"]),
    metaDescription: barMeta("Bar insurance", ["What drives the price and how to get a quote."]),
    heroH1: "Bar insurance",
    heroSub: BAR_PRICE_LEAD,
    alsoCovers: BAR_ALSO_COVERS,
    reviewedOn: BAR_UPDATED,
    costNarrative: [
      barCostAnswer(),
      "A bar quote starts with the real operation: alcohol and food sales, hours, capacity, security and ID checks, server training, entertainment, and any smoking on site. Describe it plainly, because a bar written as a restaurant can leave its biggest risks uncovered.",
    ],
    priceExamples: BAR_PRICE_EXAMPLES,
    costRows: BAR_COST_ROWS,
    costDisclaimer: BAR_PRICE_DISCLAIMER,
    priceDrivers: BAR_DRIVERS,
    coverages: BAR_COVERAGES,
    stateFacts: [
      {
        title: "Describe the bar, not just the category",
        body: "Tell the underwriter what share of sales is alcohol, your closing time, whether you have door staff, how you check IDs, how servers are trained, and what happens on busy nights: bands, DJs, dancing, games, or private events.",
      },
      questionsFact(),
    ],
    faqs: [{ q: "How much does bar insurance cost?", a: barCostAnswer() }, ...BAR_FAQS()],
  };
}

function barWcFact(stateSlug: string, stateName: string): Fact[] {
  const state = getState(stateSlug);
  if (!state) return extraWcFact(stateSlug, stateName);
  return [{
    title: `Check the employee rule in ${state.name}`,
    body: state.slug === "texas"
      ? "Texas does not require most private employers to carry workers' compensation, but non-subscribers have notice and reporting duties and give up important lawsuit defenses. Bartenders, servers, and door staff all count as employees."
      : `${state.name} generally requires workers' compensation ${state.wcWhen}. Bartenders, servers, barbacks, and door staff all count, including part-time staff.`,
  }];
}

function barLiquorFacts(stateSlug: string, stateName: string): Fact[] {
  const profile = getState(stateSlug);
  const own = profile ? [profile.liquorFact] : extraLiquorFact(stateSlug, stateName);
  return [
    ...own,
    {
      title: `Your ${stateName} liquor license sets the house rules`,
      body: "The license and local rules set your hours, who may serve, and how IDs are checked. An insurer will ask how you follow them. Many states let injured third parties sue the business that over-served, so keep server training and ID-check records where you can find them.",
    },
  ];
}

export function buildBarState(state: RestaurantTypeState): PageContent {
  const base = buildBarNational();
  const abbr = STATE_CODES[state.name] ?? state.name;
  return {
    ...base,
    title: barTitle([`${state.name} Bar Insurance`, `Bar Insurance in ${abbr}`]),
    metaDescription: barMeta(`${state.name} bar insurance`, [`What ${state.name} underwriters ask.`]),
    heroH1: `Bar insurance in ${state.name}`,
    heroSub: BAR_PRICE_LEAD,
    stateFacts: [
      ...barLiquorFacts(state.slug, state.name),
      {
        title: `Serving food in ${state.name}`,
        body: `If the bar serves food, the food rules apply too. ${state.food.note}`,
        source: { label: state.food.label, href: state.food.href },
      },
      questionsFact(state.name),
      ...barWcFact(state.slug, state.name),
    ],
    faqs: [
      { q: `How much does bar insurance cost in ${state.name}?`, a: barCostAnswer() },
      ...BAR_FAQS(state.name),
    ],
  };
}

export function buildBarCity(state: RestaurantTypeState, city: RestaurantCity): PageContent {
  const base = buildBarState(state);
  const abbr = STATE_CODES[state.name] ?? "";
  return {
    ...base,
    title: barTitle([`${city.name} Bar Insurance`, `Bar Insurance in ${city.name}, ${abbr}`, `${city.name}, ${abbr} Bar Insurance`]),
    metaDescription: barMeta(`${city.name}, ${abbr} bar insurance`, [`Who permits food service in ${city.name}.`]),
    heroH1: `Bar insurance in ${city.name}`,
    heroSub: BAR_PRICE_LEAD,
    // City facts only; liquor, workers' comp and state food rules live on the state page (same split as
    // the restaurant city pages).
    stateFacts: [
      { title: `Who issues food permits in ${city.name}`, body: `If your bar serves food: ${city.fact}`, source: city.authority },
      { title: `Opening or renewing in ${city.name}`, body: city.checklist.join(" "), source: city.local ?? city.authority },
      questionsFact(city.name),
      {
        title: `${state.name} rules that also apply`,
        body: `Liquor licensing, workers' comp, and the state food code are set at the ${state.name} level. See the ${state.name} bar insurance page for those.`,
      },
    ],
    faqs: [
      { q: `How much does bar insurance cost in ${city.name}?`, a: barCostAnswer() },
      { q: `Who issues food permits in ${city.name}?`, a: city.fact },
      ...BAR_FAQS(city.name),
    ],
  };
}

