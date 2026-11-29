import type { ContentArea, Testimonial } from "@/types/content";

/** Genuine, explicitly approved quotes only. Keep consent records and private identities elsewhere. */
export const testimonials: readonly Testimonial[] = [];

export function isPublishedTestimonial(item: Testimonial) {
  return item.published === true && item.publicationConsent === "granted"
    && item.name.trim().length > 0 && item.testimonial.trim().length > 0;
}

/** Filtering precedes rendering; sorting a new array preserves the source collection. */
export function getPublishedTestimonials(collection: readonly Testimonial[] = testimonials, context?: ContentArea) {
  const order = ({ displayOrder }: Testimonial) => typeof displayOrder === "number" && Number.isFinite(displayOrder) ? displayOrder : Number.MAX_SAFE_INTEGER;
  return collection
    .filter((item) => isPublishedTestimonial(item) && (!context || item.context === context))
    .sort((a, b) => order(a) - order(b));
}
