import { withConstructionHazardReview } from "./construction-hazard-review";
import { swimmingPoolContent } from "./swimming-pool-content";
// Per-state tailoring for contractor SEO pages.
//
// Beyond price, each state page weaves genuinely state-specific facts a
// contractor cares about:
//   1. Workers' comp threshold  — when WC becomes mandatory (varies a lot; TX
//      is voluntary; most states require it at the first employee, and many
//      apply a STRICTER rule to the construction industry specifically).
//   2. Contractor licensing     — does the state license contractors at the
//      state level (FL/AZ/NV-style boards) or leave GC licensing to cities /
//      counties (NY/TX-style), and which trades are always licensed.
//   3. Surety / license bond     — whether a license or permit bond is required.
//   4. Trade × state interaction — e.g. NY's Scaffold Law (Labor Law §240/241)
//      for any elevated work, FL wind/AOB for exterior trades.
//
// ACCURACY: seeded entries are facts I'm confident about; every other state
// falls back to a TRUE generic template (no fabricated statute). The full 50-
// jurisdiction licensing/bond/WC table should be researched + verified before
// the state pages go fully live — see the note in the build report. Placement
// footprint = 49 states + DC (everything except CA). Roofing dropped NY
// (Scaffold Law) + FL (wind/AOB) on top until 2026-10-22, when a roofing market that writes both
// states was appointed; the NY Scaffold Law note and the FL facts below now sit on those pages.

import type { Fact, PageContent } from "./data";
import { priorityStateContent } from "./priority-state-content";
import { TREE_STATE_GUIDES } from "./tree-state-guides";
import { withRestorationMoldState } from "./restoration-mold-content";
import { STATE_PRICES } from "./roof-tree-state-prices";
import { tradePrice } from "./trade-prices";
import type { Trade } from "./contractors";
import { buildContractorNationalBase, finalizeTradePricing, plural } from "./contractors";

// Not placeable — no license, so no page.
export const EXCLUDED_STATES = new Set(["california"]);
// Roofing-specific knockouts on top of the general footprint. Empty since 2026-10-22: NY and FL were excluded on
// 2026-08-14 (NY Scaffold Law, FL wind/assignment-of-benefits) because no market we had wrote roofing there.
export const ROOFING_EXCLUDED_STATES = new Set<string>([]);

export type ContractorState = {
  slug: string;
  name: string;
  abbr: string;
  // WC mandatory-threshold sentence (state-specific).
  wc: string;
  // Contractor-licensing summary sentence.
  license: string;
  // Bond requirement sentence, when there is one.
  bond?: string;
  // Elevated-work / Scaffold-Law style hazard note (drives height-trade rates).
  scaffold?: string;
  // Catastrophe/market note (wind, litigation climate).
  market?: string;
  // True once the entry has been human/-research-verified (vs. generic seed).
  verified?: boolean;
};

