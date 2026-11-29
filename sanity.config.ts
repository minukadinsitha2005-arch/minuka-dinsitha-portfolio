"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityDataset, sanityProjectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";

// The route shows setup guidance until real environment values are supplied.
// Empty values are never sent to Sanity or replaced with invented project IDs.
export default defineConfig({
  name: "portfolio",
  title: "Minuka Dinsitha — Portfolio",
  basePath: "/studio",
  projectId: sanityProjectId ?? "",
  dataset: sanityDataset ?? "",
  plugins: [structureTool()],
  schema: { types: schemaTypes },
});
