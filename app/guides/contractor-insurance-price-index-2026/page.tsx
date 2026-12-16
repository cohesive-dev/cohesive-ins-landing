import type { Metadata } from "next";
import Link from "next/link";
import { ORG_REF, PERSON_REF, PRODUCER_NAME, PRODUCER_PATH, PHONE_DISPLAY, PHONE_E164, SITE_URL } from "@/lib/entity";
import { FOCUS_ROWS, OTHER_ROWS, PRICE_INDEX_FAQS, PRICE_INDEX_PATH, PRICE_INDEX_UPDATED, APPROVED_2026_12, fmt, perMonth, type IndexRow } from "@/lib/seo/price-index-2026";

// 2026 Contractor Insurance Price Index (Kevin 2026-12-16). Figures come only from lib/seo/price-index-2026.ts.
const TITLE = "2026 Contractor Insurance Price Index";
const SEO_TITLE = "How Much Is Contractor Insurance? 2026 Price Index | Cohesive";
const DESCRIPTION = `What contractors really pay for insurance in 2026: roofing from ${fmt(APPROVED_2026_12.roofOccurrence)}/yr, tree service ${fmt(APPROVED_2026_12.tree)}/yr, restoration ${fmt(APPROVED_2026_12.restoration)}/yr bound. Real bound policies and quotes, updated December 2026.`;
const UPDATED_LABEL = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(new Date(`${PRICE_INDEX_UPDATED}T00:00:00Z`));

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PRICE_INDEX_PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, type: "article", url: PRICE_INDEX_PATH, modifiedTime: PRICE_INDEX_UPDATED },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const th = "border-b border-slate-300 bg-slate-50 px-3 py-2 text-left text-sm font-bold";
const td = "border-b border-slate-200 px-3 py-2 text-sm";