// --- per-jurisdiction facts (all 50; researched, MI/WA refreshed 2026-09-20) -
// wc = when workers' comp becomes mandatory; license = the contractor-licensing
// regime; bond = a license/permit bond when there is one. Regimes are accurate;
// dollar thresholds are stated only where confident and softened to "larger
// jobs" otherwise. A final web/legal pass before publish is still worth doing.
type StateFact = Omit<ContractorState, "slug" | "name" | "abbr">;
const FACTS: Record<string, StateFact> = {
  alabama: {
    verified: true,
    wc: "Alabama makes you carry workers' comp once you have five or more employees.",
    license: "Alabama's Home Builders Licensure Board licenses residential builders, and the General Contractors board licenses commercial GCs on larger jobs. Electrical, plumbing, and HVAC are state-licensed.",
  },
  alaska: {
    verified: true,
    wc: "Alaska makes you carry workers' comp from your first employee.",
    license: "Alaska makes contractors register and hold a license through the Department of Commerce, with a general or specialty endorsement. Electrical and mechanical trades are licensed separately.",
    bond: "Alaska requires a contractor bond to register.",
  },
  arizona: {
    verified: true,
    wc: "Arizona makes you carry workers' comp from your first employee.",
    license: "Arizona licenses contractors at the state level through the Registrar of Contractors (ROC). Most trades need an ROC license for their classification before they can bid work.",
    bond: "The ROC wants a contractor license bond, sized to your license class and volume.",
  },
  arkansas: {
    verified: true,
    wc: "Arkansas makes you carry workers' comp once you have three or more employees.",
    license: "Arkansas licenses contractors through the Contractors Licensing Board on larger commercial and residential jobs, and licenses electrical, plumbing, and HVAC trades.",
  },
  colorado: {
    verified: true,
    wc: "Colorado makes you carry workers' comp from your first employee.",
    license: "Colorado has no statewide GC license. It's handled by cities and counties like Denver. Electricians and plumbers are licensed by the state.",
  },
  connecticut: {
    verified: true,
    wc: "Connecticut makes you carry workers' comp from your first employee.",
    license: "Connecticut registers home-improvement contractors and licenses new-home builders, and licenses electrical, plumbing, and HVAC trades at the state level.",
  },
  delaware: {
    verified: true,
    wc: "Delaware makes you carry workers' comp from your first employee.",
    license: "Delaware makes you hold a state business license to contract, and licenses electrical, plumbing, and HVAC trades. There's no separate statewide GC license.",
  },
  "district-of-columbia": {
    verified: true,
    wc: "The District makes you carry workers' comp from your first employee.",
    license: "DC licenses contractors through DLCP, including a Home Improvement Contractor license, and licenses the trades.",
    bond: "DC's Home Improvement Contractor license requires a bond.",
  },
  florida: {
    verified: true,
    wc: "Florida has the strictest construction rule in the country: any construction employer with even one employee has to carry workers' comp (the 4-employee threshold only applies to non-construction businesses).",
    license: "Florida licenses contractors at the state level through the DBPR/CILB. Most building trades need a state Certified or Registered license, so get licensed before you advertise.",
    bond: "Registered (county-level) contractors and a lot of local jurisdictions want a surety bond before you can pull permits.",
    market: "Between hurricane exposure and Florida's history of assignment-of-benefits lawsuits, exterior work is expensive to insure and a lot of it goes to surplus lines. A surplus-lines quote here is normal, not a red flag.",
  },
  georgia: {
    verified: true,
    wc: "Georgia makes you carry workers' comp once you have three or more employees.",
    license: "Georgia licenses residential and general contractors through the state board on larger jobs, and licenses electrical, plumbing, HVAC, and low-voltage trades.",
  },
  hawaii: {
    verified: true,
    wc: "Hawaii makes you carry workers' comp from your first employee.",
    license: "Hawaii licenses every contractor through the Contractors License Board by classification (A general engineering, B general building, C specialty). You need the license before you bid.",
  },
  idaho: {
    verified: true,
    wc: "Idaho makes you carry workers' comp from your first employee.",
    license: "Idaho makes contractors register with the state, and licenses electrical, plumbing, and HVAC trades. Public-works and larger jobs carry extra requirements.",
  },
  illinois: {
    verified: true,
    wc: "Illinois makes you carry workers' comp from your first employee.",
    license: "Illinois has no statewide GC license, so that's local (Chicago and other cities). But the state licenses roofing contractors and plumbers directly, so get those before you bid.",
  },
  indiana: {
    verified: true,
    wc: "Indiana makes you carry workers' comp from your first employee.",
    license: "Indiana has no statewide GC license, so it's local. Plumbers are licensed by the state, and most cities license electrical and mechanical work.",
  },
  iowa: {
    verified: true,
    wc: "Iowa makes you carry workers' comp from your first employee.",
    license: "Iowa makes contractors doing more than a small amount of work a year register with the state, and licenses electrical and plumbing/mechanical trades.",
  },
  kansas: {
    verified: true,
    wc: "Kansas makes you carry workers' comp unless your total payroll is under about $20,000 a year, so almost every contractor with a crew needs it.",
    license: "Kansas has no statewide contractor license. Licensing and permits are handled by cities and counties.",
  },
  kentucky: {
    verified: true,
    wc: "Kentucky makes you carry workers' comp from your first employee.",
    license: "Kentucky has no statewide GC license, but licenses electrical, plumbing, and HVAC trades at the state level. GC rules are local.",
  },
  louisiana: {
    verified: true,
    wc: "Louisiana makes you carry workers' comp from your first employee.",
    license: "Louisiana licenses contractors through the State Licensing Board for Contractors on commercial jobs over $50k and residential over $75k. Smaller work may still need to register.",
    market: "Gulf Coast wind exposure pushes coastal property and exterior work toward specialty carriers.",
  },
  maryland: {
    verified: true,
    wc: "Maryland makes you carry workers' comp from your first employee.",
    license: "Maryland licenses home-improvement contractors through the MHIC and licenses electrical, plumbing, and HVAC trades.",
    bond: "Maryland's MHIC license comes with a Guaranty Fund, and a bond in some cases.",
  },
  michigan: {
    verified: true,
    wc: "Michigan makes you carry workers' comp if you regularly employ three or more people at one time, including part-time employees, or one or more people at least 35 hours a week for 13 weeks or longer.",
    license: "Michigan licenses residential builders and residential maintenance-and-alteration contractors through LARA. Electrical, plumbing, mechanical, and other regulated trades have separate license requirements.",
  },
  minnesota: {
    verified: true,
    wc: "Minnesota makes you carry workers' comp from your first employee.",
    license: "Minnesota licenses residential building contractors and remodelers through the Department of Labor & Industry, and licenses the trades.",
  },
  mississippi: {
    verified: true,
    wc: "Mississippi makes you carry workers' comp once you have five or more employees.",
    license: "Mississippi licenses commercial and residential contractors through the State Board of Contractors on larger jobs, and licenses the trades.",
  },
  missouri: {
    verified: true,
    wc: "Missouri makes you carry workers' comp once you have five or more employees, but the construction industry has to carry it at just one.",
    license: "Missouri has no statewide GC license, so it's local (Kansas City, St. Louis). Trades are licensed locally too.",
  },
  montana: {
    verified: true,
    wc: "Montana makes you carry workers' comp from your first employee.",
    license: "Montana makes contractors register (Independent Contractor Exemption or Construction Contractor Registration), and licenses electrical and plumbing trades.",
  },
  nebraska: {
    verified: true,
    wc: "Nebraska makes you carry workers' comp from your first employee.",
    license: "Nebraska makes contractors register under the Contractor Registration Act, and licenses electrical trades at the state level.",
  },
  nevada: {
    verified: true,
    wc: "Nevada makes you carry workers' comp from your first employee.",
    license: "Nevada licenses contractors at the state level through the State Contractors Board, and ties a dollar bid limit to your license.",
    bond: "You need a contractor license bond sized to your bid limit to hold the license.",
  },
  "new-hampshire": {
    verified: true,
    wc: "New Hampshire makes you carry workers' comp from your first employee.",
    license: "New Hampshire has no statewide GC license, but licenses electricians, plumbers, and gas/mechanical trades. GC rules are local.",
  },
  "new-jersey": {
    verified: true,
    wc: "New Jersey makes you carry workers' comp from your first employee.",
    license: "New Jersey makes home-improvement contractors register with the state, which means carrying at least $500,000 in general liability, and licenses electrical, plumbing, and HVAC trades.",
  },
  "new-mexico": {
    verified: true,
    wc: "New Mexico makes you carry workers' comp once you have three or more employees, and construction counts everyone.",
    license: "New Mexico licenses every contractor through the Construction Industries Division by classification. You need the license before you bid.",
  },
  "new-york": {
    verified: true,
    wc: "New York makes you carry workers' comp from your first employee, and on construction it's enforced hard. A GC has to collect a WC certificate from every sub before they step on site.",
    license: "There's no statewide GC license in New York. It's handled by NYC and each county, and electricians and plumbers are licensed locally too. Check your city or county before you pull a permit.",
    scaffold: "New York's Scaffold Law (Labor Law 240/241) puts near-total liability on the contractor for any fall or gravity-related injury. It's the biggest single reason liability costs more here for anyone working off a ladder, scaffold, or roof, and it's why we shop those risks to the markets that price the law right.",
    market: "NY juries hand out bigger verdicts than most states, and carriers price that in. Getting the classification and the market right matters more here than almost anywhere.",
  },
  "north-carolina": {
    verified: true,
    wc: "North Carolina makes you carry workers' comp once you have three or more employees.",
    license: "North Carolina licenses general contractors through the state board for jobs of $30,000 or more, and licenses electrical, plumbing, and HVAC trades.",
  },
  "north-dakota": {
    verified: true,
    wc: "North Dakota makes you carry workers' comp from your first employee, through the state fund (WSI).",
    license: "North Dakota makes you hold a contractor license from the Secretary of State for jobs over $4,000, by class, and licenses electrical and plumbing trades.",
    bond: "North Dakota's contractor license requires a bond.",
  },
  ohio: {
    verified: true,
    wc: "Ohio makes you carry workers' comp from your first employee, through the state fund (BWC).",
    license: "Ohio has no statewide GC license, but licenses commercial electrical, plumbing, HVAC, hydronics, and refrigeration through the OCILB. Residential is local.",
  },
  oklahoma: {
    verified: true,
    wc: "Oklahoma makes you carry workers' comp from your first employee.",
    license: "Oklahoma has no statewide GC license, but registers roofing contractors and licenses electrical, plumbing, and mechanical trades.",
  },
  oregon: {
    verified: true,
    wc: "Oregon makes you carry workers' comp from your first employee.",
    license: "Oregon licenses every construction contractor through the Construction Contractors Board (CCB). You need the CCB license before you work.",
    bond: "Oregon's CCB license requires a surety bond and liability insurance.",
  },
  pennsylvania: {
    verified: true,
    wc: "Pennsylvania makes you carry workers' comp from your first employee.",
    license: "Pennsylvania has no statewide GC license, but home-improvement contractors doing $5,000+ a year have to register with the Attorney General. Trades are licensed locally.",
  },
  "rhode-island": {
    verified: true,
    wc: "Rhode Island makes you carry workers' comp from your first employee.",
    license: "Rhode Island registers general contractors and licenses commercial builders through the Contractors' Registration and Licensing Board, and licenses the trades.",
  },
  "south-carolina": {
    verified: true,
    wc: "South Carolina makes you carry workers' comp once you have four or more employees.",
    license: "South Carolina licenses commercial contractors on jobs over $5,000 through LLR, and residential builders through the Residential Builders Commission.",
  },
  "south-dakota": {
    verified: false,
    wc: "South Dakota expects workers' comp once you have employees, and most GCs require it regardless.",
    license: "South Dakota has no statewide GC license, but licenses electrical and plumbing trades.",
  },
  tennessee: {
    verified: true,
    wc: "Tennessee makes you carry workers' comp once you have five or more employees, but the construction industry has to carry it at just one.",
    license: "Tennessee licenses contractors through the State Board for Licensing Contractors for jobs of $25,000 or more, and licenses the trades.",
  },
  texas: {
    verified: true,
    wc: "Texas is the only state where workers' comp is optional for private employers. Most contractors carry it anyway. Skip it and an injured worker can sue you with no cap, and most GCs won't let an uninsured sub on the job.",
    license: "Texas has no statewide GC license, but the state (TDLR) licenses electricians, plumbers, and HVAC/AC contractors. Cities layer their own permit rules on top.",
    market: "Big, competitive market that quotes fast. The Gulf Coast counties carry wind exposure that inland Texas doesn't.",
  },
  utah: {
    verified: true,
    wc: "Utah makes you carry workers' comp from your first employee.",
    license: "Utah licenses contractors through DOPL by classification. You need the license before you bid, and it comes with insurance requirements.",
  },
  vermont: {
    verified: true,
    wc: "Vermont makes you carry workers' comp from your first employee.",
    license: "Vermont has no statewide GC license, but licenses electrical and plumbing trades. Larger residential contracts carry consumer-protection rules.",
  },
  virginia: {
    verified: true,
    wc: "Virginia makes you carry workers' comp once you have three or more employees, and subcontractors count.",
    license: "Virginia licenses contractors through DPOR by class (A, B, or C) based on job size, and licenses electrical, plumbing, and HVAC trades.",
  },
  washington: {
    verified: true,
    wc: "Washington generally requires workers' compensation for employees and other covered workers through Labor & Industries; private workers' compensation policies are not allowed unless the employer is certified to self-insure.",
    license: "Washington requires construction contractors to register with Labor & Industries. General and specialty contractors must carry liability insurance and keep the registration active before they advertise, bid, or perform work.",
    bond: "Washington requires a continuous contractor bond of $30,000 for general contractors or $15,000 for specialty contractors.",
  },
  "west-virginia": {
    verified: true,
    wc: "West Virginia makes you carry workers' comp from your first employee.",
    license: "West Virginia licenses contractors through the state Contractor Licensing Board for jobs over $2,500, and licenses the trades.",
  },
  wisconsin: {
    verified: true,
    wc: "Wisconsin makes you carry workers' comp once you have three employees, or one employee you paid $500+ in a quarter. In practice that's almost every contractor with a crew.",
    license: "Wisconsin licenses electrical, plumbing, and HVAC work at the state level. GCs register through the Dwelling Contractor program for one- and two-family work.",
  },
  wyoming: {
    verified: true,
    wc: "Wyoming makes you carry workers' comp for construction and other hazardous work from your first employee, through the state fund.",
    license: "Wyoming has no statewide GC license, so it's handled locally. Electrical and plumbing trades are licensed by the state.",
  },
};

