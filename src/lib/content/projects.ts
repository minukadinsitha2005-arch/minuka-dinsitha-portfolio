import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { projects as localProjects } from "@/content/projects";
import { getPublishedClient } from "@/sanity/client";
import { hasSanityConfig } from "@/sanity/env";
import { normalizePortfolio } from "@/sanity/normalize";
import { portfolioQuery } from "@/sanity/queries";
import { PORTFOLIO_CACHE_TAG } from "./portfolio";
import { combineMigrationProjects } from "./project-migration";

/** Projects have a separate cutover so the other pages keep their current data. */
export async function getProjects() {
  "use cache";
  // Keep static navigation/real 404s supported by this installed Next.js version.
  // The first request after one second refreshes the server cache in the background.
  cacheLife({ stale: 30, revalidate: 1, expire: 300 });
  cacheTag(PORTFOLIO_CACHE_TAG);
  const source = process.env.SANITY_PROJECTS_SOURCE ?? (hasSanityConfig() ? "sanity" : "local");
  if (source === "local") return localProjects;
  if (source !== "sanity" && source !== "migration") throw new Error("SANITY_PROJECTS_SOURCE must be local, sanity or migration.");
  const published = await getPublishedClient().fetch(portfolioQuery, {}, { cache: "no-store" });
  const projects = normalizePortfolio(published).projects;
  // This opt-in is the user's approved bridge until the four originals are migrated.
  // Fetch errors propagate; an unavailable CMS is never interpreted as an empty dataset.
  return source === "migration" ? combineMigrationProjects(localProjects, projects) : projects;
}

export async function getProjectBySlug(slug: string) {
  return (await getProjects()).find((project) => project.slug === slug);
}
