import assert from "node:assert/strict";
import { createReadStream } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { loadEnvConfig } from "@next/env";
import { createClient } from "@sanity/client";
import { portfolioQuery } from "../../src/sanity/queries";
import { sanityApiVersion } from "../../src/sanity/env";
import { projectDocuments, restorationPlan, verifyRestoredProjects, type ExistingProject } from "./project-restoration-plan";

const output = "node_modules/.cache/project-restoration";
class PreparationError extends Error {}

async function main() {
  loadEnvConfig(process.cwd());
  const mode = process.argv[2] ?? "plan";
  if (!["plan", "import", "verify"].includes(mode)) throw new PreparationError("Choose plan, import or verify.");
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim();
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET?.trim();
  if (!projectId || !dataset) throw new PreparationError("Configure the existing Sanity project ID and dataset first.");
  const writeToken = process.env.SANITY_API_WRITE_TOKEN;
  const readToken = process.env.SANITY_API_READ_TOKEN;
  const token = mode === "import" ? writeToken : readToken || writeToken;
  if (mode === "import") {
    const argument = (name: string) => process.argv[process.argv.indexOf(name) + 1];
    if (!process.argv.includes("--write") || !process.argv.includes("--confirm-project") || !process.argv.includes("--confirm-dataset")
      || argument("--confirm-project") !== projectId || argument("--confirm-dataset") !== dataset) {
      throw new PreparationError("Import requires explicit approval, --write, --confirm-project <actual ID> and --confirm-dataset <actual dataset>.");
    }
    if (!writeToken) throw new PreparationError("A temporary Editor SANITY_API_WRITE_TOKEN is required locally. Never print it or add it to Vercel.");
  }
  const client = createClient({ projectId, dataset, apiVersion: sanityApiVersion, useCdn: false, perspective: "published", token, timeout: 20000 });
  if (mode === "verify") {
    const result = await client.fetch(portfolioQuery);
    const published = verifyRestoredProjects(result);
    console.log(`Verified all four original published projects, complete facts, media metadata and unique slugs (${published.length} published projects total).`);
    console.log("Projects-only cutover may now be reviewed: SANITY_PROJECTS_SOURCE=sanity. Keep SANITY_CONTENT_SOURCE=local; this verification does not migrate skills or other pages.");
    return;
  }
  const inventoryClient = client.withConfig({ perspective: token ? "raw" : "published" });
  const documents = projectDocuments();
  const reservedIds = documents.flatMap((doc) => [doc._id, doc._id.replace(/^drafts\./, "")]);
  const inventory = () => inventoryClient.fetch<ExistingProject[]>(
    '*[_type == "project" || _id in $reservedIds] | order(_id asc) {_id, _type, _rev, title, legacyId, "slug": slug.current}',
    { reservedIds },
  );
  const existing = await inventory();
  const plan = restorationPlan(existing);
  const report = {
    observedAt: new Date().toISOString(), projectId, dataset,
    visibility: token ? "authenticated raw (requires full project read permissions)" : "published-only; drafts/releases cannot be ruled out",
    sources: { projects: process.env.SANITY_PROJECTS_SOURCE ?? "unset", general: process.env.SANITY_CONTENT_SOURCE ?? "local (default)" },
    existing, plan, creates: plan.filter((row) => row.action === "create-draft").length,
    updates: 0, deletes: 0, publications: 0,
    conflicts: plan.filter((row) => row.action === "conflict").length,
    unrelated: existing.filter((row) => !plan.some((entry) => entry.existing.includes(row))),
  };
  await mkdir(output, { recursive: true });
  await writeFile(`${output}/source-projects.json`, JSON.stringify(documents, null, 2));
  await writeFile(`${output}/inventory.json`, JSON.stringify(existing, null, 2));
  await writeFile(`${output}/plan.json`, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
  if (mode === "plan") {
    console.log(`Read-only plan saved under ${output}. No document writes, asset uploads or publications.`);
    return;
  }
  if (report.conflicts) throw new PreparationError("Conflicting slugs/identities found. Reconcile in Studio and review a new plan before import; nothing written.");
  const pending = plan.filter((row) => row.action === "create-draft");
  if (!pending.length) { console.log("All originals already have records; nothing written. Review/publish existing drafts rather than replacing them."); return; }

  // Validate every file before the first upload; only approved repository PNGs are eligible.
  const allowed = resolve("public/images/projects");
  const assetFiles = new Map<string, string>();
  for (const { document } of pending) {
    for (const image of [document.thumbnail, ...(document.screenshots ?? [])]) {
      if (!image) continue;
      const path = resolve("public", image.src.replace(/^\//, ""));
      if (!path.startsWith(`${allowed}${sep}`) || !path.endsWith(".png")) throw new PreparationError("Only approved project PNGs can be uploaded.");
      const data = await readFile(path);
      if (data.length < 24 || data.toString("hex", 0, 8) !== "89504e470d0a1a0a"
        || data.readUInt32BE(16) !== image.width || data.readUInt32BE(20) !== image.height) {
        throw new PreparationError("Project image is missing, invalid or has unexpected dimensions; nothing uploaded.");
      }
      assetFiles.set(image.src, path);
    }
  }
  const uploaded = new Map<string, string>();
  for (const [src, path] of assetFiles) {
    const asset = await client.assets.upload("image", createReadStream(path), { filename: path.split(sep).at(-1) });
    uploaded.set(src, asset._id);
  }
  function convert(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(convert);
    if (!value || typeof value !== "object") return value;
    const row = value as Record<string, unknown>;
    if (typeof row.src === "string") {
      const assetId = uploaded.get(row.src);
      if (!assetId) throw new PreparationError("Unmapped image; import stopped.");
      return { _type: "portfolioImage", asset: { _type: "reference", _ref: assetId }, alt: row.alt, ...(row.caption ? { caption: row.caption } : {}) };
    }
    return Object.fromEntries(Object.entries(row).map(([key, item]) => [key, convert(item)]));
  }
  // Recheck immediately before the atomic create; never patch/replace an existing record.
  const latest = restorationPlan(await inventory());
  for (const row of pending) {
    if (latest.find((item) => item.slug === row.slug)?.action !== "create-draft") {
      throw new PreparationError("Content changed since preflight. No project documents created; review a fresh plan. Uploaded assets may remain unused.");
    }
  }
  let transaction = client.transaction();
  for (const { document } of pending) {
    const converted = convert(document) as { _id: string; _type: string; screenshots?: Record<string, unknown>[] };
    if (converted.screenshots) converted.screenshots = converted.screenshots.map((image, index) => ({ ...image, _key: `image-${index}` }));
    transaction = transaction.create(converted);
  }
  await transaction.commit();
  console.log(`Created ${pending.length} project drafts only. No skills, updates, deletions or publications. Review each draft in Studio before publishing; keep migration mode until verification passes.`);
}

main().catch((error: unknown) => {
  // Never dump Sanity request/response objects, headers or token values.
  console.error(error instanceof PreparationError || error instanceof assert.AssertionError
    ? error.message : "Project restoration failed. Check local configuration, dataset access, files and network. No credentials have been logged. Inspect Studio before retrying an import.");
  process.exitCode = 1;
});
