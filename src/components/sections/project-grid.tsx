import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { ProjectCard } from "@/components/ui/project-card";
import type { Project } from "@/types/content";

export function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="project-showcase-grid">
      {projects.map((project, index) => (
        <AnimatedReveal key={project.id} delay={(index % 2) * 0.08} distance={14}>
          <ProjectCard project={project} />
        </AnimatedReveal>
      ))}
    </div>
  );
}
