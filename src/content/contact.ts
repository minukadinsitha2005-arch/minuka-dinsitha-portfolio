import type { ContactChannel } from "@/types/contact";

/** Explicit Phase 11 approval. Keep these route-specific contacts out of global profile/SEO. */
export const contact = {
  heading: "LET'S CONNECT.",
  subheading: "Have an opportunity, project, or collaboration in mind?",
  introduction: "I'm open to connecting about technology, cybersecurity, AI development, and professional opportunities.",
  email: "minuka.dinsitha2005@gmail.com",
  direct: [
    { platform: "email", name: "Email", detail: "minuka.dinsitha2005@gmail.com", href: "mailto:minuka.dinsitha2005@gmail.com" },
    { platform: "whatsapp", name: "WhatsApp", detail: "071 310 8990", href: "https://wa.me/94713108990" },
  ] satisfies readonly ContactChannel[],
  social: [
    { platform: "linkedin", name: "LinkedIn", detail: "minukadinsitha", href: "https://www.linkedin.com/in/minukadinsitha" },
    { platform: "github", name: "GitHub", detail: "minukadinsitha2005-arch", href: "https://github.com/minukadinsitha2005-arch" },
    { platform: "instagram", name: "Instagram", detail: "minuk_a__din", href: "https://www.instagram.com/minuk_a__din/" },
    { platform: "facebook", name: "Facebook", detail: "Minuka Dinsitha", href: "https://www.facebook.com/minuka.dinsitha" },
  ] satisfies readonly ContactChannel[],
  mathematics: {
    heading: "Interested in Mathematics Classes?",
    subject: "English Medium Mathematics classes for students in Grades 6–11.",
    formats: "Online and Physical Classes. Individual and Group Sessions.",
    button: "Ask About Mathematics Classes",
    href: "https://wa.me/94713108990",
    message: "Hello Minuka,\n\nI'm interested in your English Medium Mathematics classes for Grades 6–11.\n\nCould you please share the available class options and further details?",
  },
} as const;
