// Shared layout for the 2026 cost-data guides built from our own quotes (Kevin 12/08). Modeled on
// app/guides/roofing-and-tree-service-insurance-prices-2026. Figures come only from lib/seo/cost-data-guides-2026.ts.
import Link from "next/link";
import type { ReactNode } from "react";
import { ORG_REF, PERSON_REF, PRODUCER_NAME, PRODUCER_PATH, PHONE_DISPLAY, PHONE_E164, SITE_URL } from "@/lib/entity";
import { US_STATES } from "@/lib/encore-states";
import { COST_DATA_UPDATED, type Stat, type StateStat, type TradeCostData } from "@/lib/seo/cost-data-guides-2026";

export const usd = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const monthly = (n: number) => usd(Math.round((n / 12) * 100) / 100);
export const longDate = (iso: string) => new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));

const th = "border-b border-slate-300 bg-slate-50 px-3 py-2 text-left text-sm font-bold";
const td = "border-b border-slate-200 px-3 py-2 text-sm";

export function Table({ caption, head, rows }: { caption: string; head: string[]; rows: (string | number)[][] }) {
  return <div className="mt-5 overflow-x-auto"><table className="w-full min-w-[480px] border-collapse"><caption className="mb-2 text-left text-sm text-slate-600">{caption}</caption><thead><tr>{head.map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead><tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row" className={`${td} text-left font-semibold`}>{c}</th> : <td key={j} className={td}>{c}</td>)}</tr>)}</tbody></table></div>;
}

export function H2({ id, children }: { id: string; children: ReactNode }) {
  return <h2 id={id} className="mt-12 scroll-mt-6 text-2xl font-bold leading-8">{children}</h2>;
}
export function P({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-base leading-8 text-slate-700">{children}</p>;
}

export const STAT_HEAD = ["Group", "Businesses (n)", "Lowest", "Typical range (middle half)", "Median"];
export const statRow = (label: string, s: Stat) => [label, s.n, usd(s.low), `${usd(s.p25)} to ${usd(s.p75)}`, usd(s.median)];
export const stateRows = (rows: StateStat[]) => rows.map((r) => [US_STATES[r.abbr] ?? r.abbr, r.n, usd(r.low), `${usd(r.p25)} to ${usd(r.p75)}`, usd(r.median)]);
const STATE_HEAD = ["State", "Businesses (n)", "Lowest", "Typical range (middle half)", "Median"];

export type Section = { id: string; question: string; body: ReactNode };

export function CostDataGuide({ slug, title, description, data, summary, sections, statesNoun, drivers, methodology, quoteLinks, related }: {
  slug: string; title: string; description: string; data: TradeCostData; summary: ReactNode; sections: Section[];
  statesNoun: string; drivers: ReactNode[]; methodology: ReactNode; quoteLinks: { href: string; label: string }[]; related: { href: string; label: string }[];
}) {
  const url = `${SITE_URL}/guides/${slug}`;
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: title, description, mainEntityOfPage: url, datePublished: COST_DATA_UPDATED, dateModified: COST_DATA_UPDATED, author: PERSON_REF, publisher: ORG_REF },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Guides", item: `${SITE_URL}/guides` }, { "@type": "ListItem", position: 2, name: title, item: url }] },
  ] };
  const span = `${longDate(data.from)} to ${longDate(data.to)}`;
  const allSections: Section[] = [
    ...sections,
    ...(data.glStates.length ? [{ id: "by-state", question: `How much is it in my state?`, body: <>
      <P>States where we quoted at least five {statesNoun}. Smaller states are left out so no single business can be picked out.</P>
      <Table caption={`$1M/$2M general liability by state, cheapest quote per business, ${span} (quoted, not bound)`} head={STATE_HEAD} rows={stateRows(data.glStates)} />
    </> }] : []),
    { id: "price-drivers", question: "What drives the price?", body: <ul className="mt-4 list-disc space-y-3 pl-6 text-base leading-8 text-slate-700">{drivers.map((d, i) => <li key={i}>{d}</li>)}</ul> },
    { id: "methodology", question: "How we got these numbers", body: <>
      <P>Based on {data.quotes.toLocaleString("en-US")} quotes Cohesive ran in 2026 for {data.businesses} {statesNoun} across {data.carriers} carriers and markets, issued {span}. Source: quotes and bound policies in the Cohesive Insurance CRM, read on {longDate(COST_DATA_UPDATED)}.</P>
      <P>Every figure is a real annual price we were quoted or bound, never an estimate. We dropped quotes we withdrew, replaced or flagged as not comparable, and indications that were not a carrier price. Each business counts once per figure, at its cheapest quote, so n is the number of businesses behind that row. The typical range is the middle half of those businesses (25th to 75th percentile). General liability figures are $1M per occurrence / $2M aggregate. Quoted prices are labelled quoted; bound prices are policies a client actually bought, shown only as a summary when at least three exist.</P>
      {methodology}
      <P>Free to cite with a link to this page.</P>
      <p className="mt-6 text-sm text-slate-500">Last updated <time dateTime={COST_DATA_UPDATED}>{longDate(COST_DATA_UPDATED)}</time>.</p>
    </> },
  ];
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <div className="mx-auto max-w-3xl px-5 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-7 text-sm text-slate-600"><Link href="/guides" className="text-blue-700 hover:underline">Guides</Link><span aria-hidden="true" className="mx-2">/</span><span>Pricing data</span></nav>
      <header>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Pricing data</p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 text-lg leading-8 text-slate-700">{summary}</p>
        <p className="mt-5 text-sm text-slate-500">By Cohesive Insurance Services · licensed producer <Link href={PRODUCER_PATH} className="underline hover:text-blue-700">{PRODUCER_NAME}</Link> · Last updated <time dateTime={COST_DATA_UPDATED}>{longDate(COST_DATA_UPDATED)}</time></p>
      </header>

      <nav aria-label="On this page" className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5"><h2 className="font-bold">On this page</h2><ul className="mt-3 space-y-2 text-sm leading-6">{allSections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="text-blue-700 hover:underline">{s.question}</a></li>)}</ul></nav>

      {allSections.map((s) => <section key={s.id} aria-labelledby={s.id}><H2 id={s.id}>{s.question}</H2>{s.body}</section>)}

      <section className="mt-12 rounded-2xl border border-blue-100 bg-[#F7F9FF] p-6">
        <h2 className="text-xl font-bold">Get your own price</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">Send your revenue, payroll, the work you do and any claims, and we come back with your number.</p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-semibold">
          {quoteLinks.map((l) => <Link key={l.href} href={l.href} className="text-blue-700 underline">{l.label} →</Link>)}
          <a href={`tel:${PHONE_E164}`} className="text-blue-700 underline">Call {PHONE_DISPLAY}</a>
        </div>
      </section>

      <section aria-labelledby="related" className="mt-10">
        <h2 id="related" className="text-xl font-bold">Related data</h2>
        <ul className="mt-3 space-y-2 text-sm leading-6">{related.map((l) => <li key={l.href}><Link href={l.href} className="text-blue-700 underline">{l.label} →</Link></li>)}</ul>
      </section>
    </div>
  </main>;
}