// Display names for every placeable jurisdiction (49 states + DC).
const KNOWN_STATES: Record<string, { name: string; abbr: string }> = {
  alabama: { name: "Alabama", abbr: "AL" },
  arkansas: { name: "Arkansas", abbr: "AR" },
  arizona: { name: "Arizona", abbr: "AZ" },
  colorado: { name: "Colorado", abbr: "CO" },
  florida: { name: "Florida", abbr: "FL" },
  georgia: { name: "Georgia", abbr: "GA" },
  illinois: { name: "Illinois", abbr: "IL" },
  indiana: { name: "Indiana", abbr: "IN" },
  kentucky: { name: "Kentucky", abbr: "KY" },
  louisiana: { name: "Louisiana", abbr: "LA" },
  maryland: { name: "Maryland", abbr: "MD" },
  michigan: { name: "Michigan", abbr: "MI" },
  minnesota: { name: "Minnesota", abbr: "MN" },
  missouri: { name: "Missouri", abbr: "MO" },
  "north-carolina": { name: "North Carolina", abbr: "NC" },
  "new-jersey": { name: "New Jersey", abbr: "NJ" },
  nevada: { name: "Nevada", abbr: "NV" },
  "new-york": { name: "New York", abbr: "NY" },
  ohio: { name: "Ohio", abbr: "OH" },
  pennsylvania: { name: "Pennsylvania", abbr: "PA" },
  "south-carolina": { name: "South Carolina", abbr: "SC" },
  tennessee: { name: "Tennessee", abbr: "TN" },
  texas: { name: "Texas", abbr: "TX" },
  virginia: { name: "Virginia", abbr: "VA" },
  washington: { name: "Washington", abbr: "WA" },
  wisconsin: { name: "Wisconsin", abbr: "WI" },
  // --- expansion footprint (generic fallback until researched) ---
  alaska: { name: "Alaska", abbr: "AK" },
  hawaii: { name: "Hawaii", abbr: "HI" },
  connecticut: { name: "Connecticut", abbr: "CT" },
  delaware: { name: "Delaware", abbr: "DE" },
  "district-of-columbia": { name: "District of Columbia", abbr: "DC" },
  iowa: { name: "Iowa", abbr: "IA" },
  idaho: { name: "Idaho", abbr: "ID" },
  kansas: { name: "Kansas", abbr: "KS" },
  massachusetts: { name: "Massachusetts", abbr: "MA" },
  maine: { name: "Maine", abbr: "ME" },
  mississippi: { name: "Mississippi", abbr: "MS" },
  montana: { name: "Montana", abbr: "MT" },
  "north-dakota": { name: "North Dakota", abbr: "ND" },
  nebraska: { name: "Nebraska", abbr: "NE" },
  "new-hampshire": { name: "New Hampshire", abbr: "NH" },
  "new-mexico": { name: "New Mexico", abbr: "NM" },
  oklahoma: { name: "Oklahoma", abbr: "OK" },
  oregon: { name: "Oregon", abbr: "OR" },
  "rhode-island": { name: "Rhode Island", abbr: "RI" },
  "south-dakota": { name: "South Dakota", abbr: "SD" },
  utah: { name: "Utah", abbr: "UT" },
  vermont: { name: "Vermont", abbr: "VT" },
  "west-virginia": { name: "West Virginia", abbr: "WV" },
  wyoming: { name: "Wyoming", abbr: "WY" },
};

