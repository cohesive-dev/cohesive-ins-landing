import type { Metadata } from "next";
import { CostDataGuide, P, STAT_HEAD, Table, longDate, monthly, statRow, stateRows, usd } from "@/components/CostDataGuide";
import { RESTAURANT_COST_DATA as D, COST_DATA_UPDATED } from "@/lib/seo/cost-data-guides-2026";

const SLUG = "restaurant-insurance-prices-2026";
const PATH = `/guides/${SLUG}`;
const TITLE = "Restaurant insurance prices in 2026: real quotes and binds";
const bop = D.otherLines.bop, prop = D.otherLines.property, wc = D.otherLines.wc;
const noAlc = D.segments.noAlcohol, alc = D.segments.servesAlcohol;
const boundBop = D.bound.bop, boundGl = D.bound.gl;
const DESCRIPTION = `Real 2026 restaurant insurance prices from ${D.businesses} restaurants we quoted: business owner's policy median ${bop ? usd(bop.median) : "-"} a year, general liability from ${usd(D.gl.low)}. By state, alcohol sales, coverage line and bound policy.`;

export const metadata: Metadata = {
  title: "Restaurant Insurance Prices 2026: Real Quote Data | Cohesive",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: PATH, modifiedTime: COST_DATA_UPDATED },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const STATE_HEAD = ["State", "Restaurants (n)", "Lowest", "Typical range (middle half)", "Median"];

