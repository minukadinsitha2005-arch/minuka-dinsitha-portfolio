import assert from "node:assert/strict";
import { test } from "node:test";
import { evaluate, parse } from "groq-js";
import { migrationPlan } from "../../scripts/cms/migration-plan";
import { projects } from "../../src/content/projects";
import { aboutProjects } from "../../src/content/about";
import { normalizeDate, normalizePortfolio } from "../../src/sanity/normalize";
import { portfolioQuery } from "../../src/sanity/queries";

// Synthetic records only; these fixtures are never imported to Sanity or public data.
const fixtureProject = { _id: "fixture-project", _type: "project", title: "Fixture project", slug: { current: "fixture-project" }, description: "Synthetic query test", category: "Testing", type: "Personal Project", year: 2026, displayOrder: 0 };
const fixtureImage = { alt: "Synthetic test image", asset: { _ref: "fixture-asset" } };
const fixtureAsset = { _id: "fixture-asset", _type: "sanity.imageAsset", url: "https://cdn.sanity.io/images/test/production/fixture-100-80.png", metadata: { dimensions: { width: 100, height: 80 } } };
const fixtureTestimonial = { _id: "fixture-review", _type: "testimonial", name: "Approved anonymous label", testimonial: "Synthetic quote", context: "tutor", published: true, publicationConsent: "granted", image: fixtureImage };

