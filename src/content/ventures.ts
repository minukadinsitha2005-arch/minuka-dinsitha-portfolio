import type { EntrepreneurshipContent, EntrepreneurshipInitiative } from "@/types/content";

/** No project is automatically promoted into a venture or a founder claim. */
export const ventures: readonly EntrepreneurshipInitiative[] = [];

export const entrepreneurship: EntrepreneurshipContent = {
  heading: "IDEAS INTO IMPACT.",
  introduction: "Exploring entrepreneurship, technology, and opportunities to build meaningful solutions.",
  initiatives: ventures,
};
