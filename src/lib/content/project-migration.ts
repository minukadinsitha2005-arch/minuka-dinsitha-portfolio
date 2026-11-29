import type { Project } from "@/types/content";

/** Explicit migration view: original local records plus normalized published CMS records. */
export function combineMigrationProjects(local: readonly Project[], published: readonly Project[]): readonly Project[] {
  const bySlug = new Map(local.map((project) => [project.slug, project]));
  // Published CMS content replaces the same slug without moving/duplicating the original card.
  for (const project of published) bySlug.set(project.slug, project);
  return [...bySlug.values()];
}
