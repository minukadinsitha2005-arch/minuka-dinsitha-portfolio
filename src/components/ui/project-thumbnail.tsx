import Image from "next/image";
import { Layers } from "lucide-react";
import type { Project } from "@/types/content";

export function ProjectThumbnail({ project }: { project: Pick<Project, "title" | "thumbnail"> }) {
  return (
    <div className="project-thumbnail">
      {project.thumbnail ? (
        <Image src={project.thumbnail.src} alt={project.thumbnail.alt} fill sizes="(min-width: 1440px) 600px, (min-width: 640px) 45vw, 90vw" unoptimized={project.thumbnail.src.startsWith("https://")} className="project-thumbnail-image" />
      ) : (
        <div className="project-thumbnail-placeholder" role="img" aria-label={`${project.title}: preview image not available`}>
          <Layers aria-hidden="true" size={42} strokeWidth={1} />
          <span aria-hidden="true">Preview image not yet available</span>
        </div>
      )}
    </div>
  );
}
