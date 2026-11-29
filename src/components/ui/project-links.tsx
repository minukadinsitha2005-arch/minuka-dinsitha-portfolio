import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/github-icon";
import type { Project } from "@/types/content";

function safeUrl(value: string | undefined, github = false): string | undefined {
  if (!value) return;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return;
    if (github && (url.hostname !== "github.com" || !/^\/[^/]+\/[^/]+\/?$/.test(url.pathname))) return;
    return url.href;
  } catch { return; }
}

export function ProjectLinks({ project }: { project: Pick<Project, "title" | "githubUrl" | "liveDemoUrl"> }) {
  const github = safeUrl(project.githubUrl, true);
  const demo = safeUrl(project.liveDemoUrl);
  if (!github && !demo) return null;
  return (
    <div className="project-links">
      {github && <a href={github} target="_blank" rel="noopener noreferrer" className="editorial-button editorial-button--secondary"><GithubIcon aria-hidden="true" size={18} />View on GitHub<span className="sr-only">: {project.title} (opens in a new tab)</span></a>}
      {demo && <a href={demo} target="_blank" rel="noopener noreferrer" className="editorial-button editorial-button--secondary">View Live Demo<ArrowUpRight aria-hidden="true" size={18} /><span className="sr-only">: {project.title} (opens in a new tab)</span></a>}
    </div>
  );
}
