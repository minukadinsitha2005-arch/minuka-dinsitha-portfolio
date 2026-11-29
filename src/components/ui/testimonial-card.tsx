import Image from "next/image";
import { ContentDateText } from "@/components/ui/content-date";
import { isPublishedTestimonial } from "@/content/testimonials";
import type { Testimonial } from "@/types/content";
import "./collection-card.css";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  if (!isPublishedTestimonial(testimonial)) return null;

  return (
    <figure className="collection-card testimonial-card">
      <blockquote><p>{testimonial.testimonial}</p></blockquote>
      <figcaption className="testimonial-attribution">
        {testimonial.image && testimonial.imagePublicationConsent === "granted" && (
          <Image src={testimonial.image.src} alt={testimonial.image.alt} width={testimonial.image.width} height={testimonial.image.height} sizes="48px" unoptimized={testimonial.image.src.startsWith("https://")} className="testimonial-image" />
        )}
        <div>
          <p className="testimonial-name">{testimonial.name}</p>
          {testimonial.role?.trim() && <p className="testimonial-role">{testimonial.role}</p>}
          <ContentDateText date={testimonial.date} />
        </div>
      </figcaption>
    </figure>
  );
}
