import { projects } from "@/content/projects";
import type { ApprovedPublicCv, IndustryExperience } from "@/types/it";

/** Phase 06 copy uses approved identity, supplied skills and the reviewed public résumé facts. */
export const itIndustry = {
  hero: {
    heading: ["MY WORLD OF", "TECHNOLOGY."],
    identity: "Cybersecurity Undergraduate",
    supportingAreas: ["Software Development", "Web Technologies", "Problem Solving", "AI and Automation"],
  },
  introduction: {
    heading: "Curiosity. Applied.",
    paragraphs: [
      "I'm Minuka Dinsitha, an Information Technology undergraduate at SLIIT, specializing in Cybersecurity. My studies sit alongside practical work in software development, web technologies, and data analysis.",
      "Through academic group projects and personal work, I explore how to turn problems into working applications — from inventory management and appointment booking to machine-learning workflows. I also have knowledge of version control and AI-assisted productivity and task automation.",
    ],
  },
  journey: {
    heading: "A journey in progress.",
    studyTitle: "Information Technology Undergraduate",
    institution: "SLIIT",
    specialization: "Current specialization: Cybersecurity",
    expectedGraduation: "2029",
    emptyHeading: "Industry experience",
    emptyDescription: "Professional experience will be shared here as my journey develops.",
  },
  certifications: {
    heading: "Certifications & Technical Qualifications.",
    technicalEmpty: "Technical certifications and credentials will be featured here as I progress.",
  },
  careerInterests: [
    { title: "Cybersecurity", description: "Exploring how systems and information can be protected through my current academic specialization." },
    { title: "AI Developer", description: "Exploring artificial intelligence, machine learning, and intelligent automation to build practical, innovative digital solutions." },
    { title: "Technology Innovation", description: "Exploring modern technologies, AI and automation, and their potential to support useful solutions." },
  ],
  contact: {
    heading: "LET'S BUILD WHAT'S NEXT.",
    description: "For internship conversations, development projects, and technology opportunities — let's connect.",
  },
} as const;

export const itSkillGroups = [
  { title: "Programming", items: ["Python", "Java", "JavaScript"] },
  { title: "Frontend", items: ["React", "Angular", "HTML", "CSS"] },
  { title: "Backend", items: ["Node.js", "Spring Boot"] },
  { title: "Databases", items: ["MySQL"] },
  { title: "Development Tools", items: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "Postman"] },
  { title: "AI / Data", items: ["pandas", "NumPy", "scikit-learn"] },
  { title: "Operating Systems", items: ["Windows", "Linux"] },
] as const;

/** Project previews share the canonical Phase 07 records and detail routes. */
export const itProjectPreviews = projects.map(({ id, slug, title, type, year, status, description, technologies }) => ({
  id, title, kind: type, year: String(year), ongoing: status === "in-progress", summary: description,
  technologies: technologies.slice(0, 3), href: `/projects/${slug}`,
}));

/** Add only approved employment/internship records; academic projects are not employment. */
export const industryExperience: readonly IndustryExperience[] = [];

/** The private résumé has not been approved as a public download. */
export const careerDownloads: { readonly cv: ApprovedPublicCv | null } = { cv: null };
