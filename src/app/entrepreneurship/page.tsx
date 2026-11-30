import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { VentureGallery } from "@/components/sections/content-collections";
import { ContentContainer } from "@/components/ui/content-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { entrepreneurship } from "@/content/ventures";
import { getPortfolioContent } from "@/lib/content/portfolio";

export const metadata = createPageMetadata("Entrepreneurship", "Exploring entrepreneurship, technology, and opportunities to build meaningful solutions — Minuka Dinsitha.", "/entrepreneurship");

export default async function EntrepreneurshipPage() {
  const { ventures } = await getPortfolioContent();
  return (
    <div className="content-collection-page">
      <ContentContainer>
        <header className="collection-page-header">
          <AnimatedReveal distance={12}>
            <SectionHeading as="h1" eyebrow="Entrepreneurship" title={entrepreneurship.heading} description={entrepreneurship.introduction} />
          </AnimatedReveal>
        </header>
        <section className="collection-page-section" aria-labelledby="ventures-collection">
          <h2 id="ventures-collection">Initiatives & ventures.</h2>
          <VentureGallery ventures={ventures} />
        </section>
        <nav className="collection-page-links" aria-label="Related pages"><Link href="/projects">Explore my projects</Link><Link href="/achievements">Explore achievements</Link></nav>
      </ContentContainer>
    </div>
  );
}
