import type { TutorPageContent } from "@/types/tutor";

/** Phase 08 facts and teaching copy approved through the tutor-page brief. */
export const tutor = {
  hero: {
    heading: ["MATHEMATICS", "MADE SIMPLE."],
    subheading: "Learn Mathematics with Minuka Dinsitha.",
    description: "English Medium Mathematics classes for students in Grades 6–11.",
    highlights: [
      "2 Years Teaching Experience",
      "Grades 6–11",
      "Online & Physical Classes",
      "Individual & Group Classes",
    ],
  },
  introduction: "I’m Minuka Dinsitha, an English Medium Mathematics tutor with two years of teaching experience. My focus is on helping students understand the ideas behind each method, explain their reasoning, and approach problems with confidence. With clear explanations and guided practice, I support students in Grades 6–11 as they develop their mathematical understanding and problem-solving skills.",
  subjects: ["English Medium Mathematics"],
  levels: ["Grades 6–11 (O/L)"],
  languages: ["English"],
  lessonFormats: ["online", "in-person"],
  classOptions: [
    { id: "online", title: "Online Classes", description: "Learn through online lessons, with clear explanations and guided practice." },
    { id: "physical", title: "Physical Classes", description: "Work through Mathematics face to face, with opportunities to ask questions as you learn." },
    { id: "individual", title: "Individual Classes", description: "Focused support shaped around your understanding, pace, and learning needs." },
    { id: "group", title: "Group Classes", description: "Learn alongside others through explanations, discussion, and problem-solving practice." },
  ],
  approach: [
    { title: "Conceptual understanding", description: "Start with why a method works, so new ideas build on a clear foundation." },
    { title: "Clear explanations", description: "Break ideas into manageable steps and make room for questions along the way." },
    { title: "Problem-solving", description: "Learn to read a question, choose an approach, and explain each step of the solution." },
    { title: "Guided practice", description: "Work through examples together, then practise applying the method independently." },
    { title: "Individual learning needs", description: "Revisit difficult concepts and adapt explanations to the student’s understanding and pace." },
  ],
  contact: {
    heading: "LET’S MAKE IT CLICK.",
    description: "Looking for English Medium Mathematics classes for Grades 6–11? Get in touch to discuss online or physical lessons, individual or group classes, and your learning needs.",
  },
  // Approved tutor-only destination. Never import into general profile, layout, or SEO.
  whatsappContact: {
    internationalNumber: "94713108990",
    enquiryMessage: "Hello Minuka, I'm interested in your English Medium Mathematics classes for Grades 6–11. Could you please share more information?",
  },
} as const satisfies TutorPageContent;

