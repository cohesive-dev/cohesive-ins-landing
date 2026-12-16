import type { Metadata } from "next";
import { CostDataGuide, P, STAT_HEAD, Table, longDate, monthly, statRow, usd } from "@/components/CostDataGuide";
import { SNOW_COST_DATA as D, COST_DATA_UPDATED } from "@/lib/seo/cost-data-guides-2026";

const SLUG = "snow-removal-insurance-prices-2026";
const PATH = `/guides/${SLUG}`;
const TITLE = "Snow removal insurance prices in 2026: real quotes";
const DESCRIPTION = `Real 2026 general liability prices from ${D.businesses} snow removal and plowing businesses we quoted: lowest ${usd(D.gl.low)} a year, median ${usd(D.gl.median)}, $1M/$2M. By policy form and state.`;

export const metadata: Metadata = {
  title: "Snow Removal Insurance Prices 2026: Real Quote Data | Cohesive",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: PATH, modifiedTime: COST_DATA_UPDATED },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export default function SnowPriceData() {
  const occ = D.forms.occurrence, cm = D.forms.claimsMade;
  return <CostDataGuide slug={SLUG} title={TITLE} description={DESCRIPTION} data={D} statesNoun="snow removal businesses"
    summary={<>The median snow removal business we quoted in 2026 was offered $1M/$2M general liability that covers snow work at {usd(D.gl.median)} a year, and the lowest was {usd(D.gl.low)}. These are our own quotes for {D.businesses} snow plowing and snow removal businesses, most of them landscapers who plow in winter, from {longDate(D.from)} to {longDate(D.to)}.</>}
    sections={[
      { id: "per-year", question: "How much is snow removal insurance per year in 2026?", body: <>
        <P>Across {D.gl.n} snow removal businesses, the cheapest $1M per occurrence / $2M aggregate general liability quote that included snow work had a median of {usd(D.gl.median)} a year, about {monthly(D.gl.median)} a month. The middle half fell between {usd(D.gl.p25)} and {usd(D.gl.p75)}. Those businesses received {D.gl.quotes} quotes from {D.gl.carriers} carriers that agreed to cover snow work.</P>
        <Table caption={`Snow removal, $1M/$2M general liability including snow work, cheapest quote per business, ${longDate(D.from)} to ${longDate(D.to)} (quoted, not bound)`} head={STAT_HEAD} rows={[statRow("All snow removal businesses", D.gl), ...(cm ? [statRow("Claims-made form", cm)] : []), ...(occ ? [statRow("Occurrence form", occ)] : [])]} />
      </> },
      ...(occ && cm ? [{ id: "occurrence-vs-claims-made", question: "Is claims-made cheaper for snow removal?", body: <>
        <P>Yes. Claims-made quotes had a median {usd(cm.median)} across {cm.n} businesses; occurrence quotes had a median {usd(occ.median)} across {occ.n}. Occurrence covers a slip-and-fall that happens during the policy year even if the claim comes later; claims-made covers claims made while the policy is active, so you keep it renewed or buy tail coverage when you stop. Many property managers ask for occurrence.</P>
      </> }] : []),
      { id: "how-snow-is-covered", question: "How is snow plowing covered?", body: <>
        <P>Most of the businesses in this sample were rated as landscaping with a snow operations endorsement added, rather than as a separate snow class. On some quotes that endorsement printed its own snow figure (for example $25,000) next to the $1M/$2M general liability limits. Read the snow wording on any quote you compare, and ask what limit applies to a slip-and-fall on a lot you plowed.</P>
        <P>Some small-business markets we use for landscapers exclude snow plowing outright, so their prices are not in this data.</P>
      </> },
    ]}
    drivers={[
      <><strong>Whether snow work is covered at all.</strong> A landscaping policy without a snow endorsement can be cheaper, but it does not cover plowing.</>,
      <><strong>Policy form.</strong> Claims-made had a median {cm ? usd(cm.median) : "-"} against {occ ? usd(occ.median) : "-"} for occurrence.</>,
      <><strong>Revenue.</strong> General liability is rated on revenue, including your snow season.</>,
      <><strong>Lots and contracts.</strong> Commercial lots, contracts that make you responsible for slip-and-falls, and salting all affect what a carrier will offer.</>,
    ]}
    methodology={<P>A business counts as snow removal when its quote included snow operations coverage and its name or class of work shows snow plowing, snow removal or landscaping with snow. Two markets quoted snow work in this period. Too few snow businesses have bound with us yet to publish a bound price, and too few were quoted for workers&apos; comp or commercial auto.</P>}
    quoteLinks={[{ href: "/insurance/snow-removal#quote", label: "Get a snow removal quote" }]}
    related={[
      { href: "/guides/contractor-insurance-price-index-2026", label: "2026 contractor insurance price index: real prices by trade" },
      { href: "/insurance/snow-removal", label: "Snow removal insurance" },
      { href: "/insurance/landscaper", label: "Landscaper insurance" },
      { href: "/guides/contractor-insurance-cost-by-trade-2026", label: "Contractor insurance cost by trade" },
      { href: "/guides/roofing-and-tree-service-insurance-prices-2026", label: "Roofing and tree service insurance prices: 2026" },
    ]} />;
}
