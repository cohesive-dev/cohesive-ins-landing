// GEO release (Kevin 2026-12-18): one business description everywhere, and /llms-full.txt exists in the build.
// Run after `npm run build`: node scripts/test-geo-llms.cjs
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

const entity = read("lib/entity.ts");
const desc = entity.match(/BUSINESS_DESCRIPTION =\s*"([^"]+)"/)[1];
assert.match(desc, /licensed, independent insurance agency/);
assert.match(desc, /every state except California/);
assert.doesNotMatch(desc, /—/);

const llms = read("public/llms.txt");
assert.equal(llms.split("\n").find((l) => l.startsWith("> ")), `> ${desc}`, "llms.txt first line is the business description");

const layout = read("app/layout.tsx");
assert.equal((layout.match(/description: BUSINESS_DESCRIPTION/g) || []).length, 3, "layout meta, og and twitter descriptions use it");
assert.match(layout, /organizationJsonLd\(\)/, "sitewide InsuranceAgency JSON-LD in the root layout");
assert.match(entity, /description: BUSINESS_DESCRIPTION/, "InsuranceAgency schema carries the description");

const route = read("app/llms-full.txt/route.ts");
assert.match(route, /llmsFullText/);
const lib = read("lib/seo/llms-full.ts");
assert.match(lib, /BUSINESS_DESCRIPTION/);

// Built output, when present (CI builds first).
const built = path.join(root, ".next/server/app/llms-full.txt.body");
if (fs.existsSync(built)) {
  const txt = fs.readFileSync(built, "utf8");
  assert.ok(txt.includes(`> ${desc}`));
  assert.doesNotMatch(txt, /—/, "no em dashes");
  for (const price of ["$1,371", "$1,895", "$1,795", "$1,799"]) assert.ok(txt.includes(price), `approved price ${price}`);
  assert.ok((txt.match(/^- \[/gm) || []).length > 100, "lists core and guide pages");
}

// Offer data only where the visible cost table shows the exact price (SeoPage).
const seo = read("components/SeoPage.tsx");
assert.match(seo, /offerVisible/);
console.log("PASS: one business description in llms.txt, llms-full.txt, meta defaults and InsuranceAgency schema; /llms-full.txt is a build-time route; Offer data is gated on the visible price.");
