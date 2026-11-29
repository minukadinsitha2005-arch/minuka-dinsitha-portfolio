import Link from "next/link";
import { ContentContainer } from "@/components/ui/content-container";

export default function ProjectNotFound() {
  return <section className="py-section"><ContentContainer><h1 className="text-heading-xl">Project not found.</h1><p className="mt-6 text-muted-strong">This project is not part of the published collection.</p><Link href="/projects" className="mt-8 inline-flex min-h-12 items-center underline underline-offset-4">Back to projects</Link></ContentContainer></section>;
}
