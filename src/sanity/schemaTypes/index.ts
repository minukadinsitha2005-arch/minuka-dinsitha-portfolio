import { defineArrayMember, defineField, defineType } from "sanity";

const requiredText = (name: string, title: string) => defineField({ name, title, type: "string", validation: (rule) => rule.required().custom((value) => !value || value.trim() ? true : "Enter text, not whitespace.") });
const text = (name: string, title: string) => defineField({ name, title, type: "text", rows: 4 });
const strings = (name: string, title: string) => defineField({ name, title, type: "array", of: [defineArrayMember({ type: "string", validation: (rule) => rule.required() })] });
const url = (name: string, title: string) => defineField({ name, title, type: "url", validation: (rule) => rule.uri({ scheme: ["https"], allowRelative: false }) });
const year = (name: string, title: string) => defineField({ name, title, type: "number", validation: (rule) => rule.integer().min(1900).max(2200) });
const order = defineField({ name: "displayOrder", title: "Display order", type: "number", initialValue: 0, validation: (rule) => rule.integer().min(0) });
const visible = defineField({ name: "visible", title: "Visible on the website", type: "boolean", initialValue: true, validation: (rule) => rule.required() });
const featured = defineField({ name: "featured", title: "Featured", type: "boolean", initialValue: false });
const slug = defineField({
  name: "slug", title: "Slug", type: "slug", description: "Keep existing project slugs unchanged to preserve public links.",
  options: { source: (document) => String(document.title ?? document.name ?? ""), maxLength: 96 },
  validation: (rule) => rule.required().custom((value) => !value?.current || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.current) ? true : "Use lowercase words separated by hyphens."),
});
const image = (name: string, title: string) => defineField({ name, title, type: "portfolioImage" });
const images = (name: string, title: string) => defineField({ name, title, type: "array", of: [defineArrayMember({ type: "portfolioImage" })] });
const date = defineField({ name: "date", title: "Date (known precision only)", type: "contentDate" });
const legacyId = defineField({ name: "legacyId", title: "Migration identity", type: "string", readOnly: true, hidden: true });
const documentOrderings = [{ title: "Display order", name: "displayOrder", by: [{ field: "displayOrder", direction: "asc" as const }] }];

export const achievementCategoryOptions = ["Academic", "Cybersecurity", "Artificial Intelligence", "Competitions", "Teaching", "Leadership", "Personal"];
export const certificationCategoryOptions = ["Cybersecurity", "Networking", "Artificial Intelligence", "Cloud", "Software Development", "Other IT Qualifications"];

const portfolioImage = defineType({
  name: "portfolioImage", title: "Public image", type: "image", options: { hotspot: true },
  description: "Upload approved public media only. Remove private certificate IDs, phone numbers and reference details first.",
  fields: [requiredText("alt", "Alternative text"), defineField({ name: "caption", title: "Caption", type: "string" })],
  validation: (rule) => rule.custom((value) => !value || value.asset ? true : "Upload an image or remove the empty image field."),
});
const contentDate = defineType({
  name: "contentDate", title: "Date", type: "object",
  fields: [year("year", "Year"), defineField({ name: "month", title: "Month", type: "number", validation: (rule) => rule.integer().min(1).max(12) }), defineField({ name: "day", title: "Day", type: "number", validation: (rule) => rule.integer().min(1).max(31) })],
  validation: (rule) => rule.custom((value) => {
    if (!value) return true;
    const { year: y, month: m, day: d } = value as { year?: number; month?: number; day?: number };
    if (!y || (d && !m)) return "A year is required, and a day needs a month.";
    if (m && d && new Date(Date.UTC(y, m - 1, d)).getUTCDate() !== d) return "Enter a valid calendar date.";
    return true;
  }),
});

