import type { StateGuide } from "./data";

// Researched tree-service state guides (Kevin approved 2026-12-08, no reviews).
// Every legal fact below was read on the linked official page on 2026-12-08. Each section says
// whether a rule is a state law, a city or county rule, or a customer contract term.
// Prices come only from read-only CRM queries on 2026-12-08 (QC-verified tree-class general
// liability quotes and bound policies); they are single real examples, never averages or rates.
// Facts we could not verify were left out rather than guessed.

const CHECKED_ON = "2026-12-08";

// N = count of QC-verified $1,271.18 claims-made tree GL quotes in the state (read-only CRM, 2026-12-08).
// These are separate applications from the national ~$300K example in contractors.ts; same premium.
const priceBody = (state: string, quotes: number, boundLine: string) => [
  `The lowest tree-service general liability price we have seen in ${state} is $1,271.18 per year for claims-made coverage with $1 million each claim and $2 million aggregate limits. We have ${quotes} real ${state} quotes at that price, on tree-service applications with about $150,000 to $200,000 of yearly gross receipts and no subcontractors. That is our lowest real price, not a ${state} average or rate. ${boundLine}`,
  `The lowest occurrence-form quote we have in ${state} is $1,706.85 per year. Removals, climbing heights, crane use, payroll and claims history can all raise the price.`,
];

