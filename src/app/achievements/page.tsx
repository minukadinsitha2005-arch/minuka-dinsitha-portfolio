import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { AchievementGallery } from "@/components/sections/content-collections";
import { Badge } from "@/components/ui/badge";
import { ContentContainer } from "@/components/ui/content-container";
import { SectionHeading } from "@/components/ui/section-heading";
import { achievementCategories } from "@/content/achievements";
import { getPortfolioContent } from "@/lib/content/portfolio";

export const metadata = createPageMetadata("Achievements", "Verified academic, technical, teaching and personal achievements shared by Minuka Dinsitha.", "/achievements");

export default async function AchievementsPage() {
  const { achievements } = await getPortfolioContent();
  return (
    <div className="content-collection-page">
      <ContentContainer>
        <header className="collection-page-header">
          <AnimatedReveal distance={12}>
            <SectionHeading as="h1" eyebrow="Achievements" title={<>PROGRESS,<br /><span>WITH PURPOSE.</span></>} description="A collection of verified academic, technical, teaching, and personal milestones." />
          </AnimatedReveal>
          <ul className="achievement-categories" aria-label="Achievement categories">
            {achievementCategories.map((category) => <li key={category}><Badge tone="soft">{category}</Badge></li>)}
          </ul>
        </header>
        <section className="collection-page-section" aria-labelledby="achievements-collection">
          <h2 id="achievements-collection">The achievements.</h2>
          <AchievementGallery achievements={achievements} />
        </section>
        <nav className="collection-page-links" aria-label="Related pages"><Link href="/about">About Minuka</Link><Link href="/entrepreneurship">Explore entrepreneurship</Link></nav>
      </ContentContainer>
    </div>
  );
}
