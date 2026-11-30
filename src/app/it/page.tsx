import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight, BrainCircuit, ChartColumn, Code2, Database, GitBranch, GraduationCap, Layers, Lightbulb, Monitor, Server, ShieldCheck } from "lucide-react";
import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { TechnicalCertifications } from "@/components/sections/technical-certifications";
import { ContentContainer } from "@/components/ui/content-container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/button";
import { careerDownloads, itIndustry } from "@/content/it";
import { getPortfolioContent } from "@/lib/content/portfolio";
import "./it.css";

export const metadata = createPageMetadata("IT Industry", "Explore Minuka Dinsitha's Cybersecurity studies, software development skills, academic and personal projects, and technology career interests.", "/it");

const skillIcons = [Code2, Layers, Server, Database, GitBranch, ChartColumn, Monitor];
const interestIcons = [ShieldCheck, BrainCircuit, Lightbulb];

export default async function ItPage() {
  const content = await getPortfolioContent();
  const itSkillGroups = content.skills.it;
  const industryExperience = content.experience;
  const technicalCertifications = content.certifications;
  const itProjectPreviews = content.projects.map(({ id, slug, title, type, year, status, description, technologies }) => ({
    id, title, kind: type, year: String(year), ongoing: status === "in-progress", summary: description,
    technologies: technologies.slice(0, 3), href: `/projects/${slug}`,
  }));
  return (
    <div className="it-page">
      <ContentContainer>
        <section aria-labelledby="it-title" className="it-hero">
          <div className="it-hero-grid">
            <AnimatedReveal distance={14}>
              <p className="it-eyebrow"><span aria-hidden="true" />IT Industry</p>
              <h1 id="it-title">{itIndustry.hero.heading[0]}<span>{itIndustry.hero.heading[1]}</span></h1>
              <p className="it-identity">{itIndustry.hero.identity}</p>
            </AnimatedReveal>
            <div className="it-hero-graphic" aria-hidden="true">
              <svg viewBox="0 0 280 280" fill="none">
                <path d="M40 40H240V240H40Z M40 140H240 M140 40V240 M69 69L211 211 M211 69L69 211" className="it-graphic-grid" />
                <circle cx="140" cy="140" r="100" className="it-graphic-grid" />
                <circle cx="140" cy="140" r="60" className="it-graphic-ring" />
                <path d="M140 115L165 140L140 165L115 140Z" className="it-graphic-center" />
                {[[40, 140], [140, 40], [240, 140], [140, 240]].map(([cx, cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="5" className="it-graphic-node" />)}
              </svg>
            </div>
          </div>
          <ul className="it-supporting-areas" aria-label="Supporting areas">
            {itIndustry.hero.supportingAreas.map((area) => <li key={area}>{area}</li>)}
          </ul>
        </section>

        <section aria-labelledby="it-introduction" className="it-section it-split">
          <AnimatedReveal className="it-section-heading" distance={10}>
            <p className="it-eyebrow"><span aria-hidden="true">01</span>Professional introduction</p>
            <h2 id="it-introduction">{itIndustry.introduction.heading}</h2>
          </AnimatedReveal>
          <AnimatedReveal distance={14} className="it-introduction-copy">
            {itIndustry.introduction.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </AnimatedReveal>
        </section>

        <section aria-labelledby="it-skills" className="it-section">
          <AnimatedReveal className="it-section-heading it-heading-space" distance={10}>
            <p className="it-eyebrow"><span aria-hidden="true">02</span>Technical skills</p>
            <h2 id="it-skills">Tools for the work.</h2>
          </AnimatedReveal>
          <div className="it-skill-grid">
            {itSkillGroups.map((group, index) => {
              const Icon = skillIcons[index] ?? Code2;
              return (
                <AnimatedReveal key={group.title} delay={(index % 3) * 0.06} distance={12}>
                  <article className="it-skill-card" aria-labelledby={`it-skill-${index}`}>
                    <div className="it-card-top"><Icon aria-hidden="true" size={24} strokeWidth={1.4} /><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span></div>
                    <h3 id={`it-skill-${index}`}>{group.title}</h3>
                    <ul className="it-tags">{group.items.map((skill) => <li key={skill}>{skill}</li>)}</ul>
                  </article>
                </AnimatedReveal>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="it-projects" className="it-section">
          <div className="it-section-top">
            <div className="it-section-heading">
              <p className="it-eyebrow"><span aria-hidden="true">03</span>Projects preview</p>
              <h2 id="it-projects">Ideas into applications.</h2>
            </div>
            <Link href="/projects" className="it-text-link">View all projects<ArrowUpRight aria-hidden="true" size={18} /></Link>
          </div>
          <div className="it-project-grid">
            {itProjectPreviews.map((project, index) => (
              <AnimatedReveal key={project.id} delay={(index % 2) * 0.08} distance={14}>
                <article className="it-project">
                  <Link href={project.href} className="it-project-card" aria-labelledby={`it-project-${project.id} it-project-action-${project.id}`}>
                    <p className="it-project-meta">{project.kind}<span><time dateTime={project.year}>{project.year}</time>{project.ongoing && " · Ongoing"}</span></p>
                    <h3 id={`it-project-${project.id}`}>{project.title}</h3>
                    <p className="it-project-summary">{project.summary}</p>
                    {project.technologies.length > 0 && <ul className="it-tags" aria-label="Selected project technologies">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>}
                    <span className="it-project-action" id={`it-project-action-${project.id}`}>View details<ArrowUpRight aria-hidden="true" size={21} strokeWidth={1.4} /></span>
                  </Link>
                </article>
              </AnimatedReveal>
            ))}
          </div>
        </section>

        <section aria-labelledby="it-journey" className="it-section it-split">
          <AnimatedReveal className="it-section-heading" distance={10}>
            <p className="it-eyebrow"><span aria-hidden="true">04</span>Professional journey</p>
            <h2 id="it-journey">{itIndustry.journey.heading}</h2>
          </AnimatedReveal>
          <div className="it-journey-list">
            <AnimatedReveal distance={14}>
              <article className="it-study-card">
                <GraduationCap aria-hidden="true" size={27} strokeWidth={1.3} />
                <p className="it-card-label">Current study · {itIndustry.journey.institution}</p>
                <h3>{itIndustry.journey.studyTitle}</h3>
                <p>{itIndustry.journey.specialization}</p>
                <p className="it-study-date">Expected graduation: <time dateTime={itIndustry.journey.expectedGraduation}>{itIndustry.journey.expectedGraduation}</time></p>
              </article>
            </AnimatedReveal>
            {industryExperience.length > 0 ? industryExperience.map((experience) => (
              <AnimatedReveal key={experience.id} distance={14}>
                <article className="it-experience-card">
                  <p className="it-card-label">{experience.organization} · {experience.period}</p>
                  <h3>{experience.role}</h3>
                  <p>{experience.description}</p>
                </article>
              </AnimatedReveal>
            )) : (
              <AnimatedReveal distance={14}>
                <div className="it-experience-empty"><h3>{itIndustry.journey.emptyHeading}</h3><p>{itIndustry.journey.emptyDescription}</p></div>
              </AnimatedReveal>
            )}
          </div>
        </section>

        <TechnicalCertifications
          certifications={technicalCertifications}
          heading={itIndustry.certifications.heading}
          emptyMessage={itIndustry.certifications.technicalEmpty}
        />

        <section aria-labelledby="it-interests" className="it-section">
          <AnimatedReveal className="it-section-heading it-heading-space" distance={10}>
            <p className="it-eyebrow"><span aria-hidden="true">06</span>Career interests</p>
            <h2 id="it-interests">Where I want to grow.</h2>
          </AnimatedReveal>
          <div className="it-interest-grid">
            {itIndustry.careerInterests.map((interest, index) => {
              const Icon = interestIcons[index] ?? Lightbulb;
              return (
                <AnimatedReveal key={interest.title} delay={index * 0.06} distance={12}>
                  <article className="it-interest-card"><Icon aria-hidden="true" size={26} strokeWidth={1.3} /><h3>{interest.title}</h3><p>{interest.description}</p></article>
                </AnimatedReveal>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="it-contact" className="it-section it-contact-section">
          <AnimatedReveal distance={14}>
            <div className="it-contact-panel">
              <p className="it-eyebrow"><span aria-hidden="true">07</span>Start a conversation</p>
              <h2 id="it-contact">{itIndustry.contact.heading}</h2>
              <div className="it-contact-bottom">
                <p>{itIndustry.contact.description}</p>
                <div className="it-actions">
                  <PrimaryButton href="/projects">View Projects<ArrowUpRight aria-hidden="true" size={18} /></PrimaryButton>
                  <SecondaryButton href="/contact">Contact Me<ArrowUpRight aria-hidden="true" size={18} /></SecondaryButton>
                  {careerDownloads.cv?.approvedForPublication && careerDownloads.cv.current && <a href={careerDownloads.cv.href} download className="it-text-link">Download CV<ArrowUpRight aria-hidden="true" size={18} /></a>}
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </section>
      </ContentContainer>
    </div>
  );
}
