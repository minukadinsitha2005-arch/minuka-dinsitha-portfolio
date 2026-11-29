import type { TutorContent } from "@/types/content";

export type TutorClassOptionId = "online" | "physical" | "individual" | "group";

export interface TutorPageContent extends TutorContent {
  readonly hero: {
    readonly heading: readonly [string, string];
    readonly subheading: string;
    readonly description: string;
    readonly highlights: readonly string[];
  };
  readonly classOptions: readonly {
    readonly id: TutorClassOptionId;
    readonly title: string;
    readonly description: string;
  }[];
  readonly approach: readonly {
    readonly title: string;
    readonly description: string;
  }[];
  readonly contact: {
    readonly heading: string;
    readonly description: string;
  };
}
