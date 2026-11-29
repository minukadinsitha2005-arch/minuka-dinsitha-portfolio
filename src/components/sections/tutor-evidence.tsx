import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { AchievementGallery } from "@/components/sections/content-collections";
import { TestimonialCard } from "@/components/ui/testimonial-card";
import { getTeachingAchievements } from "@/content/achievements";
import { getPublishedTestimonials } from "@/content/testimonials";
import type { Achievement, Testimonial } from "@/types/content";

/** Empty collections omit the whole section, including its heading. */
export function TutorAchievements({ achievements }: { achievements: readonly Achievement[] }) {
  const teaching = getTeachingAchievements(achievements);
  if (!teaching.length) return null;

  return (
    <section className="tutor-section" aria-labelledby="tutor-achievements">
      <div className="tutor-section-heading">
        <p className="tutor-eyebrow">Achievements</p>
        <h2 id="tutor-achievements">Teaching milestones.</h2>
      </div>
      <div className="tutor-evidence-gallery"><AchievementGallery achievements={teaching} /></div>
    </section>
  );
}

export function TutorTestimonials({ testimonials }: { testimonials: readonly Testimonial[] }) {
  const approved = getPublishedTestimonials(testimonials, "tutor");
  if (!approved.length) return null;

  return (
    <section className="tutor-section" aria-labelledby="tutor-testimonials">
      <div className="tutor-section-heading">
        <p className="tutor-eyebrow">Student testimonials</p>
        <h2 id="tutor-testimonials">From students & parents.</h2>
      </div>
      <ul className="tutor-evidence-grid">
        {approved.map((testimonial) => (
          <li key={testimonial.id}>
            <AnimatedReveal distance={12}>
              <TestimonialCard testimonial={testimonial} />
            </AnimatedReveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
