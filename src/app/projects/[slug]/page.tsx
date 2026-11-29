import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/sections/project-details";
import { getProjectBySlug, getProjects } from "@/lib/content/projects";
import "../projects.css";

// Complete static navigation waits for the project lookup so unknown slugs return HTTP 404.
export const ensureStatic = "navigation";

export async function generateStaticParams() {
  const projects = await getProjects();
  // ensureStatic needs one complete parameter even when every CMS project is unpublished.
  // This reserved path is deliberately absent from content and renders a real 404.
  if (!projects.length) return [{ slug: "_empty" }];
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  return { title: project.seo?.title ?? project.title, description: project.seo?.description ?? project.description };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  return <ProjectDetails project={project} />;
}
