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
// Wholesaler and client names are never published. Released in #156 (2026-12-08).

export const RESTORATION_MOLD_UPDATED = "2026-12-08";
export const RESTORATION_MOLD_SLUGS = ["restoration", "mold-remediation"];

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
  const other = slug === "restoration" ? "mold-remediation" : "restoration";
  const otherName = other === "restoration" ? "Water and fire restoration insurance" : "Mold remediation insurance";
  const links = [
    ...(stateSlug ? [{ label: `${otherName} in ${stateName}`, href: `/insurance/${other}/${stateSlug}` }] : []),
    { label: otherName, href: `/insurance/${other}` },
    ...(stateSlug ? [{ label: `${slug === "restoration" ? "Restoration" : "Mold remediation"} insurance nationally`, href: `/insurance/${slug}` }] : []),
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