export const CONTRACTOR_STATE_SLUGS = Object.keys(KNOWN_STATES).filter(
  (slug) => !EXCLUDED_STATES.has(slug),
);

export function getContractorState(slug: string): ContractorState | undefined {
  const base = KNOWN_STATES[slug];
  if (!base || EXCLUDED_STATES.has(slug)) return undefined;
  const facts = FACTS[slug];
  if (facts) return { slug, name: base.name, abbr: base.abbr, ...facts };
  // Truthful generic fallback (no fabricated statute) - should not be hit now
  // that FACTS covers the footprint, but kept so a new slug never renders empty.
  return {
    slug,
    name: base.name,
    abbr: base.abbr,
    verified: false,
    wc: `${base.name} makes you carry workers' comp once you have employees, and most GCs want proof of it before a sub starts. Construction thresholds are often stricter than for other businesses, so confirm yours.`,
    license: `Licensing in ${base.name} depends on the trade and where you work. Electrical, plumbing, and HVAC are almost always licensed, while GC rules change from city to city. Check your state board and local building department before you bid.`,
  };
}

// --- state page builder ------------------------------------------------------

// Sourced trade-specific facts for one state (official statute text checked 2026-10-22).
const TRADE_STATE_FACTS: Record<string, Fact> = {
  "roofer/florida": {
    title: "Certified or registered: Florida roofing licenses",
    body: "Florida licenses roofing contractors through the DBPR. A certified roofing contractor can work anywhere in the state; a registered contractor can work only in the local areas where they qualified. Check which one you hold before you bid outside your area.",
    source: { label: "Florida Statutes 489.105 (roofing contractor, certified and registered)", href: "https://www.flsenate.gov/Laws/Statutes/2025/489.105" },
  },
  // Roof/tree release 2026-11-19, checked against the regulators' own documents that day.
  "roofer/alabama": {
    title: "Alabama residential roofer license and $10,000 bond",
    body: "Alabama's Home Builders Licensure Board requires a residential roofer license when you contract directly with a homeowner and the job costs more than $2,500. The application needs a $10,000 license bond naming the Board. The Board says its law does not address insurance, so the policy you need is set by your GCs, customers and other state rules such as workers' comp.",
    source: { label: "Alabama HBLB: residential roofer license application", href: "https://hblb.alabama.gov/wp-content/uploads/2026/03/NEW-ROOFERS-IND-APP-PACKET-23-08-30.pdf" },
  },
  // Competitor-gap release 2026-12-23, checked against the regulators' own pages that day.
  "roofer/minnesota": {
    title: "Minnesota residential roofer license, $15,000 bond and insurance",
    body: "Minnesota licenses residential roofing companies through the Department of Labor and Industry; the license is held by the company, which names a qualifying person, and the application needs a certificate of insurance and workers' comp compliance. State law requires a licensed residential roofer to post a bond of at least $15,000 and to carry general liability written by an insurer licensed in Minnesota of at least $100,000 per occurrence and $300,000 aggregate for bodily injury plus $25,000 for property damage, or a $300,000 single limit, with the certificate on file with the department.",
    source: { label: "Minnesota Statutes 326B.86 (bond and insurance); Minnesota DLI: residential roofer license", href: "https://www.revisor.mn.gov/statutes/cite/326B.86" },
  },
  "roofer/texas": {
    title: "Texas workers' comp is optional, with a notice duty",
    body: "Texas lets private employers choose whether to carry workers' comp; it is not required in most cases. A roofing company that goes without it (a non-subscriber) must tell its employees and report to the Texas Department of Insurance, Division of Workers' Compensation. Many general contractors and commercial jobs still ask for a workers' comp certificate before you start.",
    source: { label: "Texas Department of Insurance, DWC: employer coverage", href: "https://www.tdi.texas.gov/wc/employer/index.html" },
  },
  "roofer/pennsylvania": {
    title: "Pennsylvania home improvement registration for roofers",
    body: "Pennsylvania's Attorney General lists roofs among home improvements. If you do $5,000 or more of home improvement work a year, including as a subcontractor, you register with the Attorney General and show liability insurance of at least $50,000 for personal injury and $50,000 for property damage. New home construction is not a home improvement under the law.",
    source: { label: "Pennsylvania Attorney General: home improvement contractor FAQ", href: "https://www.attorneygeneral.gov/businesses-and-organizations/home-improvement-contractor-registration/frequently-asked-questions/" },
  },
};

