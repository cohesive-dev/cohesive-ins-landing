import type { Metadata } from "next";
import Link from "next/link";
import { CostDataGuide, P, STAT_HEAD, Table, longDate, monthly, statRow, usd } from "@/components/CostDataGuide";
import { CLEANING_COST_DATA as D, COST_DATA_UPDATED } from "@/lib/seo/cost-data-guides-2026";

const SLUG = "cleaning-and-janitorial-insurance-prices-2026";
const PATH = `/guides/${SLUG}`;
const TITLE = "Cleaning and janitorial insurance prices in 2026: real quotes and binds";
const res = D.segments.residential, com = D.segments.commercial, bound = D.bound.gl;
const DESCRIPTION = `Real 2026 general liability prices from ${D.businesses} cleaning businesses we quoted: lowest ${usd(D.gl.low)} a year, median ${usd(D.gl.median)}, commercial janitorial median ${usd(com.median)}, $1M/$2M. By state, policy form and bound policy.`;

export const metadata: Metadata = {
  title: "Cleaning & Janitorial Insurance Prices 2026: Real Data | Cohesive",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: PATH, modifiedTime: COST_DATA_UPDATED },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function CleaningPriceData() {
  const occ = D.forms.occurrence, cm = D.forms.claimsMade;
  return <CostDataGuide slug={SLUG} title={TITLE} description={DESCRIPTION} data={D} statesNoun="cleaning businesses"
    summary={<>The median cleaning business we quoted in 2026 was offered $1M/$2M general liability at {usd(D.gl.median)} a year, and the middle half fell between {usd(D.gl.p25)} and {usd(D.gl.p75)}. Commercial janitorial companies ran higher, at a median {usd(com.median)}. These are our own quotes for {D.businesses} cleaning and janitorial businesses from {longDate(D.from)} to {longDate(D.to)}{bound ? <>, and the {bound.n} cleaning businesses that bought general liability from us in 2026 pay a median {usd(bound.median)}</> : null}.</>}
    sections={[
      { id: "per-year", question: "How much is cleaning insurance per year in 2026?", body: <>
        <P>Across {D.gl.n} cleaning businesses, the cheapest $1M per occurrence / $2M aggregate general liability quote each one got had a median of {usd(D.gl.median)} a year, about {monthly(D.gl.median)} a month. The lowest was {usd(D.gl.low)}. Those {D.gl.n} businesses received {D.gl.quotes} general liability quotes from {D.gl.carriers} carriers.</P>
        <Table caption={`Cleaning and janitorial, $1M/$2M general liability, cheapest quote per business, ${longDate(D.from)} to ${longDate(D.to)} (quoted, not bound)`} head={STAT_HEAD} rows={[statRow("All cleaning businesses", D.gl), ...(occ ? [statRow("Occurrence form", occ)] : []), ...(cm ? [statRow("Claims-made form", cm)] : [])]} />
      </> },
      { id: "residential-vs-commercial", question: "Does commercial janitorial cost more than house cleaning?", body: <>
        <P>Yes. House and residential cleaners had a median {usd(res.median)} a year ({res.n} businesses). Commercial and office janitorial companies had a median {usd(com.median)} ({com.n} businesses), with the middle half between {usd(com.p25)} and {usd(com.p75)}. A business that does both is counted in both rows.</P>
        <Table caption="Cleaning, $1M/$2M general liability by the type of cleaning on the application (quoted, not bound)" head={STAT_HEAD} rows={[statRow("Residential / house cleaning", res), statRow("Commercial / janitorial", com)]} />
      </> },
      ...(occ && cm ? [{ id: "occurrence-vs-claims-made", question: "Is claims-made cheaper than occurrence for cleaners?", body: <>
        <P>Not in our cleaning data. The lowest cleaning quotes were occurrence policies from a market built for small owner-operated businesses, with a median {usd(occ.median)} across {occ.n} businesses. Claims-made quotes came from other carriers and started at {usd(cm.low)}, with a median {usd(cm.median)} across {cm.n} businesses. Occurrence covers an incident that happens during the policy year even if the claim comes later; claims-made covers claims made while the policy is active, so you keep it renewed or buy tail coverage when you stop.</P>
      </> }] : []),
      ...(bound ? [{ id: "bound-prices", question: "What do cleaning businesses pay once bound?", body: <>
        <P>{bound.n} cleaning businesses bought a general liability policy through us in 2026. Their median annual premium is {usd(bound.median)} and the lowest is {usd(bound.low)}.</P>
        <Table caption="Bound cleaning general liability policies, 2026, annual premium (no client names)" head={["Line", "Policies bound", "Median per year", "Lowest per year"]} rows={[["General liability", bound.n, usd(bound.median), usd(bound.low)]]} />
      </> }] : []),
    ]}
    drivers={[
      <><strong>Residential vs commercial work.</strong> Commercial janitorial had a median {usd(com.median)}, against {usd(res.median)} for residential cleaning.</>,
      <><strong>Which market will write you.</strong> The lowest quotes come from a small-business market for owner-operators. Most commercial janitorial quotes came from carriers whose prices start higher.</>,
      <><strong>Damage to the customer&apos;s property.</strong> Many cleaning policies exclude damage to property in your care, custody or control. Ask whether the cheapest quote covers it before you compare prices. <Link href="/guides/cleaning-insurance-customer-property-damage" className="text-blue-700 underline">What to ask about customer property damage</Link>.</>,
      <><strong>Revenue and payroll.</strong> General liability is rated on your revenue, and workers&apos; comp on payroll, so a growing crew raises both.</>,
    ]}
    methodology={<P>A business counts as cleaning when its application, class of work or business name is house cleaning, residential or commercial cleaning, or janitorial. Too few cleaning businesses were quoted for workers&apos; comp or commercial property to publish those lines.</P>}
    quoteLinks={[{ href: "/insurance/cleaning#quote", label: "Get a cleaning insurance quote" }]}
    related={[
      { href: "/guides/contractor-insurance-cost-by-trade-2026", label: "Contractor insurance cost by trade" },
      { href: "/guides/cleaning-insurance-customer-property-damage", label: "Does cleaning insurance cover customer property damage?" },
      { href: "/insurance/cleaning", label: "Cleaning business insurance" },
      { href: "/guides/general-contractor-and-remodeling-insurance-prices-2026", label: "General contractor and remodeling insurance prices: 2026" },
    ]} />;
}
