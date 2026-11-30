import { HomeHero } from "@/components/sections/home-hero";
import { CareerCards } from "@/components/sections/career-cards";
import { AboutPreview, ContactCallToAction, EducationPreview, FeaturedProjectsPreview } from "@/components/sections/homepage-previews";
import { createPageMetadata, siteDescription } from "@/lib/seo";

export const metadata = createPageMetadata("Minuka Dinsitha — Personal Portfolio", siteDescription, "/");

export default function Home() {
  return (
    <>
      <HomeHero />
      <CareerCards />
      <AboutPreview />
      <FeaturedProjectsPreview />
      <EducationPreview />
      <ContactCallToAction />
    </>
  );
}
