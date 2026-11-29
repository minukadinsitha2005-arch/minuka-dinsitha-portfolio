import { createReadStream } from "node:fs";
import { resolve, sep } from "node:path";
import { migrationPlan } from "./migration-plan";
import { migrationClient } from "./environment";

async function main() {
  const plan = migrationPlan();
  const write = process.argv.includes("--write");
  console.log(`${write ? "Import" : "Dry run"}: ${plan.filter((d) => d._type === "project").length} existing projects and ${plan.filter((d) => d._type === "technicalSkill").length} skill presentation records. All documents are DRAFTS.`);
  if (!write) {
    console.log("No connection or writes. Run npm run cms:seed -- --write after configuring your real Sanity environment.");
    return;
  }
  const client = migrationClient(true);
  const existing = await client.fetch<{ _id: string; _type: string; slug?: string }[]>(`*[_type in ["project", "technicalSkill"]]{_id, _type, "slug": slug.current}`);
  const pending = plan.filter((doc) => {
    const publishedId = doc._id.replace(/^drafts\./, "");
    if (existing.some((item) => item._id === doc._id || item._id === publishedId)) return false;
    if ("slug" in doc && existing.some((item) => item._type === "project" && item.slug === doc.slug.current)) {
      throw new Error(`An existing project already uses ${doc.slug.current}. Reconcile that record in Studio; import stopped without creating duplicates.`);
    }
    return true;
  });
  // Assets are content-addressed by Sanity, and this map avoids repeated uploads in one run.
  const uploaded = new Map<string, string>();
  async function convert(value: unknown): Promise<unknown> {
    if (Array.isArray(value)) return Promise.all(value.map(convert));
    if (!value || typeof value !== "object") return value;
    const row = value as Record<string, unknown>;
    if (typeof row.src === "string") {
      const allowed = resolve("public/images/projects");
      const path = resolve("public", row.src.replace(/^\//, ""));
      if (!path.startsWith(`${allowed}${sep}`)) throw new Error("Only the existing approved project images may be imported.");
      let assetId = uploaded.get(path);
      if (!assetId) {
        const asset = await client.assets.upload("image", createReadStream(path), { filename: path.split(sep).at(-1) });
        assetId = asset._id;
        uploaded.set(path, assetId);
      }
      return { _type: "portfolioImage", asset: { _type: "reference", _ref: assetId }, alt: row.alt, ...(row.caption ? { caption: row.caption } : {}) };
    }
    return Object.fromEntries(await Promise.all(Object.entries(row).map(async ([key, item]) => [key, await convert(item)])));
  }
  for (const document of pending) {
    const converted = await convert(document) as { _id: string; _type: string; screenshots?: Record<string, unknown>[] };
    // Sanity image arrays need stable keys; string arrays have no keys.
    if ("screenshots" in converted && converted.screenshots) converted.screenshots = converted.screenshots.map((item, index) => ({ ...item, _key: `image-${index}` }));
    await client.createIfNotExists(converted);
  }
  console.log(`Created ${pending.length} drafts; skipped ${plan.length - pending.length} existing documents without overwriting them. Nothing was published. Review each imported document in /studio.`);
}

main().catch((error: unknown) => {
  // Avoid logging request objects/headers that might contain credentials.
  console.error(error instanceof Error && !((error as { response?: unknown }).response) ? error.message : "Sanity import failed. Check project/dataset, token permissions and network access.");
  process.exitCode = 1;
});
