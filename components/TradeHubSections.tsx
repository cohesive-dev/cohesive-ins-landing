import Link from "next/link";
import { HUB_DATA_UPDATED, HUB_REVIEWED, tradeHub, usd, type HubSlug } from "@/lib/seo/trade-hubs";
import { ORG_REF, PERSON_REF, PRODUCER_NAME, PRODUCER_PATH } from "@/lib/entity";
import { PRIMARY_NPN } from "@/lib/licenses";

const SITE = "https://www.cohesiveinsure.com";

// National roofing / tree service hub block (2026-12-08): the quotable price summary, price by state (linking every
// priced state page) and price by revenue, rendered directly under the hero on /insurance/roofer and
// /insurance/tree-service. Server component.
export default function TradeHubSections({ slug, part }: { slug: HubSlug; part: "summary" | "tables" }) {
  const hub = tradeHub(slug);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Insurance guides", item: `${SITE}/insurance` },
      { "@type": "ListItem", position: 2, name: slug === "roofer" ? "Roofing insurance cost" : "Tree service insurance cost", item: `${SITE}/insurance/${slug}` },
    ],
  };
  // Article schema, same shape as the prices guide (app/guides/roofing-and-tree-service-insurance-prices-2026).
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: hub.heroH1,
    description: hub.metaDescription,
    mainEntityOfPage: `${SITE}/insurance/${slug}`,
    datePublished: "2026-12-08",
    dateModified: HUB_REVIEWED,
    author: PERSON_REF,
    publisher: ORG_REF,
  };
  const reviewed = new Date(`${HUB_REVIEWED}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  const med = (v: number | null, n: number) => (n ? `${usd(v)} (${n}${n < 5 ? ", small sample" : ""})` : "-");
  const th = "px-3 py-2 text-left font-semibold text-[#131517]";
  const td = "px-3 py-2 text-[#3B3D40]";
  if (part === "tables") return (
    <>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8" aria-labelledby="hub-by-state">
        <h2 id="hub-by-state" className="text-2xl font-extrabold text-[#131517] mb-3">
          {slug === "roofer" ? "Roofing insurance cost by state" : "Tree service insurance cost by state"}
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-sm">
            <caption className="sr-only">{hub.stateNote}</caption>
            <thead className="bg-[#F7F9FF]">
              <tr>
                <th className={th} scope="col">State</th>
                <th className={th} scope="col">{hub.noun[0].toUpperCase() + hub.noun.slice(1)} quoted</th>
                <th className={th} scope="col">Claims-made lowest</th>
                <th className={th} scope="col">Claims-made median (n)</th>
                <th className={th} scope="col">Occurrence lowest</th>
                <th className={th} scope="col">Occurrence median (n)</th>
              </tr>
            </thead>
            <tbody>
              {hub.states.map((s) => (
                <tr key={s.href} className="border-t border-slate-100">
                  <td className={td}>
                    <Link href={s.href} className="font-semibold text-[#2040E7] underline">{s.name}</Link>
                  </td>
                  <td className={td}>{s.businesses}</td>
                  <td className={td}>{s.cmN ? `${usd(s.cmLow)}/yr${s.cmN < 5 ? " (small sample)" : ""}` : "-"}</td>
                  <td className={td}>{med(s.cmMedian, s.cmN)}</td>
                  <td className={td}>{s.occN ? `${usd(s.occLow)}/yr${s.occN < 5 ? " (small sample)" : ""}` : "-"}</td>
                  <td className={td}>{med(s.occMedian, s.occN)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-[#6B6D71]">{hub.stateNote}</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8" aria-labelledby="hub-by-revenue">
        <h2 id="hub-by-revenue" className="text-2xl font-extrabold text-[#131517] mb-3">
          {slug === "roofer" ? "Roofing insurance cost by revenue" : "Tree service insurance cost by revenue"}
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-sm">
            <caption className="sr-only">{hub.bandNote}</caption>
            <thead className="bg-[#F7F9FF]">
              <tr>
                <th className={th} scope="col">Annual revenue</th>
                <th className={th} scope="col">Claims-made median (n)</th>
                <th className={th} scope="col">Claims-made lowest</th>
                <th className={th} scope="col">Occurrence median (n)</th>
                <th className={th} scope="col">Occurrence lowest</th>
              </tr>
            </thead>
            <tbody>
              {hub.bands.map((b) => (
                <tr key={b.band} className="border-t border-slate-100">
                  <td className={td}>{b.band}</td>
                  <td className={td}>{b.cmN ? `${usd(b.cmMedian)} (${b.cmN})` : "-"}</td>
                  <td className={td}>{b.cmN ? usd(b.cmLow) : "-"}</td>
                  <td className={td}>{b.occN ? `${usd(b.occMedian)} (${b.occN})` : "-"}</td>
                  <td className={td}>{b.occN ? usd(b.occLow) : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-[#6B6D71]">{hub.bandNote}</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8" aria-labelledby="hub-by-coverage">
        <h2 id="hub-by-coverage" className="text-2xl font-extrabold text-[#131517] mb-3">
          {slug === "roofer" ? "Roofing insurance cost by coverage" : "Tree service insurance cost by coverage"}
        </h2>
        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-sm">
            <caption className="sr-only">{hub.costByCoverageNote}</caption>
            <thead className="bg-[#F7F9FF]">
              <tr>
                <th className={th} scope="col">Coverage</th>
                <th className={th} scope="col">What we have quoted</th>
                <th className={th} scope="col">How it is rated</th>
              </tr>
            </thead>
            <tbody>
              {hub.costByCoverage.map((c) => (
                <tr key={c.line} className="border-t border-slate-100 align-top">
                  <th className={td + " font-semibold"} scope="row">{c.line}</th>
                  <td className={td}>{c.seen}</td>
                  <td className={td}>{c.rated}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-[#6B6D71]">{hub.costByCoverageNote}</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8" aria-labelledby="hub-workers-comp">
        <h2 id="hub-workers-comp" className="text-2xl font-extrabold text-[#131517] mb-3">{hub.wc.h}</h2>
        <div className="max-w-3xl space-y-3 text-base leading-relaxed text-[#3B3D40]">
          {hub.wc.paras.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
        </div>
        <p className="mt-3 text-xs text-[#6B6D71]">
          Official sources:{" "}
          {hub.wc.links.map((l, i) => (
            <span key={l.href}>
              {i > 0 && "; "}
              <a href={l.href} className="text-[#2040E7] underline" rel="noopener" target="_blank">{l.label}</a>
            </span>
          ))}
          .
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8" aria-labelledby="hub-method">
        <div className="rounded-xl border border-slate-200 bg-[#F7F9FF] p-5">
          <h2 id="hub-method" className="text-lg font-extrabold text-[#131517] mb-2">How we got these numbers</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm text-[#3B3D40]">
            {hub.method.map((m) => <li key={m.slice(0, 40)}>{m}</li>)}
          </ul>
          <p className="mt-3 text-sm text-[#3B3D40]">
            Updated {reviewed}. Reviewed by{" "}
            <Link href={PRODUCER_PATH} className="text-[#2040E7] underline">{PRODUCER_NAME}</Link>, licensed agent (NPN {PRIMARY_NPN}).
          </p>
        </div>
      </section>
    </>
  );
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }} />
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 lg:pt-10" aria-labelledby="hub-summary">
        <div className="rounded-xl border border-[#DDE3FF] bg-white p-5 lg:p-6">
          <h2 id="hub-summary" className="text-lg font-extrabold text-[#131517] mb-2">
            {slug === "roofer" ? "Roofing insurance cost in 2026, in short" : "Tree service insurance cost in 2026, in short"}
          </h2>
          <p className="text-base leading-relaxed text-[#3B3D40] max-w-3xl" data-hub-summary="">{hub.summary}</p>
          {hub.binds.length > 0 && (
            <ul className="mt-3 text-sm text-[#3B3D40] list-disc pl-5">
              {hub.binds.map((b) => (
                <li key={b.form}>
                  Bound {b.form} general liability: median {usd(b.median)} a year, lowest {usd(b.low)} ({b.count} policies, $1M/$2M).
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-xs text-[#6B6D71]">
            Source: Cohesive Insurance quotes and bound policies, data updated {HUB_DATA_UPDATED}. Cheapest quote per business and policy form, $1M per occurrence / $2M aggregate. Full dataset:{" "}
            <Link href="/guides/roofing-and-tree-service-insurance-prices-2026" className="text-[#2040E7] underline">roofing and tree service insurance prices by state, revenue and bound policy</Link>.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6" aria-label={slug === "roofer" ? "Roofing insurance cost answers" : "Tree service insurance cost answers"}>
        <div className="grid gap-4 md:grid-cols-2">
          {hub.answers.map((x) => (
            <div key={x.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <h2 id={x.id} className="text-lg font-extrabold text-[#131517] mb-1">{x.h}</h2>
              <p className="text-sm leading-relaxed text-[#3B3D40]">{x.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
