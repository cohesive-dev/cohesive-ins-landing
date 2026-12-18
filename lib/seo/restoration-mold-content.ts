import type { Fact, PageContent } from "./data";

// Restoration + mold remediation release (Kevin 2026-12-08: "fire & water damage restoration also, can embed the
// mold coverage that we confirmed [our specialty market] does also"). Evidence, all read 2026-12-08:
//   - Bound price: CRM policy cmwoknjnq00050tlce2rnwep8 (quote q_ext_b7ba28e89261fc1897c7), $1,798.86 total, occurrence GL
//     1M/2M/2M, owner-operator with no W-2 payroll, carrier class "Water/ Fire Damage restoration" whose approved
//     description reads "No mold remediation". That is why the restoration page says the $1,799 policy excludes mold work.
//   - Mold: the specialty market confirmed it can write mold remediation contractors (Kevin 2026-12-02). No mold
//     remediation policy is bound and no QC-verified quote was rated under a mold remediation description, so the mold
//     page publishes NO price. Contractors pollution coverage is quoted as its own line, separate from GL.
//   - Legal facts: each Fact cites the regulator or statute it was checked against on 2026-12-08.
// Wholesaler and client names are never published.

export const RESTORATION_MOLD_UPDATED = "2026-12-08";
// Water and fire damage restoration pages (Kevin 2026-12-10 "sure"): national-only spokes of /insurance/restoration.
// Same bound evidence as the restoration hub: the $1,798.86 policy's carrier class is "Water/ Fire Damage restoration",
// so it is a real price for both water and fire work, and it states no mold remediation. No new price is invented.
export const RESTORATION_SPOKES_UPDATED = "2026-12-10";
export const RESTORATION_MOLD_SLUGS = ["restoration", "mold-remediation", "water-damage-restoration", "fire-damage-restoration"];

// The national restoration family, linked from every national page in it (hub and spokes both ways).
export const RESTORATION_FAMILY_LINKS: { slug: string; label: string }[] = [
  { slug: "restoration", label: "Water and fire restoration insurance" },
  { slug: "water-damage-restoration", label: "Water damage restoration insurance" },
  { slug: "fire-damage-restoration", label: "Fire and smoke damage restoration insurance" },
  { slug: "mold-remediation", label: "Mold remediation insurance" },
];

const SRC = {
  cg2167: { label: "Claims Journal: ISO CG 21 67 fungi or bacteria exclusion on the CGL", href: "https://www.claimsjournal.com/news/national/2008/06/11/90833.htm" },
  s520: { label: "IICRC: ANSI/IICRC S520 Standard for Professional Mold Remediation", href: "https://iicrc.org/s520/" },
  accuserve: { label: "Accuserve: contractor network insurance and certification requirements", href: "https://www.accuserve.com/contractor" },
  fl8411: { label: "Florida Statutes 468.8411: mold remediation defined (over 10 square feet)", href: "https://www.flsenate.gov/Laws/Statutes/2025/468.8411" },
  fl8419: { label: "Florida Statutes 468.8419: prohibitions (assessor may not remediate within 12 months)", href: "https://www.flsenate.gov/Laws/Statutes/2025/468.8419" },
  fl8421: { label: "Florida Statutes 468.8421: mold assessor and remediator insurance", href: "https://www.flsenate.gov/Laws/Statutes/2025/468.8421" },
  txCompany: { label: "TDLR: mold remediation company license and insurance requirement", href: "https://www.tdlr.texas.gov/mld/mldcom-apply.htm" },
  txFaq: { label: "TDLR: mold assessors and remediators FAQ", href: "https://www.tdlr.texas.gov/mld/mldfaq.htm" },
  nyDol: { label: "NY Department of Labor: Mold Program (Labor Law Article 32)", href: "https://dol.ny.gov/mold-program" },
  ny930: { label: "NY Labor Law 930: definitions (projects over ten square feet)", href: "https://www.nysenate.gov/legislation/laws/LAB/930" },
  laMold: { label: "Louisiana State Licensing Board for Contractors: mold remediation classification", href: "https://lslbc.gov/classifications_list/mold-remediation/" },
  nvBoard: { label: "Nevada State Contractors Board: general licensing requirements FAQ", href: "https://www.nvcontractorsboard.com/licensing/faq-for-general-requirements/" },
  scWc: { label: "SC Workers' Compensation Commission: employer FAQ", href: "https://www.wcc.sc.gov/employer-faqs" },
  // Water and fire spokes, read 2026-12-10.
  s500: { label: "IICRC: ANSI/IICRC S500 Standard for Professional Water Damage Restoration", href: "https://iicrc.org/s500/" },
  s700: { label: "IICRC: ANSI/IICRC S700 Standard for Professional Fire and Smoke Damage Restoration", href: "https://iicrc.org/s700/" },
  epaDrying: { label: "EPA: Mold Course, drying wet materials within 24-48 hours", href: "https://www.epa.gov/mold/mold-course-chapter-2" },
  rrpEmergency: { label: "40 CFR 745.82: RRP rule applicability, including emergency renovations", href: "https://www.law.cornell.edu/cfr/text/40/745.82" },
  rrp: { label: "EPA: Renovation, Repair and Painting program for contractors", href: "https://www.epa.gov/lead/renovation-repair-and-painting-program-contractors" },
  neshap: { label: "40 CFR 61.145: asbestos inspection before demolition or renovation", href: "https://www.law.cornell.edu/cfr/text/40/61.145" },
  ozone: { label: "EPA: Ozone generators that are sold as air cleaners", href: "https://www.epa.gov/indoor-air-quality-iaq/ozone-generators-are-sold-air-cleaners" },
  flAob: { label: "Florida Statutes 627.7152: assignment of post-loss benefits", href: "https://www.flsenate.gov/Laws/Statutes/2025/627.7152" },
  tx4102: { label: "Texas Insurance Code 4102.163: contractor may not act as public adjuster", href: "https://texas.public.law/statutes/tex._ins._code_section_4102.163" },
};

