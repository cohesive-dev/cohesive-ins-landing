import type { Metadata } from "next";
import { CostDataGuide, P, STAT_HEAD, Table, longDate, monthly, statRow, usd } from "@/components/CostDataGuide";
import { GC_COST_DATA as D, COST_DATA_UPDATED } from "@/lib/seo/cost-data-guides-2026";

const SLUG = "general-contractor-and-remodeling-insurance-prices-2026";
const PATH = `/guides/${SLUG}`;
const TITLE = "General contractor and remodeling insurance prices in 2026: real quotes and binds";
const bound = D.bound.gl, wc = D.otherLines.wc;
const DESCRIPTION = `Real 2026 general liability prices from ${D.gl.n} general contractors and remodelers we quoted: lowest ${usd(D.gl.low)} a year, median ${usd(D.gl.median)}, $1M/$2M. By state, policy form, workers' comp and bound policy.`;

export const metadata: Metadata = {
  title: "General Contractor & Remodeling Insurance Prices 2026 | Cohesive",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: PATH, modifiedTime: COST_DATA_UPDATED },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function GcPriceData() {
  const occ = D.forms.occurrence, cm = D.forms.claimsMade;
  return <CostDataGuide slug={SLUG} title={TITLE} description={DESCRIPTION} data={D} statesNoun="general contractors and remodelers"
    summary={<>The median general contractor or remodeler we quoted in 2026 was offered $1M/$2M general liability at {usd(D.gl.median)} a year, and the middle half fell between {usd(D.gl.p25)} and {usd(D.gl.p75)}. These are our own quotes for {D.businesses} general contractors and remodelers from {longDate(D.from)} to {longDate(D.to)}{bound ? <>, and the {bound.n} that bought general liability from us in 2026 pay a median {usd(bound.median)}</> : null}.</>}
    sections={[
      { id: "per-year", question: "How much is general contractor insurance per year in 2026?", body: <>
        <P>Across {D.gl.n} general contractors and remodelers, the cheapest $1M per occurrence / $2M aggregate general liability quote each one got had a median of {usd(D.gl.median)} a year, about {monthly(D.gl.median)} a month. The lowest was {usd(D.gl.low)}. Those businesses received {D.gl.quotes.toLocaleString("en-US")} general liability quotes from {D.gl.carriers} carriers.</P>
        <Table caption={`General contractors and remodelers, $1M/$2M general liability, cheapest quote per business, ${longDate(D.from)} to ${longDate(D.to)} (quoted, not bound)`} head={STAT_HEAD} rows={[statRow("All general contractors and remodelers", D.gl), ...(occ ? [statRow("Occurrence form", occ)] : []), ...(cm ? [statRow("Claims-made form", cm)] : [])]} />
      </> },
      ...(occ && cm ? [{ id: "occurrence-vs-claims-made", question: "Is claims-made cheaper than occurrence?", body: <>
        <P>Yes. Claims-made quotes had a median {usd(cm.median)} across {cm.n} businesses, against {usd(occ.median)} for occurrence across {occ.n}. Occurrence covers damage or injury that happens during the policy year even if the claim comes years later, which matters for completed work. Claims-made covers claims made while the policy is active, so you keep it renewed or buy tail coverage when you stop. Many general contractors and property owners require occurrence from their subcontractors.</P>
      </> }] : []),
      ...(wc ? [{ id: "workers-comp", question: "What does workers' comp cost a general contractor?", body: <>
        <P>Workers&apos; comp is rated on payroll, so it varies far more than general liability. For the {wc.n} general contractors and remodelers we quoted for workers&apos; comp, the cheapest quote per business had a median {usd(wc.median)} a year and a lowest of {usd(wc.low)}.</P>
        <Table caption="General contractors and remodelers, workers' comp, cheapest quote per business (quoted, not bound)" head={STAT_HEAD} rows={[statRow("Workers' comp", wc)]} />
      </> }] : []),
      ...(bound ? [{ id: "bound-prices", question: "What do general contractors pay once bound?", body: <>
        <P>{bound.n} general contractors and remodelers bought a general liability policy through us in 2026. Their median annual premium is {usd(bound.median)} and the lowest is {usd(bound.low)}.</P>
        <Table caption="Bound general contractor and remodeler general liability policies, 2026, annual premium (no client names)" head={["Line", "Policies bound", "Median per year", "Lowest per year"]} rows={[["General liability", bound.n, usd(bound.median), usd(bound.low)]]} />
      </> }] : []),
    ]}
    drivers={[
      <><strong>Revenue and subcontracted work.</strong> General liability is rated on gross receipts, and work you pay subcontractors for is usually rated too unless they carry their own insurance.</>,
      <><strong>Policy form.</strong> Claims-made had a median {cm ? usd(cm.median) : "-"} against {occ ? usd(occ.median) : "-"} for occurrence.</>,
      <><strong>The work you do yourself.</strong> Roofing, structural and new residential construction are rated very differently from interior remodeling. Businesses whose main work is roofing or tree work are not in this data.</>,
      <><strong>State.</strong> The lowest and median quote differ by state; see the table above for states with at least five businesses.</>,
      <><strong>Payroll, for workers&apos; comp.</strong> Workers&apos; comp is priced per $100 of payroll by the class of work.</>,
    ]}
    methodology={<P>A business counts as a general contractor or remodeler when its class of work is general contractor, remodeling or renovation. Businesses whose main work is roofing or tree work are excluded; they have their own price data. Too few were quoted for a business owner&apos;s policy or commercial property to publish those lines.</P>}
    quoteLinks={[{ href: "/insurance/general-contractor#quote", label: "Get a general contractor quote" }, { href: "/insurance/remodeler#quote", label: "Get a remodeler quote" }]}
    related={[
      { href: "/guides/contractor-insurance-price-index-2026", label: "2026 contractor insurance price index: real prices by trade" },
      { href: "/guides/general-contractor-insurance-cost-2026-data", label: "General contractor insurance cost: 2026 data by revenue" },
      { href: "/guides/contractor-insurance-cost-by-trade-2026", label: "Contractor insurance cost by trade" },
      { href: "/guides/workers-comp-insurance-for-remodelers", label: "Workers' comp for remodelers" },
      { href: "/insurance/general-contractor", label: "General contractor insurance" },
      { href: "/guides/roofing-and-tree-service-insurance-prices-2026", label: "Roofing and tree service insurance prices: 2026" },
    ]} />;
}
