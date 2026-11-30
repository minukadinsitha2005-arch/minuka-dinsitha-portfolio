import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { CertificationCard } from "@/components/ui/certification-card";
import type { TechnicalCertification } from "@/types/it";

type TechnicalCertificationsProps = {
  readonly certifications: readonly TechnicalCertification[];
  readonly heading: string;
  readonly emptyMessage: string;
  readonly id?: string;
  readonly sectionNumber?: string;
};

export function TechnicalCertifications({ certifications, heading, emptyMessage, id = "it-certifications", sectionNumber = "05" }: TechnicalCertificationsProps) {
  return (
    <section aria-labelledby={id} className="it-section">
      <AnimatedReveal className="it-section-heading it-heading-space" distance={10}>
        <p className="it-eyebrow"><span aria-hidden="true">{sectionNumber} /</span>IT Certifications</p>
        <h2 id={id}>{heading}</h2>
      </AnimatedReveal>
      {certifications.length > 0 ? (
        <div className="it-qualification-grid">
          {certifications.map((certification, index) => (
            <AnimatedReveal key={certification.id} delay={(index % 3) * 0.06} distance={12}>
              <CertificationCard certification={certification} />
            </AnimatedReveal>
          ))}
        </div>
      ) : <AnimatedReveal distance={10}><p className="it-qualification-note">{emptyMessage}</p></AnimatedReveal>}
    </section>
  );
}
