import type { Project } from "@/types/content";

/** CMS-only mode is an explicit cutover after the original records are verified. */
export function projectSource(configured: boolean, override?: string) {
  const source = override ?? (configured ? "migration" : "local");
  if (source !== "local" && source !== "migration" && source !== "sanity") {
    throw new Error("SANITY_PROJECTS_SOURCE must be local, sanity or migration.");
  }
  return source;
}

/** Explicit migration view: original local records plus normalized published CMS records. */
export function combineMigrationProjects(local: readonly Project[], published: readonly Project[]): readonly Project[] {
  const bySlug = new Map(local.map((project) => [project.slug, project]));
  // Published CMS content replaces the same slug without moving/duplicating the original card.
  for (const project of published) bySlug.set(project.slug, project);
  return [...bySlug.values()];
}
