import { defineQuery } from "next-sanity";

const publicDocument = `!(_id in path("drafts.**")) && !(_id in path("versions.**"))`;
const imageProjection = `{alt, caption, "src": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height}`;

/** Explicit public-field allowlist. Never return raw Studio documents. */
export const portfolioQuery = defineQuery(`{
  "projects": *[_type == "project" && ${publicDocument}] | order(displayOrder asc, _id asc) {
    _id, legacyId, title, "slug": slug.current, description, category, type, year, status, technologies,
    "thumbnail": thumbnail${imageProjection}, "screenshots": screenshots[]${imageProjection},
    githubUrl, liveDemoUrl, problem, solution, contribution, architecture, challenges, results,
    resultsContext, repositoryResults, featured, aboutSummary{title, description, details, technologies}
  },
  "achievements": *[_type == "achievement" && ${publicDocument}] | order(displayOrder asc, _id asc) {
    _id, title, "slug": slug.current, description, category, date{year, month, day},
    "image": image${imageProjection}, verificationUrl, featured
  },
  "certifications": *[_type == "technicalCertification" && ${publicDocument}] | order(displayOrder asc, completionDate desc, _id asc) {
    _id, title, issuer, category, completionDate, credentialId, verificationUrl,
    "image": image${imageProjection}, description
  },
  "testimonials": *[_type == "testimonial" && ${publicDocument} && published == true && publicationConsent == "granted"] | order(displayOrder asc, _id asc) {
    _id, name, role, testimonial, date{year, month, day}, displayOrder, published, context, publicationConsent,
    imagePublicationConsent, "image": select(imagePublicationConsent == "granted" => image${imageProjection})
  },
  "ventures": *[_type == "venture" && ${publicDocument}] | order(displayOrder asc, _id asc) {
    _id, name, "slug": slug.current, description, myRole, category, startYear, status, websiteUrl,
    "images": images[]${imageProjection}, technologies, featured
  },
  "experience": *[_type == "professionalExperience" && ${publicDocument} && visible == true] | order(displayOrder asc, startDate desc, _id asc) {
    _id, role, organization, startDate, endDate, current, responsibilities, visible
  },
  "skills": *[_type == "technicalSkill" && ${publicDocument} && visible == true] | order(categoryOrder asc, displayOrder asc, _id asc) {
    _id, name, category, surface, visible
  }
}`);
