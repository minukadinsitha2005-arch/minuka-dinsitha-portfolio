import { loadEnvConfig } from "@next/env";
import { createClient } from "@sanity/client";
import { sanityApiVersion } from "../../src/sanity/env";

export function migrationClient(write = false) {
  loadEnvConfig(process.cwd());
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim();
  if (!projectId || !dataset) throw new Error("Configure NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET in .env.local first.");
  const token = write ? process.env.SANITY_API_WRITE_TOKEN : process.env.SANITY_API_READ_TOKEN;
  if (write && !token) throw new Error("Set a temporary server-only SANITY_API_WRITE_TOKEN (Editor) to import drafts.");
  return createClient({ projectId, dataset, apiVersion: sanityApiVersion, useCdn: false, perspective: write ? "raw" : "published", token, timeout: 20000 });
}
