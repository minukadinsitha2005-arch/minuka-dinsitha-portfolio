import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SecondaryButton } from "@/components/ui/button";
import { ProjectLinks } from "@/components/ui/project-links";
import { ProjectThumbnail } from "@/components/ui/project-thumbnail";
import type { Project } from "@/types/content";
import "./project-card.css";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="homepage-project project-card">
      <Card className="homepage-project-card project-card-surface">
        <ProjectThumbnail project={project} />
        <div className="homepage-project-meta">
          <Badge tone="soft">{project.category}</Badge>
          <p className="project-card-year"><time dateTime={String(project.year)}>{project.year}</time>{project.status === "in-progress" && " · Ongoing"}</p>
        </div>
        <p className="project-card-type">{project.type}</p>
        <h3 className="text-heading-md">{project.title}</h3>
        <p className="homepage-project-summary">{project.description}</p>
        {project.technologies.length > 0 && (
          <ul aria-label="Technologies" className="homepage-project-technologies">
            {project.technologies.map((technology) => <li key={technology}><Badge>{technology}</Badge></li>)}
          </ul>
        )}
        <div className="project-card-actions">
          <SecondaryButton href={`/projects/${project.slug}`}>View Details<ArrowUpRight aria-hidden="true" size={18} /><span className="sr-only">: {project.title}</span></SecondaryButton>
          <ProjectLinks project={project} />
        </div>
      </Card>
    </article>
  );
}