const project = defineType({
  name: "project", title: "Projects", type: "document", orderings: documentOrderings,
  fields: [
    requiredText("title", "Title"), slug,
    defineField({ ...text("description", "Description"), validation: (rule) => rule.required() }),
    requiredText("category", "Category"),
    defineField({ name: "type", title: "Project type", type: "string", options: { list: ["Academic Group Project", "Personal Project"] }, validation: (rule) => rule.required() }),
    defineField({ ...year("year", "Year"), validation: (rule) => rule.required().integer().min(1900).max(2200) }),
    defineField({ name: "status", title: "Status (if confirmed)", type: "string", options: { list: ["in-progress", "completed", "archived"] } }),
    strings("technologies", "Technologies"), image("thumbnail", "Card image"), images("screenshots", "Project images"),
    url("githubUrl", "GitHub URL"), url("liveDemoUrl", "Live demo URL"),
    text("problem", "Problem"), text("solution", "Solution"), text("contribution", "My contribution"),
    strings("architecture", "Architecture"), strings("challenges", "Challenges"), strings("results", "Results"),
    defineField({ name: "resultsContext", title: "Results context", type: "string", description: "Preserve the distinction between the supplied hotel summary and saved repository evaluation." }),
    strings("repositoryResults", "Separate repository evaluation results"),
    defineField({ name: "aboutSummary", title: "About page presentation", type: "object", description: "Optional existing About copy. This is a view of this same project, not another project record.", fields: [defineField({ name: "title", title: "About title", type: "string" }), text("description", "About summary"), strings("details", "About details"), strings("technologies", "About technologies")] }),
    featured, order, legacyId,
  ],
  preview: { select: { title: "title", subtitle: "category", media: "thumbnail" } },
});
const achievement = defineType({
  name: "achievement", title: "Achievements", type: "document", orderings: documentOrderings,
  fields: [requiredText("title", "Title"), slug, defineField({ ...text("description", "Description"), validation: (rule) => rule.required() }), defineField({ name: "category", title: "Category", type: "string", options: { list: achievementCategoryOptions }, validation: (rule) => rule.required() }), date, image("image", "Image"), url("verificationUrl", "Verification link"), featured, order],
  preview: { select: { title: "title", subtitle: "category", media: "image" } },
});
const certification = defineType({
  name: "technicalCertification", title: "IT Certifications", type: "document", orderings: documentOrderings,
  description: "Completed technical credentials only. Cisco is an organization; choose the actual technical category. KET/PET/FCE stay on About.",
  fields: [requiredText("title", "Certificate name"), requiredText("issuer", "Organization"), defineField({ name: "category", title: "Category", type: "string", options: { list: certificationCategoryOptions }, validation: (rule) => rule.required() }), defineField({ name: "completionDate", title: "Completion date", type: "date", validation: (rule) => rule.required().max(new Date().toISOString().slice(0, 10)) }), defineField({ name: "credentialId", title: "Public credential ID (optional)", type: "string" }), url("verificationUrl", "Verification URL"), image("image", "Certificate image"), text("description", "Description"), order],
  preview: { select: { title: "title", subtitle: "issuer", media: "image" } },
});
const testimonial = defineType({
  name: "testimonial", title: "Testimonials", type: "document", orderings: documentOrderings,
  description: "Use approved public attribution only. Keep private identities and consent evidence outside Sanity/public data.",
  fields: [requiredText("name", "Approved public name"), defineField({ name: "role", title: "Public role", type: "string" }), defineField({ ...text("testimonial", "Exact approved quote"), validation: (rule) => rule.required() }), date,
    defineField({ name: "context", title: "Context", type: "string", options: { list: [{ title: "Tutor", value: "tutor" }, { title: "IT", value: "it" }, { title: "Entrepreneurship", value: "entrepreneurship" }] }, validation: (rule) => rule.required() }),
    defineField({ name: "publicationConsent", title: "Publication and attribution permission confirmed", type: "string", options: { list: [{ title: "Explicit permission granted", value: "granted" }] }, validation: (rule) => rule.required() }),
    defineField({ name: "published", title: "Approved for public display", type: "boolean", initialValue: false, description: "Also click Publish. This switch alone never publishes a draft." }),
    image("image", "Approved photograph (optional)"),
    defineField({ name: "imagePublicationConsent", title: "Separate photograph permission", type: "string", options: { list: [{ title: "Explicit image permission granted", value: "granted" }] }, validation: (rule) => rule.custom((value, context) => context.document?.image && value !== "granted" ? "Confirm separate image permission or remove the photograph." : true) }), order,
  ],
  preview: { select: { title: "name", subtitle: "context" } },
});
const venture = defineType({
  name: "venture", title: "Entrepreneurship Ventures", type: "document", orderings: documentOrderings,
  description: "Add verified initiatives only. A portfolio project does not automatically establish a venture or founder role.",
  fields: [requiredText("name", "Venture name"), slug, defineField({ ...text("description", "Description"), validation: (rule) => rule.required() }), defineField({ name: "myRole", title: "My verified role", type: "string" }), defineField({ name: "category", title: "Category", type: "string" }), year("startYear", "Year"), defineField({ name: "status", title: "Stage", type: "string", options: { list: ["idea", "exploring", "in-progress", "launched"] } }), url("websiteUrl", "Website"), images("images", "Images"), strings("technologies", "Technologies"), featured, order],
  preview: { select: { title: "name", subtitle: "status" } },
});
const experience = defineType({
  name: "professionalExperience", title: "Professional Experience", type: "document", orderings: documentOrderings,
  fields: [requiredText("role", "Role"), requiredText("organization", "Organization"), defineField({ name: "startDate", title: "Start date", type: "date", validation: (rule) => rule.required() }), defineField({ name: "endDate", title: "End date (omit if current)", type: "date", validation: (rule) => rule.min(rule.valueOfField("startDate")) }), defineField({ name: "current", title: "Current position", type: "boolean", initialValue: false }), defineField({ ...strings("responsibilities", "Responsibilities"), validation: (rule) => rule.required().min(1) }), visible, order],
  validation: (rule) => rule.custom((value) => value?.current && value.endDate ? "A current position cannot have an end date." : true),
  preview: { select: { title: "role", subtitle: "organization" } },
});
const technicalSkill = defineType({
  name: "technicalSkill", title: "Technical Skills", type: "document", orderings: documentOrderings,
  fields: [requiredText("name", "Skill name"), requiredText("category", "Category / group heading"), defineField({ name: "surface", title: "Page", type: "string", options: { list: [{ title: "IT Industry", value: "it" }, { title: "About", value: "about" }] }, initialValue: "it", description: "The existing pages use different approved groupings. One skill may appear on both pages in separate presentation records.", validation: (rule) => rule.required() }), defineField({ name: "categoryOrder", title: "Category order", type: "number", initialValue: 0, validation: (rule) => rule.integer().min(0) }), order, visible, legacyId],
  preview: { select: { title: "name", subtitle: "category" } },
});

export const schemaTypes = [portfolioImage, contentDate, project, achievement, certification, testimonial, venture, experience, technicalSkill];