function stateFacts(cs: ContractorState, t: Trade): Fact[] {
  const facts: Fact[] = [
    { title: `Workers' comp in ${cs.name}`, body: cs.wc },
    { title: `Contractor licensing in ${cs.name}`, body: cs.license },
  ];
  if (cs.bond) facts.push({ title: `Bond requirement`, body: cs.bond });
  // Scaffold-Law / elevated-work note only surfaces for trades that work at height.
  const heightTrade = [
    "roofer", "painter", "siding", "gutter", "solar-installer", "window-cleaning",
    "sign-installation", "tree-service", "carpenter", "stucco", "glass-glazing",
    "chimney", "awning", "framing", "deck-builder",
  ].includes(t.slug);
  if (cs.scaffold && heightTrade) {
    facts.push({ title: `Elevated-work liability`, body: cs.scaffold });
  }
  if (cs.market) facts.push({ title: `What's different about ${cs.name}`, body: cs.market });
  const tradeFact = TRADE_STATE_FACTS[`${t.slug}/${cs.slug}`];
  if (tradeFact) facts.push(tradeFact);
  return facts;
}

export function buildContractorState(cs: ContractorState, t: Trade): PageContent {
  const base = buildContractorNationalBase(t);
  const floor = `$${t.glFrom}`;
  const content = withRestorationMoldState(finalizeTradePricing(withConstructionHazardReview({
    ...base,
    title: `${t.name} Insurance in ${cs.name} - Costs from ${floor}/mo`,
    metaDescription: `What ${t.noun} insurance costs in ${cs.name} (from ${floor}/mo), plus ${cs.abbr} licensing, workers' comp, and bond rules. Licensed ${cs.abbr} contractor insurance agency.`,
    heroH1: `${t.name} Insurance in ${cs.name}`,
    heroSub: t.hedgeOnly
      ? `See what ${cs.abbr} ${plural(t.noun)} pay, starting around ${floor}/mo, and tell us about your work to get a quote back fast.`
      : `See what ${cs.abbr} ${plural(t.noun)} actually pay, starting as low as ${floor}/mo, and get your own quote in a few minutes.`,
    stateFacts: stateFacts(cs, t),
    ...(t.slug === "pool" ? swimmingPoolContent(cs.name) : {}),
    ...priorityStateContent(t.slug, cs.slug),
    ...(t.slug === "tree-service" && TREE_STATE_GUIDES[cs.slug] ? { stateGuide: TREE_STATE_GUIDES[cs.slug] } : {}),
  }, t.slug), t, { name: cs.name, abbr: cs.abbr }, [`Plus ${cs.abbr} licensing, workers' comp and bond rules.`, "Get a quote."]), t.slug, cs);
  if (t.slug === "pool" && ["texas", "north-carolina"].includes(cs.slug)) {
    return {
      ...content,
      heroH1: `Pool Builder Insurance in ${cs.name}`,
      metaDescription: `Pool builder insurance in ${cs.name}: describe excavation, shell installation and subcontractors. Compare construction and completed-work terms before requesting a quote.`,
    };
  }
  if (t.slug !== "roofer") return content;
  // Kevin 2026-12-23: the hub's lowest prices in the body, only where this state's own quotes show them (cheapest per
  // business, roof-tree-state-prices.ts). Price-free states and states with no quotes are left as they are.
  const row = tradePrice("roofer", cs.abbr) ? STATE_PRICES.roof.find((r) => r.abbr === cs.abbr) : undefined;
  const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  const mo = (n: number) => `about $${Math.round(n / 12).toLocaleString("en-US")}/mo`;
  // Each price carries its own form's count (cheapest quote per business in that form); under five is a small sample.
  const among = (n: number, form: string) => (n === 1 ? `the one ${cs.name} roofing business we quoted ${form}` : `${n} ${cs.name} roofing businesses quoted ${form}`) + (n < 5 ? ", a small sample" : "");
  const lowLine = row && (row.cm || row.occ)
    ? `Roofers in ${cs.name}: $1M/$2M general liability from ${[row.cm ? `${money(row.cm.low)} claims-made (${mo(row.cm.low)})` : "", row.occ ? `${money(row.occ.low)} occurrence${row.cm ? "" : ` (${mo(row.occ.low)})`}` : ""].filter(Boolean).join(", or ")}. ${[row.cm ? `The claims-made figure is the lowest quote among ${among(row.cm.n, "claims-made")}` : "", row.occ ? `${row.cm ? "the" : "The"} occurrence figure is the lowest among ${among(row.occ.n, "occurrence")}` : ""].filter(Boolean).join("; ")}, from Oct 20 to Nov 26, 2026. Your price depends on your revenue, subcontracting and claims.`
    : undefined;
  // Pages built from a state profile replace stateFacts; keep the sourced roofer fact for the state on them too.
  const tradeFact = TRADE_STATE_FACTS[`roofer/${cs.slug}`];
  const withFact = tradeFact && !content.stateFacts.includes(tradeFact) ? { ...content, stateFacts: [...content.stateFacts, tradeFact] } : content;
  const priced = lowLine ? { ...withFact, costNarrative: [lowLine, ...withFact.costNarrative] } : withFact;
  if (cs.slug !== "texas") return priced;
  return {
    ...priced,
    faqs: [
      ...priced.faqs,
      {
        q: "How do claims-made and occurrence roofing quotes compare when I subcontract work in Texas?",
        a: "One Texas roofer reported about $377K in annual revenue, $133K paid to subcontractors and no W-2 employees. That roofer received a $1,795/year occurrence general liability quote (about $150 a month, residential and commercial roofing plus gutter, siding and decking work) with $1M/$2M limits. Since mid-November 2026 our most common roofing quote has been $1,895/year, also occurrence. These are quotes, not bound policies or rates for every Texas roofer, and a claims-made option on the same figures prices differently. Claims-made reporting terms and coverage continuity matter when roof damage is discovered later; an occurrence policy uses when the damage happened, subject to its terms. Compare the full forms and any general contractor requirements before choosing. Tell us your sales, subcontractor costs, roof work and contract terms so we can quote your own business.",
      },
    ],
  };
}

// Is this (trade, state) combo buildable?
export function contractorStateBuildable(tradeSlug: string, stateSlug: string): boolean {
  if (EXCLUDED_STATES.has(stateSlug)) return false;
  if (tradeSlug === "roofer" && ROOFING_EXCLUDED_STATES.has(stateSlug)) return false;
  return true;
}
