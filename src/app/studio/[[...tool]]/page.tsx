import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { hasSanityConfig } from "@/sanity/env";

export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!hasSanityConfig()) {
    return <section className="mx-auto max-w-2xl px-6 py-24"><h1 className="text-heading-md">Sanity Studio setup</h1><p className="mt-4">Configure NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET in .env.local, then restart Next.js. Follow docs/SANITY_CMS.md.</p></section>;
  }
  return <NextStudio config={config} />;
}