// ---- shared facts -----------------------------------------------------------------

const exclusionFact: Fact = {
  title: "Why a standard general liability policy usually won't pay a mold claim",
  body: "Many commercial general liability policies carry a fungi or bacteria exclusion. ISO's CG 21 67 endorsement removes bodily injury and property damage that would not have happened but for mold or bacteria, and also excludes the cost to test for, monitor or clean it up. On a restoration or mold job that can wipe out the coverage you thought you had. Ask for the exclusion list on every proposal, and check that the policy's description of your work includes mold remediation.",
  source: SRC.cg2167,
};

const networkFact: Fact = {
  title: "What TPA and insurance-program networks ask restoration firms to carry",
  body: "Claims networks publish their own minimums. One national network lists $1M per occurrence / $2M aggregate general liability, $1M commercial auto, $1M workers' comp, $1M pollution liability and a $250,000 bailee policy for water mitigation and interior restoration vendors. It also requires an IICRC-certified WRT technician on site for water jobs and an IICRC AMRT certification for mold remediation. Each program sets its own terms, so send us the vendor agreement before you enroll.",
  source: SRC.accuserve,
};

const pmFact: Fact = {
  title: "Property managers write the requirements into the vendor agreement",
  body: "Property managers and HOAs usually attach an insurance exhibit to the vendor agreement: limits, additional insured status, waiver of subrogation, and sometimes pollution coverage or completed operations. That exhibit is a contract term, not a state law. Send it with your quote request so each proposal is checked against it before you sign.",
};

const standardFact: Fact = {
  title: "Carriers and clients expect the IICRC standards",
  body: "ANSI/IICRC S520 is the industry standard for professional mold remediation. Following a recognized protocol, keeping containment and clearance records, and documenting moisture readings helps both underwriting and claim defense. Tell us which certifications your technicians hold.",
  source: SRC.s520,
};

// ---- state facts (verified 2026-12-08) --------------------------------------------

const STATE_MOLD_FACTS: Record<string, Fact[]> = {
  florida: [
    {
      title: "Florida licenses mold remediation over 10 square feet",
      body: "Florida Statutes Chapter 468, Part XVI defines mold remediation as removing, cleaning, sanitizing, demolishing or otherwise treating more than 10 square feet of mold or mold-contaminated material. A water or fire restoration firm that tears out moldy drywall past that size is doing licensed mold remediation. Repair work that needs a Chapter 489 contractor license still needs that license.",
      source: SRC.fl8411,
    },
    {
      title: "Florida requires $1M general liability that specifically covers mold",
      body: "A Florida mold remediator must keep a general liability policy of at least $1,000,000 that includes specific coverage for mold-related claims. A mold assessor must carry at least $1 million of general liability and errors and omissions. A policy with a fungi exclusion does not meet the remediator requirement, so check the wording before you send a certificate.",
      source: SRC.fl8421,
    },
    {
      title: "Assess or remediate, not both, on the same structure",
      body: "Florida bars a mold assessor or the assessor's company from remediating a structure it assessed within the last 12 months, with a narrow exception for certain Division I certified contractors. If your firm does both kinds of work, describe each so the right coverage is quoted.",
      source: SRC.fl8419,
    },
  ],
  texas: [
    {
      title: "Texas licenses mold remediation through TDLR",
      body: "TDLR licenses mold remediation companies, mold remediation contractors and registers remediation workers. Owners or maintenance staff can clean less than 25 contiguous square feet, but a licensed contractor doing a small project is not exempt from the law and rules. A firm may not do both the mold assessment and the remediation on the same project.",
      source: SRC.txFaq,
    },
    {
      title: "Texas mold companies must carry $1M per occurrence",
      body: "TDLR requires licensed mold remediation and mold assessment companies to carry commercial general liability of at least $1 million per occurrence for the life of the license, with proof sent with the application. A business can instead self-insure by affidavit with a net worth of at least $1 million.",
      source: SRC.txCompany,
    },
  ],
  "new-york": [
    {
      title: "New York licenses mold work under Labor Law Article 32",
      body: "The NY Department of Labor's Mold Program enforces Article 32. Contractors may not advertise or perform covered mold assessment, remediation or abatement work without the required license, with limited exceptions such as owners working on their own property. The law covers projects over ten square feet.",
      source: SRC.nyDol,
    },
    {
      title: "Separate assessor, written scope, post-remediation check",
      body: "New York prohibits the same individual from doing both the assessment and the remediation on a property, requires an independent assessment to define the remediation scope, and requires a post-remediation assessment. Keep that paperwork: it is also what a carrier asks for when a mold claim comes in.",
      source: SRC.ny930,
    },
  ],
  louisiana: [
    {
      title: "Louisiana requires a mold remediation license over $7,500",
      body: "The Louisiana State Licensing Board for Contractors requires a mold remediation license when a project's value exceeds $7,500, and the license needs twenty-four hours of board-approved training in mold remediation and assessment.",
      source: SRC.laMold,
    },
  ],
  nevada: [
    {
      title: "Check the rebuild work against Nevada contractor licensing",
      body: "The Nevada State Contractors Board's exemption for small repair work applies only below $1,000 in labor and materials, and not when a building permit is needed or the work is the kind a plumbing, electrical or HVAC contractor does. Mold tear-out followed by drywall, framing or mechanical repair can cross that line. Confirm your classification with the Board, then tell us exactly which work you do so the policy describes it.",
      source: SRC.nvBoard,
    },
  ],
  "south-carolina": [
    {
      title: "South Carolina workers' comp starts at four employees",
      body: "The SC Workers' Compensation Commission says businesses that regularly employ four or more employees in the state must carry workers' comp, and part-time workers and family members count. Remediation crews wearing respirators and working in containment are usually the biggest comp exposure a mold firm has, so count your crew carefully.",
      source: SRC.scWc,
    },
  ],
};

