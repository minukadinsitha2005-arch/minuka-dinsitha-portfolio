import { createPageMetadata } from "@/lib/seo";
import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { ContentContainer } from "@/components/ui/content-container";
import { ProjectGrid } from "@/components/sections/project-grid";
import { getProjects } from "@/lib/content/projects";
import "./projects.css";

export const metadata = createPageMetadata("Projects", "The project collection of Minuka Dinsitha, Cybersecurity undergraduate and developer.", "/projects");

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className="project-showcase">
      <ContentContainer>
        <header className="project-showcase-header">
          <AnimatedReveal distance={12}>
            <p className="project-showcase-eyebrow">Academic & personal projects</p>
            <h1>WORK,<br /><span>IN FOCUS.</span></h1>
            <p className="project-showcase-description">Practical applications, collaborative learning, and ideas taking shape through technology.</p>
          </AnimatedReveal>
        </header>
        <section className="project-collection" aria-labelledby="project-collection-heading">
          <div className="project-collection-heading"><h2 id="project-collection-heading">The project collection.</h2><p>{String(projects.length).padStart(2, "0")} projects</p></div>
          <ProjectGrid projects={projects} />
        </section>
      </ContentContainer>
    </div>
  );
}
