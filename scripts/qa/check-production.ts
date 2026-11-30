import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { loadEnvConfig } from "@next/env";
import { getSiteUrl, publicRoutes } from "../../src/lib/seo";

async function main() {
loadEnvConfig(process.cwd());
const base = process.env.QA_BASE_URL ?? "http://localhost:3100";
// Supply only when testing a build made with that same synthetic/real SITE_URL.
const origin = getSiteUrl(process.env.QA_SITE_URL ?? process.env.SITE_URL);
const output = "node_modules/.cache/phase13-qa";
const decode = (s: string) => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
function tags(html: string, name: string) {
  return [...html.matchAll(new RegExp(`<${name}\\b([^>]*)>`, "gi"))].map((match) => {
    const attributes: Record<string, string> = {};
    for (const a of match[1].matchAll(/([\w:-]+)(?:="([^"]*)"|'([^']*)'|=([^\s>]+))?/g)) attributes[a[1]] = decode(a[2] ?? a[3] ?? a[4] ?? "");
    return attributes;
  });
}
const pages = new Map<string, string>();
const checks: string[] = [];
const bundles: Record<string, { files: number; rawBytes: number; gzipBytes: number }> = {};
const internal = new Set<string>();
const anchors: { from: string; path: string; id: string }[] = [];
await mkdir(output, { recursive: true });

async function get(path: string, status = 200) {
  const response = await fetch(new URL(path, base), { redirect: "manual", signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, status, path);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff", `${path}: nosniff`);
  assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin", `${path}: referrer policy`);
  assert.equal(response.headers.has("x-powered-by"), false, `${path}: framework header`);
  return response;
}

async function page(path: string) {
  const response = await get(path);
  const raw = await response.text();
  // Inspect rendered HTML only, excluding serialized React/Flight data and scripts.
  const html = raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  pages.set(path, html);
  assert.equal(tags(html, "h1").length, 1, `${path}: one h1`);
  assert.equal(tags(html, "main").length, 1, `${path}: one main`);
  assert.equal(tags(html, "footer").length, 1, `${path}: one footer`);
  assert.equal(tags(html, "html")[0]?.lang, "en");
  assert.ok(html.includes('href="#main-content"'), `${path}: skip link`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, `${path}: unique IDs`);
  const headings = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
  for (let i = 1; i < headings.length; i++) assert.ok(headings[i] <= headings[i - 1] + 1, `${path}: heading levels`);
  const meta = tags(html, "meta");
  assert.ok(meta.find((m) => m.name === "description")?.content, `${path}: description`);
  for (const property of ["og:title", "og:description", "og:type", "og:site_name"]) assert.ok(meta.find((m) => m.property === property)?.content, `${path}: ${property}`);
  const canonical = tags(html, "link").find((l) => l.rel === "canonical")?.href;
  const normalizeUrl = (url?: string) => url ? new URL(url).href : undefined;
  assert.equal(normalizeUrl(canonical), origin ? new URL(path, `${origin}/`).href : undefined, `${path}: canonical`);
  assert.equal(normalizeUrl(meta.find((m) => m.property === "og:url")?.content), normalizeUrl(canonical), `${path}: OG URL`);
  const robots = meta.find((m) => m.name === "robots")?.content;
  assert.ok(robots?.includes(origin ? "index, follow" : "noindex, nofollow"), `${path}: indexing policy`);
  for (const img of tags(html, "img")) assert.ok(img.alt?.trim(), `${path}: descriptive image alt`);
  for (const a of tags(html, "a")) {
    if (a.target === "_blank") for (const rel of ["noopener", "noreferrer"]) assert.ok(a.rel?.split(/\s+/).includes(rel), `${path}: secure external link`);
    if (a.href?.startsWith("/") || a.href?.startsWith("#")) {
      const url = new URL(a.href, new URL(path, base));
      if (url.origin !== new URL(base).origin) continue;
      internal.add(url.pathname);
      if (url.hash) anchors.push({ from: path, path: url.pathname, id: decodeURIComponent(url.hash.slice(1)) });
    }
  }
  const srcs = [...new Set(tags(raw, "script").map((s) => s.src).filter((s) => s?.startsWith("/_next/static/")))];
  let rawBytes = 0, gzipBytes = 0;
  for (const src of srcs) {
    const content = await readFile(`.next/${new URL(src, base).pathname.slice("/_next/".length)}`);
    rawBytes += content.length; gzipBytes += gzipSync(content).length;
  }
  bundles[path] = { files: srcs.length, rawBytes, gzipBytes };
  checks.push(`${path}: HTTP 200, structural HTML/accessibility, metadata, links and response headers`);
}

for (const path of publicRoutes) await page(path);
const gallery = pages.get("/projects")!;
const details = tags(gallery, "a").map((a) => a.href).filter((h) => h?.startsWith("/projects/"));
assert.equal(new Set(details).size, details.length, "no duplicated project detail cards");
for (const slug of ["hotel-booking-cancellation-prediction", "stock-master-inventory-management", "pandamalk-home-visit-tutor-platform", "real-estate-agent-finder"]) assert.ok(details.includes(`/projects/${slug}`), `${slug}: retained project`);
if (process.env.QA_EXPECT_TEST_PROJECT === "1") assert.ok(details.includes("/projects/test-project"), "published Test Project retained");
for (const path of details) await page(path);
for (const path of internal) if (!pages.has(path)) await get(path);
for (const anchor of anchors) assert.ok(pages.get(anchor.path)?.includes(`id="${anchor.id}"`), `${anchor.from}: fragment ${anchor.path}#${anchor.id}`);
for (const path of ["/projects/qa-unknown-project", "/projects/_empty", "/unknown-route", "/private/resume.pdf", "/resume.pdf", "/.env.local"]) await get(path, 404);
const studio = await (await get("/studio")).text();
assert.match(studio, /noindex/, "Studio excludes indexing");
const design = await (await get("/design-system")).text();
assert.match(design, /noindex/);
const robots = await (await get("/robots.txt")).text();
assert.ok(robots.includes(origin ? `Sitemap: ${origin}/sitemap.xml` : "Disallow: /"));
const sitemap = await (await get("/sitemap.xml")).text();
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => decode(m[1]));
assert.deepEqual(locations.sort(), origin ? [...publicRoutes, ...details].map((path) => new URL(path, `${origin}/`).href).sort() : []);
const webhook = await fetch(`${base}/api/sanity/revalidate`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ _type: "project", _id: "qa-unsigned" }) });
assert.equal(webhook.status, process.env.SANITY_REVALIDATE_SECRET ? 401 : 503, "unsigned or unconfigured webhook rejects requests");
const contact = pages.get("/contact")!;
for (const name of ["name", "email", "subject", "message"]) {
  assert.ok(contact.includes(`for="contact-${name}"`));
  assert.ok(contact.includes(`id="contact-${name}"`));
}
assert.ok(contact.includes("Delivery is not confirmed") || contact.includes("you review and send it there"));
for (const [path, html] of pages) if (path !== "/tutor" && path !== "/contact") assert.ok(!html.includes("94713108990"), `${path}: contact privacy boundary`);
checks.push(`Gallery: ${details.length} unique cards; all four originals retained; Test Project present: ${details.includes("/projects/test-project")}; all detail routes HTTP 200`);
checks.push("Internal navigation/fragments, missing-slug 404s, private file/env 404s, Studio/design-system noindex, robots/sitemap, unsigned webhook rejection, contact labels and phone isolation");
const report = { date: new Date().toISOString(), base, configuredSiteOrigin: origin ?? null, checks, projectPaths: details, bundles, limitations: ["HTML assertions do not execute client JavaScript or prove WCAG compliance, layout stability, or Core Web Vitals.", "No CMS record was changed; draft/consent exclusions are separately tested with synthetic GROQ fixtures.", "Initial script sizes exclude lazy imports; gzip is a local estimate, not measured network transfer."] };
await writeFile(`${output}/http-report${origin ? "-configured" : ""}.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
}

main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
