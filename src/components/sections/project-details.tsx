import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { ContentContainer } from "@/components/ui/content-container";
import { Badge } from "@/components/ui/badge";
import { ProjectLinks } from "@/components/ui/project-links";
import { ProjectGallery } from "@/components/sections/project-gallery";
import type { Project } from "@/types/content";

export function ProjectDetails({ project }: { project: Project }) {
  const sections = [
    { title: "The problem.", value: project.problem },
    { title: "The solution.", value: project.solution },
    { title: "My contribution.", value: project.contribution },
    { title: "Architecture.", value: project.architecture },
    { title: "Challenges.", value: project.challenges },
  ].filter((section) => typeof section.value === "string" ? section.value.trim().length > 0 : Boolean(section.value?.length));

  return (
    <div className="project-showcase project-detail">
      <ContentContainer>
        <header className="project-showcase-header">
          <Link href="/projects" className="project-back-link"><ArrowLeft aria-hidden="true" size={17} />Back to projects</Link>
          <AnimatedReveal distance={12}>
            <p className="project-showcase-eyebrow">{project.type}</p>
            <h1>{project.title}</h1>
            <p className="project-showcase-description">{project.description}</p>
          </AnimatedReveal>
          <dl className="project-facts">
            <div><dt>Category</dt><dd>{project.category}</dd></div>
            <div><dt>Year</dt><dd><time dateTime={String(project.year)}>{project.year}</time>{project.status === "in-progress" && " — Ongoing"}</dd></div>
            <div><dt>Project type</dt><dd>{project.type}</dd></div>
          </dl>
          <ProjectLinks project={project} />
        </header>

        {project.technologies.length > 0 && (
          <section className="project-detail-section" aria-labelledby="project-technologies">
            <h2 id="project-technologies">Technologies.</h2>
            <ul className="project-technologies">{project.technologies.map((technology) => <li key={technology}><Badge>{technology}</Badge></li>)}</ul>
          </section>
        )}

        {sections.map((section, index) => (
          <section key={section.title} className="project-detail-section project-detail-split" aria-labelledby={`project-section-${index}`}>
            <h2 id={`project-section-${index}`}>{section.title}</h2>
            <AnimatedReveal distance={12}>
              {typeof section.value === "string" ? <p>{section.value}</p> : <ul className="project-detail-list">{section.value?.map((item) => <li key={item}>{item}</li>)}</ul>}
            </AnimatedReveal>
          </section>
        ))}

        {Boolean(project.results?.length || project.repositoryResults?.length) && (
          <section className="project-detail-section project-detail-split" aria-labelledby="project-results">
            <h2 id="project-results">Results.</h2>
            <AnimatedReveal distance={12}>
              {project.resultsContext && <h3 className="project-results-label">{project.resultsContext}</h3>}
              {Boolean(project.results?.length) && <ul className="project-detail-list">{project.results?.map((result) => <li key={result}>{result}</li>)}</ul>}
              {Boolean(project.repositoryResults?.length) && (
                <div className="project-repository-results"><h3>Saved repository evaluation</h3>{project.repositoryResults?.map((result) => <p key={result}>{result}</p>)}</div>
              )}
            </AnimatedReveal>
          </section>
        )}

        <ProjectGallery images={project.screenshots} />
        <div className="project-detail-footer"><Link href="/projects" className="project-back-link"><ArrowLeft aria-hidden="true" size={17} />Back to projects</Link><ProjectLinks project={project} /></div>
      </ContentContainer>
    </div>
  );
}
