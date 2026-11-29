import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { evaluate, parse } from "groq-js";
import { portfolioQuery } from "../../src/sanity/queries";
import { normalizePortfolio } from "../../src/sanity/normalize";

// Next handles CSS in production; the Node SSR test only checks rendered semantics.
const requireModule = createRequire(resolve("package.json"));
requireModule.extensions[".css"] = () => undefined;

test("published CMS fixtures render through the existing galleries and Tutor section", async () => {
  const dataset = [
    { _id: "fixture-project", _type: "project", title: "Published project fixture", slug: { current: "published-fixture" }, description: "Synthetic rendering check", category: "Testing", type: "Personal Project", year: 2026 },
    { _id: "fixture-achievement", _type: "achievement", title: "Published achievement fixture", slug: { current: "achievement-fixture" }, description: "Synthetic rendering check", category: "Teaching" },
    { _id: "fixture-venture", _type: "venture", name: "Published venture fixture", slug: { current: "venture-fixture" }, description: "Synthetic rendering check" },
    { _id: "fixture-certificate", _type: "technicalCertification", title: "Published certificate fixture", issuer: "Synthetic issuer", category: "Networking", completionDate: "2025-01-01" },
    { _id: "fixture-review", _type: "testimonial", name: "Approved anonymous fixture", testimonial: "Published quote fixture", context: "tutor", published: true, publicationConsent: "granted" },
    { _id: "drafts.hidden-project", _type: "project", title: "Private draft must stay absent" },
    { _id: "disabled-review", _type: "testimonial", name: "Private reviewer", testimonial: "Unapproved quote must stay absent", context: "tutor", published: false },
  ];
  const content = normalizePortfolio(await (await evaluate(parse(portfolioQuery), { dataset })).get());
  const { ProjectGrid } = await import("../../src/components/sections/project-grid");
  const { AchievementGallery, VentureGallery } = await import("../../src/components/sections/content-collections");
  const { TechnicalCertifications } = await import("../../src/components/sections/technical-certifications");
  const { TutorTestimonials } = await import("../../src/components/sections/tutor-evidence");
  const markup = renderToStaticMarkup(createElement("div", {},
    createElement(ProjectGrid, { projects: content.projects }),
    createElement(AchievementGallery, { achievements: content.achievements }),
    createElement(VentureGallery, { ventures: content.ventures }),
    createElement(TechnicalCertifications, { certifications: content.certifications, heading: "Credentials", emptyMessage: "Empty" }),
    createElement(TutorTestimonials, { testimonials: content.testimonials }),
  ));
  for (const label of ["Published project fixture", "Published achievement fixture", "Published venture fixture", "Published certificate fixture", "Published quote fixture"]) assert.ok(markup.includes(label), label);
  assert.ok(markup.includes('/projects/published-fixture'));
  assert.ok(!markup.includes("Private draft must stay absent"));
  assert.ok(!markup.includes("Unapproved quote must stay absent"));
  assert.ok(!markup.includes("Private reviewer"));
});

test("empty CMS evidence removes Tutor sections and leaves minimal galleries", async () => {
  const { TutorAchievements, TutorTestimonials } = await import("../../src/components/sections/tutor-evidence");
  const { AchievementGallery, VentureGallery } = await import("../../src/components/sections/content-collections");
  assert.equal(renderToStaticMarkup(createElement(TutorAchievements, { achievements: [] })), "");
  assert.equal(renderToStaticMarkup(createElement(TutorTestimonials, { testimonials: [] })), "");
  assert.ok(renderToStaticMarkup(createElement(AchievementGallery, { achievements: [] })).includes("No achievements published yet."));
  assert.ok(renderToStaticMarkup(createElement(VentureGallery, { ventures: [] })).includes("No ventures published yet."));
});