// ---- coverages -------------------------------------------------------------------

const restorationCoverages = [
  { name: "General liability", desc: "Covers damage to a client's property or injury during the job, and completed work. Most property managers and claims networks ask for $1M per occurrence / $2M aggregate with them named as additional insured. Check the class description: a water and fire restoration class can state that it excludes mold remediation." },
  { name: "Contractors pollution liability", desc: "Quoted as its own policy, separate from general liability. It is the line built for contamination claims on a job, which many general liability policies exclude. Ask us whether a proposed policy names mold and sewage or water contamination, and choose a limit that matches your vendor agreements." },
  { name: "Mold remediation work", desc: "If you remove mold, say so. Our specialty market writes mold remediation contractors, so the work can be quoted and named instead of left out. A water or fire policy that says \"no mold remediation\" should not be relied on for a mold job." },
  { name: "Workers' comp", desc: "Required in almost every state once you have employees, and priced on payroll by the work your technicians do. Demolition, containment and respirator work carry more weight than office staff." },
  { name: "Commercial auto", desc: "Covers the response vans and trucks that tow drying equipment to jobs at all hours. A personal auto policy usually won't pay a claim that happens while you're working." },
  { name: "Tools, drying and equipment", desc: "Inland marine (tools and equipment) covers your own dehumidifiers, air movers, air scrubbers, moisture meters and generators on site, in the truck or in storage. It does not cover a customer's belongings." },
  { name: "Contents and pack-out (bailee)", desc: "Customer contents you pack out, clean or store need bailee coverage, because your own equipment policy does not cover property in your care. We place it individually, so tell us the value you usually hold and where you store it." },
  { name: "Additional insured and waivers", desc: "The endorsements property managers, general contractors and claims networks ask for before you start. We put them on the certificate when you bind." },
];

const moldCoverages = [
  { name: "General liability that names mold remediation", desc: "The first thing to check is whether the policy describes your work as mold remediation and whether it carries a fungi or bacteria exclusion. Our specialty market writes mold remediation contractors, so the work can be quoted on its own terms." },
  { name: "Contractors pollution liability", desc: "Quoted as a separate policy from general liability, with a limit chosen to match your contracts. Ask which contaminants the proposed policy names before you rely on it for mold claims." },
  { name: "Professional liability (assessors)", desc: "If you also write mold assessments, protocols or clearance reports, ask about errors and omissions. Some states require it for assessors: Florida requires at least $1 million of general liability and errors and omissions for mold assessors." },
  { name: "Workers' comp", desc: "Containment, demolition and respirator work put remediation crews in higher-rated comp classes. Report payroll by the work each person actually does." },
  { name: "Commercial auto", desc: "Covers the vehicles that carry crews, negative air machines, HEPA vacuums and waste to and from jobs." },
  { name: "Tools and equipment", desc: "Air scrubbers, negative air machines, HEPA vacuums, dehumidifiers and testing gear, on site or in transit." },
  { name: "Umbrella or excess", desc: "Ask whether the umbrella has its own fungi or mold exclusion. An umbrella that follows the underlying policy's exclusions adds limit, not mold coverage, so read it alongside the general liability and pollution policies." },
];

// ---- FAQs ------------------------------------------------------------------------

const moldCoverageFaq = {
  q: "Does general liability cover mold?",
  a: "Often not. Many general liability policies carry a fungi or bacteria exclusion such as ISO's CG 21 67, which removes injury and damage that would not have happened but for mold and the cost to clean it up. A restoration class can also say \"no mold remediation\" in its description. Ask for a policy that names your mold work, and add contractors pollution coverage as its own line.",
};

const restorationFaqs = [
  {
    q: "What did a real restoration company pay for general liability?",
    a: "A small owner-operator water and fire damage restoration company in Arkansas with no employees on payroll bound occurrence general liability with us for $1,798.86 a year, with $1M per occurrence / $2M aggregate limits. That was the total including taxes, fees and association dues, paid in full. Its class is water, fire and smoke restoration and states no mold remediation. It is one real policy, not an average; payroll, revenue, mold work and claims move the price.",
  },
  moldCoverageFaq,
  {
    q: "Do you insure mold remediation work for restoration companies?",
    a: "Yes. Our specialty market writes mold remediation contractors, so a restoration firm that also removes mold can have that work quoted and named. Contractors pollution coverage is available as its own policy. Tell us how much of your revenue is water, fire, smoke and mold, and roughly how many square feet of mold you remove on a typical job.",
  },
  {
    q: "What insurance do TPA and insurance-company programs require?",
    a: "Each program sets its own terms. One national claims network lists $1M/$2M general liability, $1M commercial auto, $1M workers' comp, $1M pollution liability and a $250,000 bailee policy for water mitigation and interior vendors, plus IICRC certifications. Send us the program's requirements and we quote to them.",
  },
  {
    q: "Is my drying equipment covered?",
    a: "Your own dehumidifiers, air movers, air scrubbers and generators are covered by a tools and equipment (inland marine) policy, on site, in the truck or in storage. Customer contents you pack out or store are different: they need bailee coverage, which we place separately.",
  },
  {
    q: "Do restoration contractors need errors and omissions?",
    a: "Only if you give professional advice, such as writing mold assessments, protocols or clearance reports. A firm that only performs the remediation and repair work usually relies on general liability and pollution coverage. Some states require assessors to carry it, such as Florida.",
  },
];

