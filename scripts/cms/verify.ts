import assert from "node:assert/strict";
import { projects } from "../../src/content/projects";
import { aboutProjects, technicalSkillGroups } from "../../src/content/about";
import { itSkillGroups } from "../../src/content/it";
import { portfolioQuery } from "../../src/sanity/queries";
import { normalizePortfolio } from "../../src/sanity/normalize";
import type { ContentImage, Project } from "../../src/types/content";
import { migrationClient } from "./environment";

function imageFacts(image?: ContentImage) {
  return image ? { alt: image.alt, width: image.width, height: image.height, caption: image.caption } : undefined;
}
function projectFacts(project: Project) {
  return {
    id: project.id, slug: project.slug, title: project.title, description: project.description, category: project.category,
    type: project.type, year: project.year, status: project.status, technologies: project.technologies,
    githubUrl: project.githubUrl, liveDemoUrl: project.liveDemoUrl, problem: project.problem, solution: project.solution,
    contribution: project.contribution, architecture: project.architecture ?? [], challenges: project.challenges ?? [],
    results: project.results ?? [], resultsContext: project.resultsContext, repositoryResults: project.repositoryResults ?? [],
    thumbnail: imageFacts(project.thumbnail), screenshots: project.screenshots?.map(imageFacts) ?? [], featured: project.featured === true,
  };
}
async function main() {
  const client = migrationClient();
  const result = await client.fetch(portfolioQuery);
  const content = normalizePortfolio(result);
  for (const local of projects) {
    const matches = content.projects.filter((remote) => remote.slug === local.slug);
    assert.equal(matches.length, 1, `Publish exactly one migrated project for ${local.slug}.`);
    assert.deepEqual(projectFacts(matches[0]), projectFacts(local), `Public project differs: ${local.slug}. Review before switching sources.`);
  }
  const rawProjects = result.projects ?? [];
  assert.equal(new Set(rawProjects.map((p) => p.slug)).size, rawProjects.length, "Duplicate public project slugs found.");
  assert.deepEqual(content.skills.it, itSkillGroups, "Publish the imported IT skills in their original order.");
  assert.deepEqual(content.skills.about, technicalSkillGroups, "Publish the imported About skills in their original order.");
  assert.deepEqual(content.aboutProjects.filter((p) => aboutProjects.some((local) => local.id === p.id)), aboutProjects, "Review the imported About project presentation.");
  console.log("Published migration verified: all four projects, original GitHub links, facts, image dimensions/captions, About presentation and both skill groupings match. You may now set SANITY_CONTENT_SOURCE=sanity and restart/rebuild. Local data remains preserved.");
}
main().catch((error: unknown) => {
  console.error(error instanceof assert.AssertionError ? error.message : "Migration verification failed. Configure the real Sanity project/dataset and read access, then publish the imported drafts. Content source has not been changed.");
  process.exitCode = 1;
});