export const TREE_STATE_GUIDES: Record<string, StateGuide> = {
  georgia: {
    heading: "Georgia tree service rules and risks",
    checkedOn: CHECKED_ON,
    intro:
      "What Georgia law, Georgia cities and utilities actually ask of a tree crew, with the official page for each point.",
    sections: [
      {
        title: "No state arborist license (state agency)",
        body: [
          "The Georgia Forestry Commission says the state does not license or certify arborists, and it tells homeowners to ask a tree company for proof of workers' comp and liability insurance. Expect customers to ask for a certificate before you start.",
          "Spraying is different. Applying pesticides for hire on someone else's property needs both a Commercial Pesticide Applicator License and a Pesticide Contractor License from the Georgia Department of Agriculture. Tree and shrub work falls under Category 24, Ornamental and Turf.",
        ],
        sources: [
          { label: "Georgia Forestry Commission: certified tree professionals", href: "https://gatrees.org/urban-community-forestry/certified-tree-professionals/" },
          { label: "Georgia Department of Agriculture: pest control FAQ", href: "https://agr.georgia.gov/pest-control-faq" },
          { label: "Georgia Department of Agriculture: applicator categories", href: "https://agr.georgia.gov/pesticide-applicator-license-categories" },
        ],
      },
      {
        title: "Workers' comp counts officers and part-timers (state law)",
        body: [
          "The State Board of Workers' Compensation counts regular part-time workers, corporate officers and LLC members toward the three-employee threshold, so a small crew can cross it sooner than expected.",
        ],
        sources: [
          { label: "State Board of Workers' Compensation: insurance FAQs", href: "https://sbwc.georgia.gov/frequently-asked-questions/workers-compensation-insurance-faqs" },
        ],
      },
      {
        title: "Power lines and city permits (state law and city rules)",
        body: [
          "Under Georgia's High-Voltage Safety Act, crews working within 10 feet of lines over 750 volts must notify the Utilities Protection Center through 811, and the City of Albany notes at least 72 hours' notice. Georgia Power says removals and limbs over 3 inches near service lines are the property owner's job, which is often where a private tree crew is hired.",
          "Cities add their own rules. Sandy Springs requires a permit to remove trees 18 inches in diameter or larger (10 inches for dogwoods and redbuds), and dead or hazardous trees need documentation sent to the City Arborist.",
        ],
        sources: [
          { label: "Georgia Power: power line safety", href: "https://www.georgiapower.com/about/safety/electric-safety/power-line-safety.html" },
          { label: "City of Albany: utility line safety", href: "https://www.albanyga.gov/City-Services/Utilities/Utility-Operations/Light/Utility-Line-Safety" },
          { label: "Georgia Power: tree management", href: "https://www.georgiapower.com/about/grid-reliability/land-tree-management/contact-us.html" },
          { label: "City of Sandy Springs: tree removal permits", href: "https://www.sandyspringsga.gov/tree-removal-permits/" },
        ],
      },
      {
        title: "Storm and pest risk",
        body: [
          "Emerald ash borer was found in DeKalb and Fulton counties in 2013 and had reached 53 counties by the Forestry Commission's 2023 update. Hurricane Helene in 2024 crossed 8.9 million acres of Georgia forestland. Dead ash and storm-damaged trees are harder, riskier removals, and underwriters ask about them.",
        ],
        sources: [
          { label: "Georgia Forestry Commission: emerald ash borer", href: "https://gatrees.org/emerald-ash-borer-eab/" },
          { label: "Georgia Forestry Commission: Hurricane Helene timber impact", href: "https://gatrees.org/resources/hurricane-helene-timber-impact-assessment-2024" },
        ],
      },
      {
        title: "Lowest real Georgia price",
        body: priceBody(
          "Georgia",
          20,
          "None of those quotes has been bound. Georgia tree services have bound claims-made general liability with us at $1,371.18 per year, in November and December 2026.",
        ),
      },
    ],
  },

  illinois: {
    heading: "Illinois tree service rules and risks",
    checkedOn: CHECKED_ON,
    intro:
      "The Illinois rules that most often come up for tree crews, split into state law and village licenses, with the official page for each.",
    sections: [
      {
        title: "Pesticide license for spraying (state agency)",
        body: [
          "The Illinois Department of Agriculture requires a commercial license for anyone who uses or supervises the use of pesticides for hire. Its Ornamental category covers pesticide use on trees, shrubs and ornamental plantings, so plant health care work needs it even if pruning does not.",
        ],
        sources: [
          { label: "Illinois Department of Agriculture: pesticide certification and licensing", href: "https://agr.illinois.gov/pesticides/certification-and-licensing.html" },
        ],
      },
      {
        title: "Who can skip workers' comp (state law)",
        body: [
          "The Illinois Workers' Compensation Commission says sole proprietors, business partners, corporate officers and LLC members may exempt themselves. Any other worker, even one part-timer, must be covered.",
        ],
        sources: [
          { label: "Illinois Workers' Compensation Commission: insurance", href: "https://iwcc.illinois.gov/about/insurance.html" },
        ],
      },
      {
        title: "Village tree licenses and certificates (local rules)",
        body: [
          "Illinois has no single tree contractor registration, so licensing happens village by village. Lincolnwood asks tree removal contractors for a $10,000 bond, a $1,000,000 certificate of insurance naming the Village as additional insured and certificate holder, and a $100 contractor license. Downers Grove issues a Tree Removal License, and its application requires a certificate of insurance with the carrier and policy number.",
          "Check the village where the job is before quoting it; a missing additional insured endorsement can hold up the license.",
        ],
        sources: [
          { label: "Village of Lincolnwood: contractor license requirements", href: "https://www.lincolnwoodil.org/DocumentCenter/View/2226/Contractor-License-Requirements" },
          { label: "Village of Downers Grove: tree removal license application", href: "https://cdn.downers.us/public/docs/busLicense/TreeRemovalApplication_Fillable.pdf" },
        ],
      },
      {
        title: "Stump grinding and JULIE (state law)",
        body: [
          "Digging out stumps, and grinding below grade, can count as excavation. Under the Illinois Underground Utility Facilities Damage Prevention Act, excavators notify JULIE at least 2 and no more than 10 days before starting.",
        ],
        sources: [
          { label: "220 ILCS 50/4 (Illinois General Assembly)", href: "https://ftp.ilga.gov/ILCS/Ch%200220/Act%200050/022000500K4.html" },
        ],
      },
      {
        title: "Emerald ash borer",
        body: [
          "Emerald ash borer was first found in Illinois in June 2006 in Kane County. Dead and declining ash is brittle, which makes removals riskier, and underwriters ask how much of your work is removals.",
        ],
        sources: [
          { label: "Illinois Department of Agriculture: emerald ash borer", href: "https://agr.illinois.gov/insects/pests/emeraldashborer.html" },
        ],
      },
      {
        title: "Lowest real Illinois price",
        body: priceBody("Illinois", 8, "None of those quotes has been bound yet."),
      },
    ],
  },

  pennsylvania: {
    heading: "Pennsylvania tree service rules and risks",
    checkedOn: CHECKED_ON,
    intro:
      "Pennsylvania rules for tree crews from the state, the Attorney General and the two largest cities, with the official page for each.",
    sections: [
      {
        title: "Home improvement registration (state law)",
        body: [
          "Pennsylvania's Home Improvement Consumer Protection Act counts work on land next to a private home over $500, including removal and landscaping, as home improvement. Contractors with under $5,000 of that work in the prior tax year are not covered. Registered contractors must carry at least $50,000 of personal injury and $50,000 of property damage liability coverage. Landscapers certified by the Department of Agriculture under the Plant Pest Act are excluded from the landscaping part. The Attorney General runs registration online.",
        ],
        sources: [
          { label: "Act 132 of 2008, section 2 (definitions)", href: "https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?txtType=PDF&SessYr=2008&SessInd=0&ActNum=0132.&chpt=000.&subchpt=000.&sctn=002.&subsctn=000." },
          { label: "Act 132 of 2008, section 4 (registration)", href: "https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?txtType=PDF&SessYr=2008&SessInd=0&ActNum=0132.&chpt=000.&subchpt=000.&sctn=004.&subsctn=000." },
          { label: "Pennsylvania Attorney General: contractor registration", href: "https://www.attorneygeneral.gov/home-improvement-contractor-registration/" },
        ],
      },
      {
        title: "Workers' comp and pesticides (state law)",
        body: [
          "Workers' comp is required once you have one employee. Sole proprietors, general partners and executive officers who are granted an exclusion can be left off.",
          "Spraying trees for hire needs a commercial applicator certification, Category 6 covers ornamental and shade trees, and the applicator must work for a business holding a pesticide business license.",
        ],
        sources: [
          { label: "PA Department of Labor and Industry: workers' comp compliance", href: "https://www.pa.gov/agencies/dli/resources/for-employers-and-educators/workers--compensation-for-employers/workers--compensation-compliance.html" },
          { label: "PA Department of Agriculture: pesticide applicators", href: "https://www.pa.gov/agencies/pda/plants-land-water/plant-industry/pesticide-programs/pesticide-applicators-registered-technicians-and-certification-exams.html" },
        ],
      },
      {
        title: "Spotted lanternfly permit (state rule)",
        body: [
          "Businesses that move regulated articles, which include logs, brush and wood, in or out of the quarantine need a Spotted Lanternfly permit, and a manager or supervisor completes a free training course.",
        ],
        sources: [
          { label: "PA Department of Agriculture: do I need a permit?", href: "https://www.pa.gov/agencies/pda/plants-land-water/spotted-lanternfly/spotted-lanternfly-program-information/businesses/do-i-need-a-permit.html" },
        ],
      },
      {
        title: "City street tree permits (local rules)",
        body: [
          "Philadelphia requires contractors to get a street tree work permit from Parks and Recreation. Pittsburgh requires a street tree permit, and the work must be supervised by an ISA Certified Arborist.",
        ],
        sources: [
          { label: "City of Philadelphia: street tree maintenance", href: "https://www.phila.gov/services/trees-parks-the-environment/tree-related-services/request-street-tree-maintenance/" },
          { label: "City of Pittsburgh: forestry FAQ", href: "https://www.pittsburghpa.gov/Recreation-Events/Forestry/Forestry-FAQ" },
        ],
      },
      {
        title: "Ash and storm risk",
        body: [
          "The Department of Conservation and Natural Resources says emerald ash borer threatens Pennsylvania's 308 million ash trees and has been found in nearly every county. Dead ash and storm-damaged trees are the removals underwriters ask about most.",
        ],
        sources: [
          { label: "PA DCNR: emerald ash borer", href: "https://www.pa.gov/agencies/dcnr/conservation/forests-and-tree/insects-and-diseases/emerald-ash-borer.html" },
          { label: "Ready PA: storms", href: "https://www.pa.gov/agencies/ready/hazards/storms" },
        ],
      },
      {
        title: "Lowest real Pennsylvania price",
        body: priceBody("Pennsylvania", 20, "None of those quotes has been bound yet."),
      },
    ],
  },

  wisconsin: {
    heading: "Wisconsin tree service rules and risks",
    checkedOn: CHECKED_ON,
    intro:
      "The Wisconsin rules and seasonal risks that matter to tree crews, split into state law, state guidance and city licenses, with the official page for each.",
    sections: [
      {
        title: "Pesticide licenses for spraying (state rule)",
        body: [
          "To treat trees for hire, the Department of Agriculture, Trade and Consumer Protection requires three things: category certification (renewed every 5 years), an Individual Commercial Applicator License (renewed yearly) and, if you own the business, a Pesticide Business License. No application is allowed until all three are in place.",
        ],
        sources: [
          { label: "Wisconsin DATCP: commercial applicator licensing", href: "https://datcp.wi.gov/Pages/Licenses_Permits/CommercialApplicator.aspx" },
        ],
      },
      {
        title: "When workers' comp starts (state law)",
        body: [
          "The Department of Workforce Development counts part-time workers toward the three-employee rule, and coverage is required from the day the third worker is hired. A smaller crew that pays $500 or more in gross wages in a calendar quarter must have coverage by the 10th day of the first month of the next quarter.",
        ],
        sources: [
          { label: "Wisconsin DWD: employer workers' comp requirements", href: "https://dwd.wisconsin.gov/wc/employers/" },
        ],
      },
      {
        title: "City tree licenses (local rules)",
        body: [
          "Wisconsin's Dwelling Contractor credential is for pulling building permits on one- and two-family homes and does not mention tree work. Licensing happens locally instead. Richland Center, for example, requires a Tree Cutter License for anyone removing or trimming trees for hire in the city, with a certificate of insurance showing at least $1,000,000 bodily injury and $100,000 property damage liability.",
        ],
        sources: [
          { label: "City of Richland Center: tree cutter license", href: "https://www.richlandcenterwi.gov/node/4409" },
          { label: "Wisconsin DSPS: dwelling contractor", href: "https://dsps.wi.gov/a-z-professions-list/dwelling-contractor-dc/" },
        ],
      },
      {
        title: "Oak wilt season (state guidance)",
        body: [
          "The Department of Natural Resources says oak wilt spreads most easily from April through July. Its guidelines recommend avoiding oak pruning then, or applying wound sealer right after each cut if pruning cannot wait. This is guidance, not a statewide law, but cities and towns may have their own oak wilt ordinances.",
        ],
        sources: [
          { label: "Wisconsin DNR: oak wilt", href: "https://dnr.wisconsin.gov/topic/ForestHealth/OakWilt.html" },
        ],
      },
      {
        title: "Ash removals and stump digging",
        body: [
          "Emerald ash borer was first confirmed in Wisconsin in 2008 and has been found in all 72 counties. The state quarantine was rescinded in 2023, but some neighboring states, including Minnesota, still restrict ash wood and firewood from Wisconsin. Before digging out stumps, the Public Service Commission says to notify Diggers Hotline at 811 at least 3 days before you excavate.",
        ],
        sources: [
          { label: "Wisconsin DATCP: emerald ash borer", href: "https://datcp.wi.gov/Pages/Programs_Services/EAB.aspx" },
          { label: "Public Service Commission of Wisconsin: Diggers Hotline", href: "https://psc.wi.gov/Pages/ForConsumers/DiggersHotline.aspx" },
        ],
      },
      {
        title: "Lowest real Wisconsin price",
        body: priceBody("Wisconsin", 7, "None of those quotes has been bound yet."),
      },
    ],
  },

  "new-jersey": {
    heading: "New Jersey tree service rules and risks",
    checkedOn: CHECKED_ON,
    intro:
      "Beyond Board of Tree Experts registration: who is exempt, what workers' comp covers, and the quarantine and city rules that touch tree crews, each with its official page.",
    sections: [
      {
        title: "Who the tree licensing act exempts (state law)",
        body: [
          "The Tree Experts and Tree Care Operators Licensing Act requires one licensed tree expert or tree care operator at the main office and at each branch, and out-of-state businesses working in New Jersey must register too. Its exemptions include utilities and their line clearance contractors, and ground-based landscape maintenance that uses no climbing, lifts, cranes or rigging and removes no tree over 6 inches in diameter. If your crew climbs or rigs, the exemption does not apply. First violations can bring fines of up to $1,000.",
        ],
        sources: [
          { label: "Tree Experts and Tree Care Operators Licensing Act (P.L. 2009, c.237)", href: "https://www.nj.gov/njbte/pdf/Tree_Experts_and_Tree_Care_Operators_Licensing_Act.pdf" },
          { label: "NJ Board of Tree Experts: information for businesses", href: "https://www.nj.gov/njbte/operators/information-for-businesses" },
        ],
      },
      {
        title: "Workers' comp for every employer (state law)",
        body: [
          "New Jersey requires workers' comp for all employers, including out-of-state employers whose workers are on New Jersey jobs. Corporate officers count as employees; LLC members, partners and a sole proprietor are not covered automatically. Penalties can reach $5,000 for each 10-day period without coverage.",
        ],
        sources: [
          { label: "NJ Department of Labor: employer requirements", href: "https://www.nj.gov/labor/workerscompensation/employer-requirements/" },
        ],
      },
      {
        title: "Spotted lanternfly permit (state rule)",
        body: [
          "Every New Jersey county is under the spotted lanternfly quarantine. Logs, stumps and tree parts are regulated articles, so businesses moving them need a permit and training.",
        ],
        sources: [
          { label: "NJ Department of Agriculture: spotted lanternfly business resources", href: "https://www.nj.gov/agriculture/divisions/pi/prog/pests-diseases/spotted-lanternfly/business-resources" },
        ],
      },
      {
        title: "City tree permits (local rules)",
        body: [
          "Hoboken requires a permit to cut, trim or climb a street tree, and the work must be done by a licensed tree expert or tree care operator. Other towns have their own shade tree rules, so check before you quote.",
        ],
        sources: [
          { label: "City of Hoboken: tree permits", href: "https://www.hobokennj.gov/faqs/what-do-i-need-a-tree-permit-for" },
        ],
      },
      {
        title: "Ash and line work risk",
        body: [
          "Emerald ash borer was confirmed in Somerset County in May 2014. The state health department's fatality report on a tree worker recommends line clearance training for anyone working near power lines, a point underwriters also ask about.",
        ],
        sources: [
          { label: "NJ Department of Agriculture: EAB confirmed (2014)", href: "https://www.nj.gov/agriculture/news/press/2014/press140521a.shtml" },
          { label: "NJ Department of Health: tree worker fatality report", href: "https://nj.gov/health/workplacehealthandsafety/documents/fatal-injuries/13nj074.pdf" },
        ],
      },
      {
        title: "Lowest real New Jersey price",
        body: priceBody(
          "New Jersey",
          9,
          "None of those quotes has been bound. A New Jersey tree service bound claims-made general liability with us at $1,371.18 per year in December 2026, which meets the Board's $1 million minimum.",
        ),
      },
    ],
  },

  colorado: {
    heading: "Colorado tree service rules and risks",
    checkedOn: CHECKED_ON,
    intro:
      "Colorado has no statewide tree license, but its Front Range cities do, and several set insurance minimums. Each point links to the official page.",
    sections: [
      {
        title: "City tree licenses and insurance minimums (local rules)",
        body: [
          "Colorado Springs requires a City Forestry exam and a tree service license, with $1 million per occurrence and $2 million aggregate general liability plus $1 million workers' comp employer's liability, naming the City as certificate holder. Lakewood requires written and field tests unless you hold a Denver or Aurora license, general liability of $1 million per occurrence, $500,000 combined single limit auto, and workers' comp or a notarized waiver, with the City as certificate holder.",
          "Denver licenses anyone who prunes or removes trees for pay, with testing. Fort Collins requires a license for pruning or removal 10 feet or more above the ground. Boulder licenses certified arborists and tree contractors and checks insurance.",
        ],
        sources: [
          { label: "City of Colorado Springs: tree service license", href: "https://coloradosprings.gov/city-clerk/page/tree-service-license" },
          { label: "City of Lakewood: tree contractor information", href: "https://www.lakewoodco.gov/Government/Departments/Community-Resources/Parks-Forestry-and-Open-Space/Forestry-and-Horticulture/Forestry/Tree-Contractor-Information" },
          { label: "City and County of Denver: tree contractor resources", href: "https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Parks-Recreation/Park-Operations-Forestry-Open-Space-Management/Office-of-the-City-Forester/Tree-Requirements-and-Rules/Contractor-Resources" },
          { label: "City of Fort Collins: arborists", href: "https://fortcollins.gov/Services/Forestry/Arborists" },
          { label: "City of Boulder: arborists and tree contractors", href: "https://bouldercolorado.gov/services/arborists-and-tree-contractors" },
        ],
      },
      {
        title: "Pesticide business license (state law)",
        body: [
          "Applying pesticides for hire needs a commercial applicator business license from the Colorado Department of Agriculture under the Pesticide Applicators' Act, with at least $400,000 of liability insurance on file.",
        ],
        sources: [
          { label: "Colorado Department of Agriculture: commercial applicators", href: "https://ag.colorado.gov/commercial-applicators" },
        ],
      },
      {
        title: "Power lines (state law)",
        body: [
          "Colorado's overhead line safety law keeps work at least 10 feet from high-voltage lines unless the utility is notified first. In January 2026 the Colorado Supreme Court held that this duty falls on the business doing the work.",
        ],
        sources: [
          { label: "Colorado Supreme Court opinion 23SC659", href: "https://www.coloradojudicial.gov/system/files/opinions-2026-01/23SC659.pdf" },
        ],
      },
      {
        title: "Snow and pest risk",
        body: [
          "Emerald ash borer was first confirmed in Boulder in September 2013. The Colorado State Forest Service warns that snow-damaged trees touching lines are a job for the utility. Heavy spring snow brings storm work that underwriters ask about.",
        ],
        sources: [
          { label: "Colorado State Forest Service: emerald ash borer", href: "https://csfs.colostate.edu/2018/03/22/emerald-ash-borer-detected-lyons/" },
          { label: "Colorado State Forest Service: snow-damaged trees", href: "https://csfs.colostate.edu/2022/05/23/take-care-dealing-with-snow-damaged-trees-2/" },
        ],
      },
      {
        title: "Lowest real Colorado price",
        body: priceBody(
          "Colorado",
          8,
          "One of those Colorado quotes was bound in November 2026, for a tree service with no employees on $200,000 of receipts. Its limits meet the Colorado Springs $1 million and $2 million minimums.",
        ),
      },
    ],
  },
};
