import { projects } from "../../src/content/projects";
import { aboutProjects, technicalSkillGroups } from "../../src/content/about";
import { itSkillGroups } from "../../src/content/it";

/** Deterministic draft IDs make reruns safe. No empty collections are seeded. */
export function migrationPlan() {
  const projectDocuments = projects.map(({ id, slug, ...project }, displayOrder) => {
    const about = aboutProjects.find((entry) => entry.id === id);
    return {
      _id: `drafts.portfolio-project-${id}`, _type: "project", legacyId: id,
      ...project, slug: { _type: "slug", current: slug }, displayOrder,
      ...(about ? { aboutSummary: { title: about.title, description: about.summary, details: [...about.details], technologies: [...about.technologies] } } : {}),
    };
  });
  const skillDocuments = ([{ surface: "it", groups: itSkillGroups }, { surface: "about", groups: technicalSkillGroups }] as const).flatMap(({ surface, groups }) => groups.flatMap((group, categoryOrder) => group.items.map((name, displayOrder) => ({
    _id: `drafts.portfolio-skill-${surface}-${categoryOrder}-${displayOrder}`, _type: "technicalSkill", name,
    category: group.title, surface, categoryOrder, displayOrder, visible: true,
  }))));
  return [...projectDocuments, ...skillDocuments];
}
