import assert from "node:assert/strict";
import { test } from "node:test";
import { projects } from "../../src/content/projects";
import { projectDocuments, restorationPlan, verifyRestoredProjects, type ExistingProject } from "../../scripts/cms/project-restoration-plan";

const testProject: ExistingProject = { _id: "fixture-test", _type: "project", slug: "test-project", title: "Test Project" };

test("projects-only restoration preserves every Phase 07 field and never seeds skills", () => {
  const documents = projectDocuments();
  assert.equal(documents.length, 4);
  documents.forEach(({ _id, _type, legacyId, slug, displayOrder, aboutSummary, ...data }, index) => {
    const { id, slug: localSlug, ...local } = projects[index];
    assert.equal(_id, `drafts.portfolio-project-${id}`);
    assert.equal(_type, "project");
    assert.equal(legacyId, id);
    assert.equal(slug.current, localSlug);
    assert.equal(displayOrder, index);
    assert.ok(aboutSummary);
    assert.deepEqual(data, local);
  });
});

test("a Test Project alone plans four drafts and leaves Test Project untouched", () => {
  const snapshot = JSON.stringify(testProject);
  const plan = restorationPlan([testProject]);
  assert.ok(plan.every((row) => row.action === "create-draft" && row.existing.length === 0));
  assert.equal(JSON.stringify(testProject), snapshot);
  assert.equal(plan[2].document.githubUrl, undefined);
  assert.deepEqual(plan[2].document.technologies, []);
});

test("matching slugs preserve editor-owned published records and their draft pair", () => {
  const published = { ...testProject, _id: "editor-id", slug: projects[0].slug, legacyId: null };
  const draft = { ...published, _id: "drafts.editor-id" };
  const row = restorationPlan([published, draft])[0];
  assert.equal(row.action, "preserve-existing");
  assert.deepEqual(row.existing, [published, draft]);
});

test("rerunning the plan skips previously imported drafts without replacing content", () => {
  const existing = projectDocuments().map((doc) => ({ ...doc, slug: doc.slug.current }));
  assert.ok(restorationPlan(existing).every((row) => row.action === "preserve-existing"));
});

test("duplicate slugs, moved legacy identities, reserved-ID collisions and release versions block creation", () => {
  const first = projectDocuments()[0];
  const matching = { ...testProject, _id: "existing", slug: first.slug.current };
  assert.equal(restorationPlan([matching, { ...matching, _id: "duplicate" }])[0].action, "conflict");
  assert.equal(restorationPlan([{ ...matching, legacyId: first.legacyId, slug: "moved-slug" }])[0].action, "conflict");
  assert.equal(restorationPlan([{ _id: first._id, _type: "unrelated" }])[0].action, "conflict");
  assert.equal(restorationPlan([{ ...matching, _id: "versions.release.existing" }])[0].action, "conflict");
});

test("projects-only cutover verification rejects missing originals and raw duplicate slugs", () => {
  assert.throws(() => verifyRestoredProjects({ projects: [] }), /Publish exactly one/);
  assert.throws(() => verifyRestoredProjects({ projects: [{ slug: "duplicate" }, { slug: "duplicate" }] }), /Duplicate published/);
});

test("complete published project facts pass independently of unimported skills or Test Project", () => {
  const rows = projectDocuments().map((doc) => {
    const projectImage = (image: NonNullable<typeof doc.thumbnail>) => ({
      ...image, src: `https://cdn.sanity.io/images/fixture/production/${image.src.split("/").at(-1)}`,
    });
    return { ...doc, _id: doc._id.replace(/^drafts\./, ""), slug: doc.slug.current,
      thumbnail: doc.thumbnail ? projectImage(doc.thumbnail) : undefined,
      screenshots: doc.screenshots?.map(projectImage),
    };
  });
  assert.equal(verifyRestoredProjects({ projects: rows }).length, 4);
  assert.throws(() => verifyRestoredProjects({ projects: rows.map((row, index) => index ? row : { ...row, technologies: ["Invented"] }) }), /facts\/images differ/);
});
