/** Only non-secret configuration may be imported by Studio's client bundle. */
export const sanityProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
export const sanityDataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim();
export const sanityApiVersion = "2026-11-01";

// Compatibility names used by the Sanity CLI-generated client/image helpers.
// They resolve to the same public configuration as Studio and published server reads.
export const apiVersion = sanityApiVersion;
export const projectId = sanityProjectId ?? "";
export const dataset = sanityDataset ?? "";

export function hasSanityConfig() {
  return Boolean(sanityProjectId && sanityDataset);
}
