import Image from "next/image";
import { AnimatedReveal } from "@/components/motion/animated-reveal";
import type { ContentImage } from "@/types/content";

export function ProjectGallery({ images }: { images?: readonly ContentImage[] }) {
  if (!images?.length) return null;
  return (
    <section className="project-detail-section" aria-labelledby="project-visuals">
      <h2 id="project-visuals">Project visuals.</h2>
      <div className="project-gallery">
        {images.map((image, index) => (
          <AnimatedReveal key={image.src} delay={(index % 2) * 0.06} distance={12}>
            <figure>
              <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1024px) 70vw, 90vw" unoptimized={image.src.startsWith("https://")} className="project-gallery-image" />
              {image.caption && <figcaption>{image.caption}</figcaption>}
            </figure>
          </AnimatedReveal>
        ))}
      </div>
    </section>
  );
}
