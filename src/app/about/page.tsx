import { createPageMetadata } from "@/lib/seo";
import { ArrowUpRight, Code2, GraduationCap } from "lucide-react";
import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { ContentContainer } from "@/components/ui/content-container";
import { about, tutoringExperience } from "@/content/about";
import { getPortfolioContent } from "@/lib/content/portfolio";
import { profile } from "@/content/profile";
import "./about.css";

export const metadata = createPageMetadata("About", "Beyond the code: meet Minuka Dinsitha, a Cybersecurity undergraduate at SLIIT with interests in technology, education, and entrepreneurship.", "/about");

export default async function AboutPage() {
  const { aboutProjects, skills } = await getPortfolioContent();
  const technicalSkillGroups = skills.about;
  return (
    <div className="about-page">
      <ContentContainer>
        <section aria-labelledby="about-title" className="about-introduction">
          <AnimatedReveal distance={12}>
            <p className="about-eyebrow"><span aria-hidden="true" />About me</p>
            <h1 id="about-title" className="about-title">
              {about.heading.lead} <span>{about.heading.emphasis}</span>
            </h1>
          </AnimatedReveal>
          <div className="about-intro-grid">
            <div className="about-identity">
              <span aria-hidden="true" className="about-asterisk">✳</span>
              <p>{profile.name}</p>
              <p className="about-muted">Cybersecurity Undergraduate</p>
            </div>
            <AnimatedReveal delay={0.1} distance={12} className="about-intro-copy">
              {about.introduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </AnimatedReveal>
          </div>
        </section>

        <section aria-labelledby="about-education" className="about-section">
          <div className="about-section-grid">
            <AnimatedReveal className="about-section-heading" distance={10}>
              <p className="about-eyebrow"><span aria-hidden="true">01</span>Education</p>
              <h2 id="about-education">Learning.<br />Always.</h2>
              <GraduationCap aria-hidden="true" size={32} strokeWidth={1.25} className="about-section-icon" />
            </AnimatedReveal>
            <ol className="about-timeline" aria-label="Education, most recent first">
              {about.education.map((entry, index) => (
                <li key={entry.id} className="about-timeline-item">
                  <span aria-hidden="true" className="about-timeline-dot" />
                  <AnimatedReveal delay={index * 0.06} distance={16}>
                    <article className={`about-education-card ${entry.expected ? "about-current-study" : ""}`}>
                      <p className="about-date">
                        {entry.expected && "Expected graduation: "}<time dateTime={entry.year}>{entry.year}</time>
                      </p>
                      <h3>{entry.institution}</h3>
                      <p className="about-qualification">{entry.qualification}</p>
                      {entry.detail && <p className="about-muted">{entry.detail}</p>}
                      {entry.results.length > 0 && (
                        <details className="about-details">
                          <summary>Subject results<span className="sr-only"> — {entry.qualification}</span></summary>
                          <dl className="about-results">
                            {entry.results.map(({ subject, grade }) => (
                              <div key={subject}><dt>{subject}</dt><dd>{grade}</dd></div>
                            ))}
                          </dl>
                        </details>
                      )}
                    </article>
                  </AnimatedReveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="about-skills" className="about-section">
          <AnimatedReveal className="about-section-top" distance={10}>
            <div className="about-section-heading">
              <p className="about-eyebrow"><span aria-hidden="true">02</span>Skills</p>
              <h2 id="about-skills">What I bring.</h2>
            </div>
            <span aria-hidden="true" className="about-outline-circle"><ArrowUpRight size={25} strokeWidth={1.25} /></span>
          </AnimatedReveal>
          <div className="about-skills-grid">
            <AnimatedReveal distance={14} className="about-skill-reveal">
              <div className="about-skill-card">
                <Code2 aria-hidden="true" size={26} strokeWidth={1.25} />
                <h3>Technical skills</h3>
                <dl className="about-skill-groups">
                  {technicalSkillGroups.map(({ title, items }) => (
                    <div key={title}>
                      <dt>{title}</dt>
                      <dd><ul className="about-technical-list">{items.map((skill) => <li key={skill}>{skill}</li>)}</ul></dd>
                    </div>
                  ))}
                </dl>
              </div>
            </AnimatedReveal>
            <AnimatedReveal delay={0.08} distance={14} className="about-skill-reveal">
              <div className="about-skill-card about-soft-skills">
                <h3>Soft skills</h3>
                <ul className="about-soft-skill-list">
                  {about.softSkills.map((skill, index) => (
                    <li key={skill}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{skill}</li>
                  ))}
                </ul>
              </div>
            </AnimatedReveal>
          </div>
        </section>

        <section aria-labelledby="about-certifications" className="about-section">
          <AnimatedReveal className="about-section-top" distance={10}>
            <div className="about-section-heading">
              <p className="about-eyebrow"><span aria-hidden="true">03</span>Certifications</p>
              <h2 id="about-certifications">Beyond technology.</h2>
            </div>
            <p className="about-provider">{about.qualificationProvider}<br /><span>English qualifications</span></p>
          </AnimatedReveal>
          <ul className="about-certification-grid">
            {about.qualifications.map((qualification, index) => (
              <li key={qualification}>
                <AnimatedReveal delay={index * 0.06} distance={14}>
                  <article className="about-certification-card">
                    <span aria-hidden="true" className="about-certificate-number">0{index + 1}</span>
                    <h3>{qualification}</h3>
                    <p>English qualification</p>
                    <span aria-hidden="true" className="about-certificate-mark" />
                  </article>
                </AnimatedReveal>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="about-projects" className="about-section">
          <AnimatedReveal className="about-section-top" distance={10}>
            <div className="about-section-heading">
              <p className="about-eyebrow"><span aria-hidden="true">04</span>Academic & personal projects</p>
              <h2 id="about-projects">Learning by building.</h2>
            </div>
          </AnimatedReveal>
          <div className="about-project-grid">
            {aboutProjects.map((project, index) => (
              <AnimatedReveal key={project.id} delay={index * 0.06} distance={14}>
                <article className="about-project-card" aria-labelledby={`about-project-${project.id}`}>
                  <p className="about-project-meta">{project.kind}<span><time dateTime={project.year}>{project.year}</time>{project.ongoing && " — Ongoing"}</span></p>
                  <h3 id={`about-project-${project.id}`}>{project.title}</h3>
                  <p className="about-project-summary">{project.summary}</p>
                  <details className="about-details">
                    <summary>Project details<span className="sr-only"> — {project.title}</span></summary>
                    <ul className="about-detail-list">{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                    {project.technologies.length > 0 && (
                      <div className="about-project-technologies">
                        <p>Technologies</p>
                        <ul className="about-technical-list">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                      </div>
                    )}
                  </details>
                </article>
              </AnimatedReveal>
            ))}
          </div>
        </section>

        <section aria-labelledby="about-experience" className="about-section">
          <div className="about-section-grid">
            <AnimatedReveal className="about-section-heading" distance={10}>
              <p className="about-eyebrow"><span aria-hidden="true">05</span>Experience</p>
              <h2 id="about-experience">Sharing knowledge.</h2>
            </AnimatedReveal>
            <AnimatedReveal distance={14}>
              <article className="about-experience-card" aria-labelledby="about-tutor-role">
                <p className="about-project-meta">{tutoringExperience.format}<span>{tutoringExperience.period}</span></p>
                <h3 id="about-tutor-role">{tutoringExperience.role}</h3>
                <ul className="about-detail-list">{tutoringExperience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
              </article>
            </AnimatedReveal>
          </div>
        </section>

      </ContentContainer>
    </div>
  );
}
