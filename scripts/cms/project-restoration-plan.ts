import assert from "node:assert/strict";
import { projects } from "../../src/content/projects";
import { normalizePortfolio } from "../../src/sanity/normalize";
import type { ContentImage, Project } from "../../src/types/content";
import { migrationPlan } from "./migration-plan";

export interface ExistingProject {
  _id: string;
  _type: string;
  _rev?: string;
  title?: string;
  slug?: string | null;
  legacyId?: string | null;
}

/** Reuse the established import identities; do not create another set of projects. */
export function projectDocuments() {
  return migrationPlan().filter((doc) => "slug" in doc);
}

export function restorationPlan(existing: readonly ExistingProject[]) {
  return projectDocuments().map((document) => {
    const publishedId = document._id.replace(/^drafts\./, "");
    const matches = existing.filter((row) => row._id === document._id || row._id === publishedId
      || row.slug === document.slug.current || row.legacyId === document.legacyId);
    const identities = new Set(matches.map((row) => row._id.replace(/^drafts\./, "")));
    const conflict = identities.size > 1 || matches.some((row) => row._type !== "project"
      || row._id.startsWith("versions.") || row.slug !== document.slug.current
      || (row.legacyId != null && row.legacyId !== document.legacyId));
    return {
      slug: document.slug.current,
      title: document.title,
      action: conflict ? "conflict" as const : matches.length ? "preserve-existing" as const : "create-draft" as const,
      existing: matches,
      document,
    };
  });
}

function imageFacts(image?: ContentImage) {
  return image ? { alt: image.alt, width: image.width, height: image.height, caption: image.caption } : undefined;
}

export function projectFacts(project: Project) {
  return {
    id: project.id, slug: project.slug, title: project.title, description: project.description, category: project.category,
    type: project.type, year: project.year, status: project.status, technologies: project.technologies,
    githubUrl: project.githubUrl, liveDemoUrl: project.liveDemoUrl, problem: project.problem, solution: project.solution,
    contribution: project.contribution, architecture: project.architecture ?? [], challenges: project.challenges ?? [],
    results: project.results ?? [], resultsContext: project.resultsContext, repositoryResults: project.repositoryResults ?? [],
    thumbnail: imageFacts(project.thumbnail), screenshots: project.screenshots?.map(imageFacts) ?? [], featured: project.featured === true,
  };
}

/** Verify raw counts before normalization, which intentionally deduplicates public cards. */
export function verifyRestoredProjects(result: { projects?: Record<string, unknown>[] }) {
  const rows = result.projects ?? [];
  assert.equal(new Set(rows.map((row) => row.slug)).size, rows.length, "Duplicate published project slugs; do not cut over.");
  const published = normalizePortfolio(result).projects;
  for (const local of projects) {
    const matches = published.filter((row) => row.slug === local.slug);
    assert.equal(matches.length, 1, `Publish exactly one project for ${local.slug} before cutover.`);
    assert.deepEqual(projectFacts(matches[0]), projectFacts(local), `Project facts/images differ: ${local.slug}. Review before cutover.`);
  }
  return published;
}