async function query(dataset: object[]) {
  return (await evaluate(parse(portfolioQuery), { dataset })).get();
}
test("GROQ excludes drafts and release versions across all seven collections", async () => {
  const types = ["project", "achievement", "technicalCertification", "testimonial", "venture", "professionalExperience", "technicalSkill"];
  const dataset = types.flatMap((_type) => ["drafts.", "versions.release."].map((prefix) => ({ ...fixtureProject, ...fixtureTestimonial, _id: `${prefix}${_type}`, _type, visible: true })));
  const result = await query(dataset);
  for (const collection of Object.values(result)) assert.deepEqual(collection, []);
});
test("GROQ returns the published project while excluding its unpublished edit", async () => {
  const result = await query([fixtureProject, { ...fixtureProject, _id: `drafts.${fixtureProject._id}`, title: "Private draft title" }]);
  assert.equal(result.projects.length, 1);
  assert.equal(result.projects[0].title, "Fixture project");
  assert.equal(normalizePortfolio(result).projects[0].slug, "fixture-project");
});
test("query projection excludes unapproved metadata and private fields", async () => {
  const result = await query([{ ...fixtureProject, privateReference: "Do not export", phone: "private", _rev: "private-revision" }]);
  assert.equal(result.projects[0].privateReference, undefined);
  assert.equal(result.projects[0].phone, undefined);
  assert.equal(result.projects[0]._rev, undefined);
});
test("new projects work without local records and empty results remain empty", async () => {
  assert.equal(normalizePortfolio(await query([fixtureProject])).projects.length, 1);
  const empty = normalizePortfolio(await query([]));
  assert.deepEqual(empty.projects, []);
  assert.deepEqual(empty.achievements, []);
  assert.deepEqual(empty.ventures, []);
  assert.deepEqual(empty.skills.it, []);
});
test("both testimonial publication requirements and separate photo consent are enforced", async () => {
  const result = await query([fixtureAsset, fixtureTestimonial, { ...fixtureTestimonial, _id: "unapproved", publicationConsent: null }, { ...fixtureTestimonial, _id: "disabled", published: false }]);
  assert.equal(result.testimonials.length, 1);
  assert.equal(result.testimonials[0].image, null);
  assert.equal(normalizePortfolio(result).testimonials[0].image, undefined);
  const approved = normalizePortfolio(await query([fixtureAsset, { ...fixtureTestimonial, imagePublicationConsent: "granted" }]));
  assert.equal(approved.testimonials[0].image?.width, 100);
});
test("runtime normalization also refuses draft IDs and unapproved quotes", () => {
  const result = normalizePortfolio({ projects: [{ ...fixtureProject, _id: "drafts.hidden", slug: "hidden" }], testimonials: [{ ...fixtureTestimonial, published: false }] });
  assert.deepEqual(result.projects, []);
  assert.deepEqual(result.testimonials, []);
});
test("hidden experience and skills never enter public DTOs", async () => {
  const result = await query([{ _id: "hidden-skill", _type: "technicalSkill", name: "Hidden", visible: false }, { _id: "hidden-job", _type: "professionalExperience", role: "Hidden", visible: false }]);
  assert.deepEqual(result.skills, []);
  assert.deepEqual(result.experience, []);
});
test("IT credentials require publication, valid completed dates, and technical categories", async () => {
  const certificate = { _id: "fixture-cert", _type: "technicalCertification", title: "Synthetic credential", issuer: "Test issuer", category: "Networking", completionDate: "2025-04-10" };
  const result = normalizePortfolio(await query([certificate, { ...certificate, _id: "drafts.fixture-cert" }, { ...certificate, _id: "english", category: "KET" }, { ...certificate, _id: "future", completionDate: "2200-01-01" }]));
  assert.equal(result.certifications.length, 1);
  assert.equal(result.certifications[0].category, "Networking");
});
test("unsafe URLs, incomplete images, malformed slugs, and impossible dates are omitted", () => {
  const result = normalizePortfolio({ projects: [{ ...fixtureProject, slug: "fixture-project", githubUrl: "javascript:alert(1)", liveDemoUrl: "https://user:password@example.com", thumbnail: { src: "https://evil.example/image.png", width: 100, height: 80, alt: "Test" } }, { ...fixtureProject, _id: "bad", slug: "../private" }] });
  assert.equal(result.projects.length, 1);
  assert.equal(result.projects[0].githubUrl, undefined);
  assert.equal(result.projects[0].liveDemoUrl, undefined);
  assert.equal(result.projects[0].thumbnail, undefined);
  assert.equal(normalizeDate({ year: 2025, month: 2, day: 29 }), undefined);
  assert.deepEqual(normalizeDate({ year: 2024, month: 2, day: 29 }), { year: 2024, month: 2, day: 29 });
  assert.deepEqual(normalizeDate({ year: 2026 }), { year: 2026 });
});
test("source order controls projects, featured selection, reviews, and skills", async () => {
  const result = normalizePortfolio(await query([
    { ...fixtureProject, _id: "later", slug: { current: "later" }, displayOrder: 2 }, fixtureProject,
    { ...fixtureTestimonial, _id: "review-later", displayOrder: 3 }, { ...fixtureTestimonial, displayOrder: 1 },
    { _id: "skill-two", _type: "technicalSkill", name: "Second", category: "Group", surface: "it", visible: true, displayOrder: 2, categoryOrder: 1 },
    { _id: "skill-one", _type: "technicalSkill", name: "First", category: "Group", surface: "it", visible: true, displayOrder: 1, categoryOrder: 1 },
  ]));
  assert.deepEqual(result.projects.map((p) => p.slug), ["fixture-project", "later"]);
  assert.deepEqual(result.testimonials.map((p) => p.id), ["fixture-review", "review-later"]);
  assert.deepEqual(result.skills.it, [{ title: "Group", items: ["First", "Second"] }]);
});
test("migration plan keeps exactly four projects, stable draft IDs, all facts and original GitHub links", () => {
  const plan = migrationPlan();
  assert.deepEqual(plan, migrationPlan());
  assert.ok(plan.every((doc) => doc._id.startsWith("drafts.")));
  assert.equal(new Set(plan.map((d) => d._id)).size, plan.length);
  const imported = plan.filter((d) => d._type === "project");
  assert.equal(imported.length, 4);
  for (const original of projects) {
    const found = imported.find((d) => "legacyId" in d && d.legacyId === original.id);
    assert.ok(found && "slug" in found);
    const { _id, _type, legacyId, displayOrder, aboutSummary, ...fields } = found;
    assert.equal(_id, `drafts.portfolio-project-${original.id}`);
    assert.equal(_type, "project");
    assert.equal(legacyId, original.id);
    assert.ok(displayOrder >= 0);
    const { id, slug, ...rest } = original;
    assert.equal(id, legacyId);
    assert.deepEqual(fields, { ...rest, slug: { _type: "slug", current: slug } });
    assert.equal(aboutSummary?.description, aboutProjects.find((p) => p.id === original.id)?.summary);
  }
});
test("deduplication never merges local and CMS projects", () => {
  const result = normalizePortfolio({ projects: [{ ...fixtureProject, slug: "fixture-project" }, { ...fixtureProject, _id: "duplicate", slug: "fixture-project" }] });
  assert.equal(result.projects.length, 1);
  assert.equal(result.projects[0].id, "fixture-project");
});
