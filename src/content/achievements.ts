import type { Achievement, AchievementCategory } from "@/types/content";

/** Categories describe the gallery taxonomy, not achievements held by Minuka. */
export const achievementCategories = [
  "Academic", "Cybersecurity", "Artificial Intelligence", "Competitions",
  "Teaching", "Leadership", "Personal",
] as const satisfies readonly AchievementCategory[];

/** Canonical collection. Add only verified entries explicitly selected for publication. */
export const achievements: readonly Achievement[] = [];

/** Tutor milestones are a view of the shared collection, never a second data source. */
export function getTeachingAchievements(collection: readonly Achievement[] = achievements) {
  return collection.filter((achievement) => achievement.category === "Teaching");
}
