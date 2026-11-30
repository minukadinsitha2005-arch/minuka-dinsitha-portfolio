import { createPageMetadata } from "@/lib/seo";
import { BookOpen, Check, Clock3, GraduationCap, Monitor, UserRound, UsersRound } from "lucide-react";
import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { TutorHoverCard } from "@/components/motion/tutor-hover-card";
import { TutorAchievements, TutorTestimonials } from "@/components/sections/tutor-evidence";
import { ContentContainer } from "@/components/ui/content-container";
import { TutorWhatsAppLink } from "@/components/ui/tutor-whatsapp-link";
import { getPortfolioContent } from "@/lib/content/portfolio";
import { tutor } from "@/content/tutor";
import "./tutor.css";

export const metadata = createPageMetadata("Mathematics Tutor", "English Medium Mathematics with Minuka Dinsitha for Grades 6–11 (O/L). Two years of teaching experience, with online, physical, individual and group classes.", "/tutor");

const classIcons = { online: Monitor, physical: BookOpen, individual: UserRound, group: UsersRound };
const highlightIcons = [Clock3, GraduationCap, Monitor, UsersRound];

export default async function TutorPage() {
  const { achievements, testimonials } = await getPortfolioContent();
  return (
    <div className="tutor-page">
      <ContentContainer>
        <header className="tutor-hero">
          <div className="tutor-hero-grid">
            <AnimatedReveal distance={12}>
              <p className="tutor-eyebrow">English Medium Mathematics</p>
              <h1>{tutor.hero.heading[0]}<br /><span>{tutor.hero.heading[1]}</span></h1>
              <p className="tutor-subheading">{tutor.hero.subheading}</p>
              <p className="tutor-hero-description">{tutor.hero.description}</p>
              <div className="tutor-hero-action">
                <TutorWhatsAppLink contact={tutor.whatsappContact} />
                <p>Let’s talk about your classes on WhatsApp.</p>
              </div>
            </AnimatedReveal>
            <AnimatedReveal className="tutor-hero-aside" delay={0.1} distance={12}>
              <div className="tutor-math-graphic" aria-hidden="true">
                <svg viewBox="0 0 320 260" fill="none" focusable="false">
                  <path className="tutor-graphic-grid" d="M40 40H280M40 85H280M40 130H280M40 175H280M40 220H280M70 25V235M115 25V235M160 25V235M205 25V235M250 25V235" />
                  <circle className="tutor-graphic-circle" cx="160" cy="130" r="90" />
                  <path className="tutor-graphic-triangle" d="M70 175L205 40L250 175H70Z" />
                  <path className="tutor-graphic-axis" d="M70 155H90V175M205 40V175" />
                  <circle className="tutor-graphic-point" cx="70" cy="175" r="5" />
                  <circle className="tutor-graphic-point" cx="205" cy="40" r="5" />
                  <circle className="tutor-graphic-point" cx="250" cy="175" r="5" />
                </svg>
              </div>
              <p className="tutor-aside-heading">Clear thinking.<br />Confident learning.</p>
              <p className="tutor-aside-caption">Understand. Practise. Progress.</p>
            </AnimatedReveal>
          </div>
          <ul className="tutor-highlights" aria-label="Teaching highlights">
            {tutor.hero.highlights.map((highlight, index) => {
              const Icon = highlightIcons[index];
              return <li key={highlight}><Icon aria-hidden="true" size={21} strokeWidth={1.5} /><span>{highlight}</span></li>;
            })}
          </ul>
        </header>

        <section className="tutor-section tutor-split" aria-labelledby="tutor-about">
          <div className="tutor-section-heading">
            <p className="tutor-eyebrow">About my teaching</p>
            <h2 id="tutor-about">Understanding comes first.</h2>
          </div>
          <AnimatedReveal distance={12}><p className="tutor-introduction">{tutor.introduction}</p></AnimatedReveal>
        </section>

        <section className="tutor-section tutor-split" aria-labelledby="tutor-subjects">
          <div className="tutor-section-heading">
            <p className="tutor-eyebrow">What I teach</p>
            <h2 id="tutor-subjects">A stronger foundation.</h2>
          </div>
          <AnimatedReveal distance={12}>
            <div className="tutor-subject-card">
              <GraduationCap aria-hidden="true" size={28} strokeWidth={1.5} />
              <h3>{tutor.subjects[0]}</h3>
              <p>{tutor.levels[0]}</p>
              <p className="tutor-subject-note">Build understanding step by step, from everyday classwork to O/L preparation.</p>
            </div>
          </AnimatedReveal>
        </section>

        <section className="tutor-section" aria-labelledby="tutor-options">
          <div className="tutor-section-heading">
            <p className="tutor-eyebrow">Class options</p>
            <h2 id="tutor-options">Your way to learn.</h2>
          </div>
          <ul className="tutor-option-grid">
            {tutor.classOptions.map((option, index) => {
              const Icon = classIcons[option.id];
              return (
                <li key={option.id}>
                  <AnimatedReveal delay={(index % 2) * 0.06} distance={12}>
                    <TutorHoverCard>
                      <article className="tutor-option-card">
                        <Icon aria-hidden="true" size={27} strokeWidth={1.5} />
                        <h3>{option.title}</h3>
                        <p>{option.description}</p>
                      </article>
                    </TutorHoverCard>
                  </AnimatedReveal>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="tutor-section tutor-split" aria-labelledby="tutor-approach">
          <div className="tutor-section-heading">
            <p className="tutor-eyebrow">My teaching approach</p>
            <h2 id="tutor-approach">More than a formula.</h2>
          </div>
          <ul className="tutor-approach-list">
            {tutor.approach.map((item) => (
              <li key={item.title}>
                <AnimatedReveal distance={10}>
                  <div className="tutor-approach-item">
                    <Check aria-hidden="true" size={19} strokeWidth={1.5} />
                    <div><h3>{item.title}</h3><p>{item.description}</p></div>
                  </div>
                </AnimatedReveal>
              </li>
            ))}
          </ul>
        </section>

        <TutorAchievements achievements={achievements} />
        <TutorTestimonials testimonials={testimonials} />

        <section className="tutor-section tutor-contact" aria-labelledby="tutor-join">
          <AnimatedReveal distance={12}>
            <div className="tutor-contact-panel">
              <p className="tutor-eyebrow">Join my classes</p>
              <h2 id="tutor-join">{tutor.contact.heading}</h2>
              <div className="tutor-contact-bottom">
                <p>{tutor.contact.description}</p>
                <div className="tutor-contact-action">
                  <TutorWhatsAppLink contact={tutor.whatsappContact} />
                  <p>Enquire on WhatsApp</p>
                </div>
              </div>
            </div>
          </AnimatedReveal>
        </section>
      </ContentContainer>
    </div>
  );
}