const moldFaqs = [
  moldCoverageFaq,
  {
    q: "Can you insure a mold remediation company?",
    a: "Yes. Our specialty market writes mold remediation contractors, and contractors pollution coverage is quoted as its own line. Send your annual revenue, payroll by role, subcontracted work, claims history, the licenses and certifications you hold, and the share of residential, commercial and insurance-claim work.",
  },
  {
    q: "How much does mold remediation insurance cost?",
    a: "We do not publish a mold remediation price yet, because we have not bound one. For comparison, a small water and fire restoration company bound occurrence general liability with us at $1,798.86 a year, but that policy excludes mold remediation. Mold work, revenue, payroll, limits and claims all change the price, so we quote each firm with the work named.",
  },
  {
    q: "How much liability insurance does a mold remediation contractor need?",
    a: "Start with the law and your contracts. Texas requires licensed mold remediation companies to carry at least $1 million per occurrence, and Florida requires mold remediators to carry at least $1,000,000 of general liability that specifically covers mold-related claims. Property managers and claims networks commonly ask for $1M per occurrence / $2M aggregate and may require pollution coverage too.",
  },
  {
    q: "Does an umbrella policy cover mold claims?",
    a: "Only if its own wording allows it. Many umbrellas follow the exclusions of the policy underneath, so a fungi exclusion on the general liability can carry through. Ask for the umbrella's exclusion list before buying it to cover mold work.",
  },
  {
    q: "Can I do both the mold assessment and the remediation?",
    a: "Several states say no. Texas does not allow the same firm to do both on the same project, New York bars the same individual from doing both on a property, and Florida bars an assessor's company from remediating a structure it assessed within 12 months, with narrow exceptions. Check your state's rule before quoting both.",
  },
];

// ---- links -----------------------------------------------------------------------

export function restorationMoldLinks(slug: string, stateSlug?: string, stateName?: string): { heading: string; links: { label: string; href: string }[] } | undefined {
  if (!RESTORATION_MOLD_SLUGS.includes(slug)) return undefined;
  // National pages: the whole family except the page itself. State pages keep their restoration/mold pair links.
  if (!stateSlug) {
    return {
      heading: "Restoration and mold remediation insurance",
      links: RESTORATION_FAMILY_LINKS.filter((l) => l.slug !== slug).map((l) => ({ label: l.label, href: `/insurance/${l.slug}` })),
    };
  }
  const other = slug === "restoration" ? "mold-remediation" : "restoration";
  const otherName = other === "restoration" ? "Water and fire restoration insurance" : "Mold remediation insurance";
  const links = [
    ...(stateSlug ? [{ label: `${otherName} in ${stateName}`, href: `/insurance/${other}/${stateSlug}` }] : []),
    { label: otherName, href: `/insurance/${other}` },
    ...(stateSlug ? [{ label: `${slug === "restoration" ? "Restoration" : "Mold remediation"} insurance nationally`, href: `/insurance/${slug}` }] : []),
    // 12/18 sweep: the water and fire spokes had only family-page inbound links; state pages now point at them too.
    ...RESTORATION_FAMILY_LINKS.filter((l) => l.slug === "water-damage-restoration" || l.slug === "fire-damage-restoration").map((l) => ({ label: l.label, href: `/insurance/${l.slug}` })),
  ];
  return { heading: "Restoration and mold remediation insurance", links };
}

// ---- national pages --------------------------------------------------------------

const nationalChecks = (slug: string): Fact[] => slug === "restoration"
  ? [exclusionFact, networkFact, pmFact, standardFact, ...STATE_MOLD_FACTS.florida.slice(1, 2), ...STATE_MOLD_FACTS.texas.slice(1, 2)]
  : [exclusionFact, ...STATE_MOLD_FACTS.florida.slice(0, 2), ...STATE_MOLD_FACTS.texas, ...STATE_MOLD_FACTS["new-york"].slice(0, 1), ...STATE_MOLD_FACTS.louisiana, networkFact, standardFact];

export function restorationNationalPage(c: PageContent): PageContent {
  return {
    ...c,
    title: "Restoration Contractor Insurance: $1,799/yr Bound Policy",
    metaDescription: "Water and fire restoration contractor insurance: a real $1,799/yr bound GL policy, plus mold, pollution, drying equipment and TPA network requirements.",
    heroH1: "Water & Fire Restoration Contractor Insurance",
    heroSub: "A water and fire damage restoration company bound general liability with us at $1,799 a year. We also quote mold remediation work and contractors pollution coverage, so the jobs you actually do are named on the policy.",
    reviewedOn: RESTORATION_MOLD_UPDATED,
    costNarrative: [
      "A small owner-operator water and fire damage restoration company in Arkansas, with no employees on payroll, bound occurrence general liability with us for $1,798.86 a year with $1M per occurrence / $2M aggregate limits. That is the full cost including taxes, fees and association dues, paid in full. It is one real policy, not an average.",
      "That policy's class is water, fire and smoke restoration, and its description states no mold remediation. A firm that tears out moldy materials needs that work quoted and named, plus contractors pollution coverage as its own line. Payroll, revenue, mold share, emergency response and claims move the price more than your zip code.",
    ],
    costRows: [
      { coverage: "General liability (bound)", range: "$1,799/yr", note: "Owner-operator water and fire restoration company in Arkansas, occurrence form, $1M/$2M. Excludes mold remediation." },
      { coverage: "Mold remediation work", range: "Individual quote", note: "Quoted through our specialty market with the mold work named." },
      { coverage: "Contractors pollution", range: "Separate policy", note: "Priced apart from general liability. Limit chosen to match your vendor agreements." },
      { coverage: "Workers' comp", range: "Priced on payroll", note: "Required in almost every state once you have employees." },
      { coverage: "Auto, equipment and bailee", range: "Add-on", note: "Response vehicles, your drying equipment, and customer contents in your care." },
    ],
    costDisclaimer: "The $1,798.86 figure is a policy we bound in November 2026 for one restoration company, shown with its business described, not named. Your premium depends on your work, sales, payroll, location, limits and claims. This is not a quote or an offer of insurance.",
    priceDrivers: [
      "Water vs. fire vs. smoke vs. mold share of your revenue",
      "Whether mold remediation is named on the policy or excluded",
      "Payroll by role (technicians, demolition, office)",
      "Emergency and 24-hour response, and the vehicles you run",
      "Customer contents you pack out or store",
      "Insurance-program and TPA work, and the limits they require",
      "Your claims over the last 3-5 years",
    ],
    coverages: restorationCoverages,
    stateFacts: nationalChecks("restoration"),
    faqs: restorationFaqs,
    alsoCovers: "Also for water mitigation, fire and smoke restoration, storm response, and mold remediation.",
  };
}

