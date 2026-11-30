import assert from "node:assert/strict";
import test from "node:test";
import { createPageMetadata, getSiteUrl, publicRoutes } from "../../src/lib/seo";
import robots from "../../src/app/robots";

test("site origin is optional, normalized and rejects unsafe or non-production values", () => {
  assert.equal(getSiteUrl(""), undefined);
  assert.equal(getSiteUrl("  https://portfolio.example/  "), "https://portfolio.example");
  for (const value of ["garbage", "http://portfolio.example", "https://localhost", "https://preview.localhost", "https://127.0.0.1", "https://portfolio.example:3100", "https://user:secret@portfolio.example", "https://portfolio.example/path", "https://portfolio.example?key=secret", "https://portfolio.example/#fragment"]) {
    assert.throws(() => getSiteUrl(value), /SITE_URL/);
  }
});

test("unconfigured previews have no guessed canonical or Open Graph URL and block crawling", () => {
  const previous = process.env.SITE_URL;
  try {
    delete process.env.SITE_URL;
    const metadata = createPageMetadata("Contact", "Approved description", "/contact");
    assert.equal(metadata.alternates, undefined);
    assert.equal(metadata.openGraph && "url" in metadata.openGraph ? metadata.openGraph.url : undefined, undefined);
    assert.deepEqual(robots(), { rules: { userAgent: "*", disallow: "/" } });
  } finally { if (previous === undefined) delete process.env.SITE_URL; else process.env.SITE_URL = previous; }
});

test("configured public metadata uses each route's canonical and consistent social metadata", () => {
  const previous = process.env.SITE_URL;
  try {
    process.env.SITE_URL = "https://portfolio.example";
    for (const path of [...publicRoutes, "/projects/published-fixture"]) {
      const metadata = createPageMetadata("Page title", "Approved description", path);
      const expected: string = new URL(path, "https://portfolio.example").href;
      assert.equal(metadata.alternates?.canonical, expected);
      assert.equal(metadata.openGraph && "url" in metadata.openGraph ? metadata.openGraph.url : undefined, expected);
      assert.equal(metadata.openGraph?.description, "Approved description");
      assert.equal(metadata.twitter?.description, "Approved description");
    }
    assert.deepEqual(robots(), {
      rules: { userAgent: "*", allow: "/", disallow: ["/studio", "/api/", "/design-system", "/private/"] },
      sitemap: "https://portfolio.example/sitemap.xml",
    });
    assert.equal(publicRoutes.includes("/studio" as typeof publicRoutes[number]), false);
  } finally { if (previous === undefined) delete process.env.SITE_URL; else process.env.SITE_URL = previous; }
});
