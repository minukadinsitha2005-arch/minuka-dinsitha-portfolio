import assert from "node:assert/strict";
import { test } from "node:test";
import { combineMigrationProjects, projectSource } from "../../src/lib/content/project-migration";
import { projects } from "../../src/content/projects";
import { normalizePortfolio } from "../../src/sanity/normalize";

const published = {
  _id: "fixture-published-project", title: "Published project fixture", slug: "published-project-fixture",
  description: "Synthetic migration regression check", category: "Testing", type: "Personal Project", year: 2026,
};

test("configuring Sanity without a source override preserves originals during migration", () => {
  assert.equal(projectSource(true), "migration");
  assert.equal(projectSource(false), "local");
  assert.equal(projectSource(true, "sanity"), "sanity");
  assert.equal(projectSource(true, "local"), "local");
  assert.throws(() => projectSource(true, ""), /SANITY_PROJECTS_SOURCE/);
});

test("migration view includes the four unchanged originals and a published CMS project exactly once", () => {
  const normalized = normalizePortfolio({ projects: [published] }).projects;
  const result = combineMigrationProjects(projects, normalized);
  assert.equal(result.length, 5);
  assert.deepEqual(result.slice(0, 4), projects);
  assert.equal(result[4].slug, published.slug);
  assert.deepEqual(result[4].technologies, []);
  assert.equal(new Set(result.map((p) => p.slug)).size, 5);
});

test("a migrated slug uses the published CMS record without a duplicate or source mutation", () => {
  const snapshot = JSON.stringify(projects);
  const replacement = { ...projects[0], id: "cms-migrated-id", description: "Explicitly published edit fixture" };
  const result = combineMigrationProjects(projects, [replacement, replacement]);
  assert.equal(result.length, 4);
  assert.equal(result[0], replacement);
  assert.deepEqual(result.slice(1), projects.slice(1));
  assert.equal(JSON.stringify(projects), snapshot);
});

test("unpublished draft and release records do not enter the migration view", () => {
  const normalized = normalizePortfolio({ projects: [
    published, { ...published, _id: "drafts.hidden", slug: "hidden-draft" },
    { ...published, _id: "versions.release.hidden", slug: "hidden-version" },
  ] }).projects;
  const result = combineMigrationProjects(projects, normalized);
  assert.equal(result.length, 5);
  assert.ok(!result.some((p) => p.slug === "hidden-draft" || p.slug === "hidden-version"));
});

test("future CMS publications appear without changing the preserved local collection", () => {
  const first = normalizePortfolio({ projects: [published] }).projects;
  const next = normalizePortfolio({ projects: [published, { ...published, _id: "fixture-next", slug: "next-published-fixture" }] }).projects;
  assert.equal(combineMigrationProjects(projects, first).length, 5);
  assert.equal(combineMigrationProjects(projects, next).length, 6);
  assert.equal(projects.length, 4);
});

test("removing a CMS-only project removes it from the migration view", () => {
  assert.deepEqual(combineMigrationProjects(projects, []), projects);
});