export function moldNationalPage(c: PageContent): PageContent {
  return {
    ...c,
    title: "Mold Remediation Contractor Insurance: Coverage & Licensing",
    metaDescription: "Mold remediation contractor insurance: why standard GL excludes mold, how to get mold and pollution coverage, and license rules in FL, TX, NY and LA.",
    heroH1: "Mold Remediation Contractor Insurance",
    heroSub: "Most general liability policies exclude mold. Our specialty market writes mold remediation contractors, with contractors pollution coverage available as its own line, so the work you do is named on the policy.",
    reviewedOn: RESTORATION_MOLD_UPDATED,
    costNarrative: [
      "We do not publish a mold remediation price yet, because we have not bound a mold remediation policy. We will not show a number we cannot stand behind.",
      "For comparison, a small water and fire damage restoration company bound occurrence general liability with us for $1,798.86 a year, but that policy's description excludes mold remediation. Naming mold work and adding contractors pollution coverage changes the price. Revenue, payroll, project size, residential versus commercial work, and claims move it further.",
    ],
    costRows: [
      { coverage: "General liability with mold work named", range: "Individual quote", note: "Through our specialty market. Check the fungi or bacteria exclusion on every proposal." },
      { coverage: "Contractors pollution", range: "Separate policy", note: "Priced apart from general liability." },
      { coverage: "Professional liability", range: "If you assess", note: "For assessments, protocols and clearance reports." },
      { coverage: "Workers' comp", range: "Priced on payroll", note: "Containment and respirator work sit in higher-rated classes." },
    ],
    costDisclaimer: "No mold remediation price is published. The $1,798.86 comparison is a bound water and fire restoration policy that excludes mold remediation. Coverage and price depend on your operations and the policy offered. This is not a quote or an offer of insurance.",
    priceDrivers: [
      "Whether mold remediation is named on the policy or excluded",
      "Typical project size and residential vs. commercial work",
      "Whether you also do assessments or clearance testing",
      "Any asbestos, lead or sewage crossover",
      "Payroll by role and subcontracted work",
      "Licenses and IICRC certifications your team holds",
      "Your claims over the last 3-5 years",
    ],
    coverages: moldCoverages,
    stateFacts: nationalChecks("mold-remediation"),
    faqs: moldFaqs,
  };
}

// ---- state pages (body only; titles and meta stay with buildContractorState) ------

export function withRestorationMoldState(c: PageContent, slug: string, state: { slug: string; name: string }): PageContent {
  if (!RESTORATION_MOLD_SLUGS.includes(slug)) return c;
  const own = STATE_MOLD_FACTS[state.slug] ?? [];
  const isMold = slug === "mold-remediation";
  const moldLine: Fact = {
    title: isMold ? `Mold remediation coverage in ${state.name}` : `Mold work on a ${state.name} water job`,
    body: isMold
      ? `Our specialty market writes mold remediation contractors in ${state.name}, and contractors pollution coverage is quoted as its own line. Ask for a policy that names your mold work and check every proposal for a fungi or bacteria exclusion.`
      : `If your crews remove moldy materials, tell us. A water and fire restoration class can state "no mold remediation". We can quote the mold work through our specialty market and add contractors pollution coverage, so the jobs you do in ${state.name} are named on the policy.`,
  };
  const head = own.length ? own : [];
  const keep = c.stateFacts.filter((f) => !/^Contractor licensing in /.test(f.title) || own.length === 0);
  return {
    ...c,
    reviewedOn: RESTORATION_MOLD_UPDATED,
    coverages: isMold ? moldCoverages : restorationCoverages,
    stateFacts: [...head, moldLine, exclusionFact, ...keep, ...(isMold ? [] : [networkFact])],
    faqs: [
      ...c.faqs.filter((f) => /^How much does/i.test(f.q)),
      ...(isMold ? moldFaqs.filter((f) => !/^How much does/i.test(f.q)) : restorationFaqs.slice(1)),
    ],
  };
}

// ---- water and fire damage restoration spokes (2026-12-10) ------------------------
// National-only. Every price sentence is the restoration hub's bound policy, described the same way.

const BOUND_SENTENCE = "A small owner-operator water and fire damage restoration company in Arkansas, with no employees on payroll, bound occurrence general liability with us for $1,798.86 a year with $1M per occurrence / $2M aggregate limits. That is the full cost including taxes, fees and association dues, paid in full. It is one real policy, not an average.";
const BOUND_DISCLAIMER = "The $1,798.86 figure is a general liability policy we bound in November 2026 for one water and fire damage restoration company, shown with its business described, not named. Its class excludes mold remediation. Your premium depends on your work, sales, payroll, location, limits and claims. This is not a quote or an offer of insurance.";