export default function RestaurantPriceData() {
  return <CostDataGuide slug={SLUG} title={TITLE} description={DESCRIPTION} data={D} statesNoun="restaurants"
    summary={<>The median restaurant we quoted in 2026 was offered a business owner&apos;s policy (general liability and property together) at {bop ? usd(bop.median) : "-"} a year, and $1M/$2M general liability on its own at {usd(D.gl.median)}. Restaurants that serve alcohol were quoted higher. These are our own quotes for {D.businesses} restaurants, bars and cafes from {longDate(D.from)} to {longDate(D.to)}.</>}
    sections={[
      ...(bop ? [{ id: "bop-per-year", question: "How much is a restaurant business owner's policy per year?", body: <>
        <P>A business owner&apos;s policy (BOP) packages general liability with property for your contents and equipment. Across {bop.n} restaurants, the cheapest BOP quote each one got had a median of {usd(bop.median)} a year, about {monthly(bop.median)} a month, and the lowest was {usd(bop.low)}. Those restaurants received {bop.quotes} BOP quotes from {bop.carriers} carriers.</P>
        <Table caption={`Restaurants, business owner's policy, cheapest quote per business, ${longDate(D.from)} to ${longDate(D.to)} (quoted, not bound)`} head={STAT_HEAD} rows={[statRow("All restaurants", bop)]} />
      </> }] : []),
      { id: "gl-per-year", question: "How much is restaurant general liability per year?", body: <>
        <P>Across {D.gl.n} restaurants, the cheapest $1M per occurrence / $2M aggregate general liability quote each one got had a median of {usd(D.gl.median)} a year, and the lowest was {usd(D.gl.low)}. Restaurant general liability is rated mostly on food and beverage sales, so the range is wide: the middle half fell between {usd(D.gl.p25)} and {usd(D.gl.p75)}. {D.forms.occurrence ? <>Every quote with a recorded policy form was an occurrence policy ({D.forms.occurrence.n} restaurants).</> : null}</P>
        <Table caption={`Restaurants, $1M/$2M general liability, cheapest quote per business, ${longDate(D.from)} to ${longDate(D.to)} (quoted, not bound)`} head={STAT_HEAD} rows={[statRow("All restaurants", D.gl), statRow("No alcohol sales", noAlc), statRow("Serves alcohol", alc)]} />
      </> },
      { id: "alcohol", question: "Does serving alcohol raise the price?", body: <>
        <P>{alc.median > noAlc.median ? "Yes." : "Not in our data."} Restaurants with no alcohol sales had a median general liability quote of {usd(noAlc.median)} ({noAlc.n} restaurants). Restaurants that serve alcohol had a median {usd(alc.median)} ({alc.n} restaurants). Selling alcohol also needs liquor liability, which carriers quote as its own line or inside a package, so ask whether a quote includes it. Where the application did not say whether the restaurant serves alcohol, it is in the total row only.</P>
      </> },
      ...((prop || wc) ? [{ id: "other-lines", question: "What do property and workers' comp cost a restaurant?", body: <>
        <P>{prop ? <>Standalone commercial property, for restaurants that need it outside a BOP, had a median {usd(prop.median)} a year across {prop.n} restaurants. </> : null}{wc ? <>Workers&apos; comp is rated on payroll, so it varies with staff size; for the {wc.n} restaurants we quoted it had a median {usd(wc.median)}.</> : null}</P>
        <Table caption="Restaurants, other coverage lines, cheapest quote per business (quoted, not bound)" head={STAT_HEAD} rows={[...(prop ? [statRow("Commercial property", prop)] : []), ...(wc ? [statRow("Workers' comp", wc)] : [])]} />
      </> }] : []),
      ...(D.bopStates.length ? [{ id: "bop-by-state", question: "How much is a restaurant BOP in my state?", body: <>
        <P>States where we quoted a business owner&apos;s policy for at least five restaurants.</P>
        <Table caption={`Restaurant business owner's policy by state, cheapest quote per business, ${longDate(D.from)} to ${longDate(D.to)} (quoted, not bound)`} head={STATE_HEAD} rows={stateRows(D.bopStates)} />
      </> }] : []),
      ...((boundBop || boundGl) ? [{ id: "bound-prices", question: "What do restaurants pay once bound?", body: <>
        <P>{boundBop ? <>Restaurants that bought a business owner&apos;s policy through us in 2026 pay a median {usd(boundBop.median)} a year ({boundBop.n} policies for {boundBop.businesses} restaurants, lowest {usd(boundBop.low)}). </> : null}{boundGl ? <>Restaurants that bought general liability pay a median {usd(boundGl.median)} ({boundGl.n} policies, lowest {usd(boundGl.low)}).</> : null}</P>
        <Table caption="Bound restaurant policies, 2026, annual premium (no client names)" head={["Line", "Policies bound", "Median per year", "Lowest per year"]} rows={[...(boundBop ? [["Business owner's policy", boundBop.n, usd(boundBop.median), usd(boundBop.low)]] : []), ...(boundGl ? [["General liability", boundGl.n, usd(boundGl.median), usd(boundGl.low)]] : [])]} />
      </> }] : []),
    ]}
    drivers={[
      <><strong>Food and beverage sales.</strong> General liability is rated mostly on annual sales, which is why the range runs from {usd(D.gl.low)} into five figures.</>,
      <><strong>Alcohol.</strong> Restaurants that serve alcohol had a median general liability quote of {usd(alc.median)}, against {usd(noAlc.median)} without, before liquor liability.</>,
      <><strong>Building and contents.</strong> Owning the building, or a lot of equipment and inventory, raises the property side of a BOP.</>,
      <><strong>Cooking and late hours.</strong> Open-flame cooking, fryers, live entertainment and late closing all affect which carriers will quote.</>,
      <><strong>Claims history.</strong> Our quotes assume no claims in the last five years unless the owner told us otherwise.</>,
    ]}
    methodology={<P>A business counts as a restaurant when its application or class of work is a restaurant, bar, cafe, bakery, caterer or similar food service. Bound figures cover policies with status bound in 2026 and are shown only for lines with at least three policies.</P>}
    quoteLinks={[{ href: "/restaurants-quote", label: "Get a restaurant quote" }]}
    related={[
      { href: "/guides/contractor-insurance-price-index-2026", label: "2026 contractor insurance price index: real prices by trade" },
      { href: "/guides/restaurant-insurance-cost", label: "What restaurant insurance costs: real policies and quotes" },
      { href: "/guides/restaurant-workers-comp-insurance", label: "Restaurant workers' comp: what sets the price" },
      { href: "/guides/bakery-insurance-cost", label: "What bakery insurance costs" },
      { href: "/guides/coffee-shop-insurance-cost", label: "What coffee shop insurance costs" },
      { href: "/restaurant", label: "Restaurant insurance" },
    ]} />;
}