function IndexTable({ caption, rows }: { caption: string; rows: IndexRow[] }) {
  return <div className="mt-5 overflow-x-auto">
    <table className="w-full min-w-[560px] border-collapse">
      <caption className="mb-2 text-left text-sm text-slate-600">{caption}</caption>
      <thead><tr>{["Business type", "Price per year", "About per month", "Bound or quote", "Coverage", "Real example"].map((h) => <th key={h} scope="col" className={th}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={`${r.trade}-${r.usd}`}>
        <th scope="row" className={`${td} text-left font-semibold`}><Link href={r.href} className="text-blue-700 underline">{r.trade}</Link></th>
        <td className={`${td} font-semibold`}>{fmt(r.usd)}</td>
        <td className={td}>{perMonth(r.usd)}</td>
        <td className={td}>{r.kind}</td>
        <td className={td}>{r.coverage}</td>
        <td className={td}>{r.basis}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}

export default function PriceIndexPage() {
  const url = `${SITE_URL}${PRICE_INDEX_PATH}`;
  const rows = [...FOCUS_ROWS, ...OTHER_ROWS];
  const structuredData = { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: TITLE, description: DESCRIPTION, mainEntityOfPage: url, datePublished: PRICE_INDEX_UPDATED, dateModified: PRICE_INDEX_UPDATED, author: PERSON_REF, publisher: ORG_REF },
    { "@type": "Dataset", name: TITLE, description: DESCRIPTION, url, creator: ORG_REF, dateModified: PRICE_INDEX_UPDATED, spatialCoverage: "United States", license: "https://creativecommons.org/licenses/by/4.0/", isAccessibleForFree: true, variableMeasured: ["Annual insurance premium in US dollars, labelled bound policy or quote"] },
    { "@type": "FAQPage", mainEntity: PRICE_INDEX_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Guides", item: `${SITE_URL}/guides` }, { "@type": "ListItem", position: 2, name: TITLE, item: url }] },
  ] };
  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <div className="mx-auto max-w-4xl px-5 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-7 text-sm text-slate-600"><Link href="/guides" className="text-blue-700 hover:underline">Guides</Link><span aria-hidden="true" className="mx-2">/</span><span>Pricing data</span></nav>
      <header>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Pricing data · Updated December 2026</p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">{TITLE}</h1>
        <p className="mt-5 text-lg leading-8 text-slate-700">
          Roofing insurance costs from {fmt(APPROVED_2026_12.roofOccurrence)} a year (about {perMonth(APPROVED_2026_12.roofOccurrence)} a month) for occurrence general liability, tree service insurance costs {fmt(APPROVED_2026_12.tree)} a year for claims-made general liability with no height limit, and a restoration contractor bound general liability at {fmt(APPROVED_2026_12.restoration)} a year. Every figure below is a real policy we wrote or a real quote we received, labelled, from our own book as a licensed insurance agency.
        </p>
        <p className="mt-5 text-sm text-slate-500">By Cohesive Insurance Services · licensed producer <Link href={PRODUCER_PATH} className="underline hover:text-blue-700">{PRODUCER_NAME}</Link> · Updated <time dateTime={PRICE_INDEX_UPDATED}>{UPDATED_LABEL}</time></p>
      </header>

      <section id="index" aria-labelledby="index-heading" className="scroll-mt-6">
        <h2 id="index-heading" className="mt-12 text-2xl font-bold leading-8">The index: lowest real prices by business type</h2>
        <IndexTable caption={`Annual premium, lowest real price per business type, updated ${UPDATED_LABEL}. Monthly figures are the yearly price divided by 12.`} rows={rows} />
      </section>

      {PRICE_INDEX_FAQS.map((f) => <section key={f.id} id={f.id} aria-labelledby={`${f.id}-q`} className="scroll-mt-6">
        <h2 id={`${f.id}-q`} className="mt-12 text-2xl font-bold leading-8">{f.q}</h2>
        <p className="mt-4 text-base leading-8 text-slate-700">{f.a}</p>
        {f.href.startsWith("/") && <Link href={f.href} className="mt-3 inline-block font-semibold text-blue-700 underline">{f.cta} →</Link>}
      </section>)}

      <section id="methodology" aria-labelledby="methodology-heading" className="scroll-mt-6">
        <h2 id="methodology-heading" className="mt-12 text-2xl font-bold leading-8">How we built the index</h2>
        <p className="mt-4 text-base leading-8 text-slate-700">Each row is the lowest real annual premium we can show for that business type: a policy a client bought from us (bound) or a carrier price we received for a real business (quote). We do not publish averages, estimates or ranges we did not see. General liability rows are $1M per occurrence and $2M aggregate unless the row says otherwise. Claims-made and occurrence forms are named because they price differently. We leave out client names and insurer names.</p>
        <p className="mt-4 text-base leading-8 text-slate-700">Your own premium is set by your work, revenue, payroll, subcontracting, location, limits and claims. Free to cite with a link to this page.</p>
      </section>

      <section className="mt-12 rounded-2xl border border-blue-100 bg-[#F7F9FF] p-6">
        <h2 className="text-xl font-bold">Get your own price</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">Send your revenue, payroll, the work you do and any claims, and we come back with your number.</p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-semibold">
          <Link href="/insurance/roofer#quote" className="text-blue-700 underline">Get a roofing quote →</Link>
          <Link href="/insurance/tree-service#quote" className="text-blue-700 underline">Get a tree service quote →</Link>
          <Link href="/insurance/restoration#quote" className="text-blue-700 underline">Get a restoration quote →</Link>
          <a href={`tel:${PHONE_E164}`} className="text-blue-700 underline">Call {PHONE_DISPLAY}</a>
        </div>
      </section>

      <section aria-labelledby="related" className="mt-10">
        <h2 id="related" className="text-xl font-bold">Related data</h2>
        <ul className="mt-3 space-y-2 text-sm leading-6">
          <li><Link href="/guides/roofing-and-tree-service-insurance-prices-2026" className="text-blue-700 underline">Roofing and tree service insurance prices by state, revenue and bound policy →</Link></li>
          <li><Link href="/guides/contractor-insurance-cost-by-trade-2026" className="text-blue-700 underline">Contractor insurance cost by trade →</Link></li>
          <li><Link href="/insurance/water-damage-restoration" className="text-blue-700 underline">Water damage restoration contractor insurance →</Link></li>
          <li><Link href="/insurance/mold-remediation" className="text-blue-700 underline">Mold remediation contractor insurance →</Link></li>
        </ul>
      </section>
    </div>
  </main>;
}