const s500Fact: Fact = {
  title: "Carriers and TPAs expect drying to the IICRC S500 standard",
  body: "ANSI/IICRC S500 is the industry standard for professional water damage restoration in homes, commercial and institutional buildings, including their systems and contents. It sets the procedures and precautions for inspection, extraction, drying and documentation. Moisture maps, daily psychrometric readings and drying logs kept to that standard are what defend you when a customer later blames you for mold or a warped floor.",
  source: SRC.s500,
};

const dryingFact: Fact = {
  title: "The 24 to 48 hour window drives most water-job claims",
  body: "EPA's mold guidance says wet building materials and furnishings must be dried within 24-48 hours to avoid mold growth. When a dry-out runs long, the claim that follows is usually about mold or secondary damage, which is exactly where a fungi exclusion or a \"no mold remediation\" class leaves a water firm exposed. Ask how each proposal treats mold that grows after you start drying.",
  source: SRC.epaDrying,
};

const rrpFact: Fact = {
  title: "Lead-safe rules still apply to emergency tear-out in older homes",
  body: "Paid work that disturbs paint in homes and child-occupied facilities built before 1978 falls under EPA's Renovation, Repair and Painting rule, and demolition of painted surfaces is covered at any size. Emergency renovations, such as work after a flood or fire, are exempt from warning signs, containment, waste handling, training and certification only to the extent needed to respond to the emergency. They are not exempt from cleaning, cleaning verification by a certified renovator, or recordkeeping. Outside that emergency window, your firm needs RRP certification before cutting drywall or trim in an older home, and a certified renovator still has to do the cleaning verification on emergency jobs.",
  source: SRC.rrpEmergency,
};

const asbestosFact: Fact = {
  title: "Inspect for asbestos before tear-out on commercial and larger residential buildings",
  body: "The federal asbestos NESHAP requires the owner or operator to thoroughly inspect the part of a regulated facility where demolition or renovation will happen for asbestos before work starts. That covers commercial buildings and apartment buildings with more than four units, and many states and cities add their own rules. Fire and water tear-out in older buildings often disturbs ceiling texture, flooring and pipe insulation. Many pollution policies limit or exclude asbestos and lead, so tell us if your crews ever handle either.",
  source: SRC.neshap,
};

const ozoneFact: Fact = {
  title: "Odor treatments can create their own property damage claim",
  body: "EPA notes that high concentrations of ozone are sometimes used for decontamination, such as after a fire, only when people are not present and with conditions controlled so no person or pet is exposed. EPA also warns that ozone can damage materials such as rubber, electrical wire coatings and fabrics. Document occupancy, treatment times and what was removed before treatment, and make sure your general liability covers damage to the customer's property from your odor work.",
  source: SRC.ozone,
};

const s700Fact: Fact = {
  title: "IICRC S700 is now the fire and smoke standard",
  body: "ANSI/IICRC S700 (first edition, 2025) is the standard for professional fire and smoke damage restoration. It covers assessing fire residues and odors in a building, its systems and its contents, cleaning and odor management, contractor qualifications, documentation and the restoration work plan. Reconstruction and wildfire work fall outside it. Working to a written standard and plan helps both underwriting and the defense of a smoke or contents claim.",
  source: SRC.s700,
};

const texasPaFact: Fact = {
  title: "Texas: do not act as the homeowner's adjuster",
  body: "Texas Insurance Code 4102.163 says a contractor may not act as a public adjuster or advertise to adjust claims for any property where it is providing or may provide contracting services, even with a power of attorney or other agreement from the insured. Write your estimate and scope; leave negotiating the claim to the insured or a licensed public adjuster. Your marketing should not suggest otherwise.",
  source: SRC.tx4102,
};

const floridaAobFact: Fact = {
  title: "Florida: no assignment of benefits on newer property policies",
  body: "Under Florida Statutes 627.7152(13), a policyholder may not assign post-loss benefits under a residential or commercial property insurance policy issued on or after January 1, 2023, and an attempt to do so is void. Florida water mitigation firms that used to be paid through an assignment now contract with and collect from the owner, which changes your collection risk, not your liability coverage.",
  source: SRC.flAob,
};

const waterCoverages = [
  { name: "General liability", desc: "Covers third-party bodily injury and damage you cause to the customer's building, plus completed work. Belongings you pack out or hold in your care need bailee coverage (below). Check the class description: a water and fire restoration class can state that it excludes mold remediation, and many policies carry a fungi or bacteria exclusion. Property managers and claims networks usually ask for $1M per occurrence / $2M aggregate." },
  { name: "Contractors pollution liability", desc: "Quoted as its own policy, separate from general liability. Sewage backups, Category 3 water and mold are contamination claims that general liability often excludes. Ask whether a proposed policy names mold, bacteria and sewage, and pick a limit that matches your program agreements. One national claims network lists $1M." },
  { name: "Mold remediation work", desc: "If you remove moldy materials past the dry-out, say so. Our specialty market writes mold remediation contractors, so the work can be quoted and named instead of left out." },
  { name: "Workers' comp", desc: "Required in almost every state once you have employees. Extraction, demolition and overnight emergency calls carry slips, cuts, electrical and lifting injuries, so report payroll by the work each person does." },
  { name: "Commercial auto", desc: "Covers the vans and trucks that run to water calls at all hours. If you run a truck-mounted extraction unit, tell us so it is scheduled on the right policy." },
  { name: "Drying equipment (inland marine)", desc: "Covers your own dehumidifiers, air movers, extractors, moisture meters and generators on site, in the truck or in storage. A fleet of drying equipment left at several job sites is often worth more than the trucks." },
  { name: "Contents and pack-out (bailee)", desc: "Customer belongings you pack out, dry or store need bailee coverage. Your equipment policy does not cover property in your care. One national claims network lists a $250,000 bailee policy for water mitigation vendors." },
  { name: "Additional insured and waivers", desc: "The endorsements property managers, general contractors and TPA programs ask for before you start. We put them on the certificate when you bind." },
];

