import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/content/projects";
import { getSiteUrl, publicRoutes } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = getSiteUrl();
  if (!origin) return [];
  // Reuse the gallery's published-only cache and slug deduplication, including its webhook tag.
  const projects = await getProjects();
  const paths = [...publicRoutes, ...projects.map(({ slug }) => `/projects/${slug}`)];
  return [...new Set(paths)].map((path) => ({ url: new URL(path, `${origin}/`).href }));
}
