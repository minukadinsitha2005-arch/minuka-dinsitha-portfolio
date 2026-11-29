import "server-only";
import { createClient } from "next-sanity";
import { sanityApiVersion, sanityDataset, sanityProjectId } from "./env";

export function getPublishedClient() {
  if (!sanityProjectId || !sanityDataset) throw new Error("Sanity content is enabled but project ID/dataset are missing. Follow docs/SANITY_CMS.md.");
  return createClient({
    projectId: sanityProjectId, dataset: sanityDataset, apiVersion: sanityApiVersion,
    perspective: "published", useCdn: false, stega: false,
    token: process.env.SANITY_API_READ_TOKEN || undefined,
    timeout: 15000,
  });
}