const fireCoverages = [
  { name: "General liability", desc: "Covers third-party bodily injury and damage your crews cause to the customer's building, including damage from cleaning chemicals and odor treatments. Contents you pack out or hold in your care need bailee coverage (below). Check the class description and exclusions: a water and fire restoration class can exclude mold remediation, and pollution exclusions can reach soot and residues." },
  { name: "Contractors pollution liability", desc: "Quoted as its own policy, separate from general liability. Ask which contaminants the proposed policy names, and whether it limits or excludes asbestos and lead, before you rely on it for fire tear-out." },
  { name: "Contents and pack-out (bailee)", desc: "Fire jobs often mean packing out a whole house or office, cleaning it and storing it for months. Customer property in your care, in transit or in your warehouse needs bailee coverage, placed individually. Tell us the value you usually hold and where you store it." },
  { name: "Tools and equipment (inland marine)", desc: "Covers your own HEPA air scrubbers, ozone and hydroxyl generators, thermal foggers, soda or dry-ice blasting rigs, and generators on site, in the truck or in storage." },
  { name: "Workers' comp", desc: "Fire scenes add unstable structures, sharp debris, respirator work and heavy contents moves. Report payroll by the work each person does; demolition and board-up crews rate differently from contents cleaners." },
  { name: "Commercial auto", desc: "Covers the box trucks and vans that haul contents to your facility and crews to board-up calls. A personal auto policy usually will not pay a claim that happens while working." },
  { name: "Mold and water work", desc: "Firefighting leaves a lot of water behind. If you also dry out and tear out moldy materials, say so, so that work is named. Our specialty market writes mold remediation contractors." },
  { name: "Additional insured and waivers", desc: "Property managers, general contractors and claims networks ask for these before you start. We put them on the certificate when you bind." },
];

const waterFaqs = [
  {
    q: "How much does water damage restoration insurance cost?",
    a: "A small owner-operator water and fire damage restoration company in Arkansas, with no employees on payroll, bound occurrence general liability with us for $1,798.86 a year with $1M per occurrence / $2M aggregate limits, including taxes, fees and association dues. Its class excludes mold remediation. It is one real policy, not an average. Payroll, revenue, sewage and mold work, program work and claims all move your price.",
  },
  moldCoverageFaq,
  {
    q: "Am I covered if mold grows after I dry a job?",
    a: "It depends on the policy wording. Many general liability policies carry a fungi or bacteria exclusion, and a water and fire restoration class can say \"no mold remediation\". Contractors pollution coverage, quoted as its own policy, is the line built for contamination claims. Ask each proposal how it treats mold that develops during or after your dry-out, and keep your S500 drying logs.",
  },
  {
    q: "Do I need pollution coverage for sewage and Category 3 water?",
    a: "If you clean up sewage backups or flood water, it is worth quoting. Many general liability policies exclude contamination claims, and claims networks may require it: one national network lists $1M pollution liability for water mitigation vendors. Ask whether the proposed policy names sewage, bacteria and mold.",
  },
  {
    q: "What do TPA and insurance-company programs require of water mitigation firms?",
    a: "Each program sets its own terms. One national claims network lists $1M/$2M general liability, $1M commercial auto, $1M workers' comp, $1M pollution liability and a $250,000 bailee policy for water mitigation and interior vendors, plus an IICRC-certified WRT technician on site for every visit. Send us the program's requirements and we quote to them.",
  },
  {
    q: "Is my drying equipment covered at the job site?",
    a: "Your own dehumidifiers, air movers, extractors and generators are covered by a tools and equipment (inland marine) policy, on site, in the truck or in storage. General liability does not cover your own equipment. Give us the total replacement value and the most you leave at one site.",
  },
];

const fireFaqs = [
  {
    q: "How much does fire damage restoration insurance cost?",
    a: "A small owner-operator water and fire damage restoration company in Arkansas, with no employees on payroll, bound occurrence general liability with us for $1,798.86 a year with $1M per occurrence / $2M aggregate limits, including taxes, fees and association dues. Fire and smoke work is within its class; mold remediation is excluded. It is one real policy, not an average. Contents you store, payroll, revenue and claims all move your price.",
  },
  {
    q: "Are customer contents covered while we clean and store them?",
    a: "Not by general liability or your own equipment policy. Customer property in your care, custody or control needs bailee coverage, which we place individually. Tell us the most you hold at once, where you store it and how it is protected. One national claims network lists a $250,000 bailee policy for its interior vendors.",
  },
  {
    q: "What if an ozone treatment damages the customer's property?",
    a: "That is a property damage claim against your general liability, so check that the policy does not exclude your odor work. EPA warns that ozone can damage rubber, electrical wire coatings and fabrics, and that high concentrations should only be used when no people or pets are present. Document occupancy, treatment times and what you removed first.",
  },
  {
    q: "What happens if we find asbestos during fire tear-out?",
    a: "Stop and follow the rules for that building. The federal asbestos NESHAP requires a thorough asbestos inspection before demolition or renovation of regulated facilities, and many states add their own. Many pollution policies limit or exclude asbestos, so tell us before binding if your crews ever handle it, and use a licensed abatement contractor where required.",
  },
  {
    q: "Can my restoration company negotiate the fire claim for the homeowner?",
    a: "Not in Texas, and check your own state. Texas Insurance Code 4102.163 bars a contractor from acting as a public adjuster or advertising to adjust claims for any property where it is providing or may provide contracting services, even with a power of attorney. Provide your estimate and scope, and leave the claim to the insured or a licensed public adjuster.",
  },
  {
    q: "Do I need pollution coverage for fire jobs?",
    a: "Usually it is worth quoting. Soot, smoke residues and cleaning chemicals can lead to contamination claims that general liability may exclude. Contractors pollution coverage is quoted as its own policy; ask which contaminants it names and whether asbestos and lead are excluded.",
  },
];

