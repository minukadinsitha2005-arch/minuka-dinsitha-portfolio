import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { projects as localProjects } from "@/content/projects";
import { achievements as localAchievements } from "@/content/achievements";
import { testimonials as localTestimonials } from "@/content/testimonials";
import { ventures as localVentures } from "@/content/ventures";
import { technicalCertifications } from "@/content/certifications";
import { industryExperience, itSkillGroups } from "@/content/it";
import { aboutProjects, technicalSkillGroups } from "@/content/about";
import { getPublishedClient } from "@/sanity/client";
import { normalizePortfolio, type PortfolioContent } from "@/sanity/normalize";
import { portfolioQuery } from "@/sanity/queries";

export const PORTFOLIO_CACHE_TAG = "sanity:portfolio";

export async function getPortfolioContent(): Promise<PortfolioContent> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });
  cacheTag(PORTFOLIO_CACHE_TAG);
  const source = process.env.SANITY_CONTENT_SOURCE ?? "local";
  if (source === "local") return {
    projects: localProjects, achievements: localAchievements, testimonials: localTestimonials,
    ventures: localVentures, certifications: technicalCertifications, experience: industryExperience,
    skills: { it: itSkillGroups, about: technicalSkillGroups }, aboutProjects,
  };
  if (source !== "sanity") throw new Error("SANITY_CONTENT_SOURCE must be local or sanity.");
  // An empty CMS result is authoritative. Never resurrect deleted items from local data.
  const content = await getPublishedClient().fetch(portfolioQuery, {}, { cache: "no-store" });
  return normalizePortfolio(content);
}

export async function getProjects() { return (await getPortfolioContent()).projects; }
export async function getProjectBySlug(slug: string) { return (await getProjects()).find((project) => project.slug === slug); }
export async function getFeaturedProjects() { return (await getProjects()).filter((p) => p.featured === true).slice(0, 3); }