export function waterDamagePage(c: PageContent): PageContent {
  return {
    ...c,
    title: "Water Damage Restoration Insurance: $1,799/yr Bound Policy",
    metaDescription: "Water damage restoration and mitigation insurance: a real $1,799/yr bound GL policy, plus sewage, mold, drying equipment and TPA program requirements.",
    heroH1: "Water Damage Restoration & Mitigation Insurance",
    heroSub: "A water and fire damage restoration company bound general liability with us at $1,799 a year. We quote the rest of a water firm's program too: pollution for sewage and mold, drying equipment, pack-out and TPA requirements.",
    reviewedOn: RESTORATION_SPOKES_UPDATED,
    costNarrative: [
      BOUND_SENTENCE,
      "For a water mitigation firm the price moves with what you actually walk into: the share of sewage and Category 3 jobs, whether you tear out moldy materials, how much insurance-program work you take, your payroll, and your claims. That policy's class states no mold remediation, so a firm that removes mold needs that work quoted and named, with contractors pollution coverage as its own line.",
    ],
    costRows: [
      { coverage: "General liability (bound)", range: "$1,799/yr", note: "Owner-operator water and fire restoration company in Arkansas, occurrence form, $1M/$2M. Excludes mold remediation." },
      { coverage: "Contractors pollution", range: "Separate policy", note: "For sewage, Category 3 water and mold. Limit matched to your program agreements." },
      { coverage: "Mold remediation work", range: "Individual quote", note: "Quoted through our specialty market with the mold work named." },
      { coverage: "Workers' comp", range: "Priced on payroll", note: "Required in almost every state once you have employees." },
      { coverage: "Auto, drying equipment and bailee", range: "Add-on", note: "Response vehicles, your dehumidifiers and air movers, and customer contents in your care." },
    ],
    costDisclaimer: BOUND_DISCLAIMER,
    priceDrivers: [
      "Share of clean water, gray water and sewage (Category 3) jobs",
      "Whether mold tear-out is named on the policy or excluded",
      "Insurance-program and TPA work, and the limits they require",
      "Payroll by role (technicians, demolition, office)",
      "Emergency and 24-hour response, and the vehicles you run",
      "Value of drying equipment and customer contents in your care",
      "Your claims over the last 3-5 years",
    ],
    coverages: waterCoverages,
    stateFacts: [dryingFact, s500Fact, exclusionFact, networkFact, rrpFact, floridaAobFact, texasPaFact, pmFact],
    faqs: waterFaqs,
    alsoCovers: "For water mitigation, flood and sewage cleanup, structural drying and the rebuild that follows.",
  };
}

export function fireDamagePage(c: PageContent): PageContent {
  return {
    ...c,
    title: "Fire Damage Restoration Insurance: $1,799/yr Bound Policy",
    metaDescription: "Fire and smoke damage restoration insurance: a real $1,799/yr bound GL policy, plus contents pack-out, ozone, asbestos and pollution coverage questions.",
    heroH1: "Fire & Smoke Damage Restoration Insurance",
    heroSub: "A water and fire damage restoration company bound general liability with us at $1,799 a year. We also quote the coverage fire jobs lean on: contents pack-out and storage, pollution, equipment and crews.",
    reviewedOn: RESTORATION_SPOKES_UPDATED,
    costNarrative: [
      BOUND_SENTENCE,
      "Fire and smoke work is within that policy's class. What moves a fire restoration firm's price is the contents you pack out and store, odor treatments, demolition and board-up work, asbestos or lead exposure in older buildings, payroll and claims. That policy states no mold remediation, so firms that also dry out and remove moldy materials should have that work named.",
    ],
    costRows: [
      { coverage: "General liability (bound)", range: "$1,799/yr", note: "Owner-operator water and fire restoration company in Arkansas, occurrence form, $1M/$2M. Excludes mold remediation." },
      { coverage: "Contents and pack-out (bailee)", range: "Individual quote", note: "Customer property you clean, move or store." },
      { coverage: "Contractors pollution", range: "Separate policy", note: "Soot, residues and chemicals. Ask about asbestos and lead exclusions." },
      { coverage: "Workers' comp", range: "Priced on payroll", note: "Required in almost every state once you have employees." },
      { coverage: "Auto and equipment", range: "Add-on", note: "Box trucks and vans, air scrubbers, ozone and hydroxyl units, blasting rigs." },
    ],
    costDisclaimer: BOUND_DISCLAIMER,
    priceDrivers: [
      "Value of customer contents you pack out and store, and where",
      "Odor treatments you use (ozone, hydroxyl, thermal fogging)",
      "Demolition, board-up and structural work",
      "Asbestos or lead exposure in older buildings",
      "Payroll by role (technicians, contents, demolition, office)",
      "Insurance-program and TPA work, and the limits they require",
      "Your claims over the last 3-5 years",
    ],
    coverages: fireCoverages,
    stateFacts: [s700Fact, ozoneFact, asbestosFact, rrpFact, texasPaFact, networkFact, pmFact],
    faqs: fireFaqs,
    alsoCovers: "For fire and smoke cleanup, soot and odor removal, board-up, contents pack-out and cleaning.",
  };
}
