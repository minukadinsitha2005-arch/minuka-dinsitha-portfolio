import { Lightbulb, Medal } from "lucide-react";
import { AnimatedReveal } from "@/components/motion/animated-reveal";
import { AchievementCard } from "@/components/ui/achievement-card";
import { VentureCard } from "@/components/ui/venture-card";
import type { Achievement, EntrepreneurshipInitiative } from "@/types/content";
import "./content-collections.css";

export function AchievementGallery({ achievements }: { achievements: readonly Achievement[] }) {
  if (!achievements.length) return <CollectionEmptyState kind="achievements" heading="No achievements published yet." description="Verified achievements will appear here when they’re ready to share." />;

  return (
    <ul className="content-collection-grid">
      {achievements.map((achievement, index) => <li key={achievement.id}><AnimatedReveal distance={12} delay={(index % 3) * 0.06}><AchievementCard achievement={achievement} /></AnimatedReveal></li>)}
    </ul>
  );
}

export function VentureGallery({ ventures }: { ventures: readonly EntrepreneurshipInitiative[] }) {
  if (!ventures.length) return <CollectionEmptyState kind="ventures" heading="No ventures published yet." description="Initiatives will be shared here as they’re ready to present." />;

  return (
    <ul className="content-collection-grid">
      {ventures.map((venture, index) => <li key={venture.id}><AnimatedReveal distance={12} delay={(index % 3) * 0.06}><VentureCard venture={venture} /></AnimatedReveal></li>)}
    </ul>
  );
}

function CollectionEmptyState({ kind, heading, description }: { kind: "achievements" | "ventures"; heading: string; description: string }) {
  const Icon = kind === "achievements" ? Medal : Lightbulb;
  return (
    <AnimatedReveal distance={10}>
      <div className="content-collection-empty">
        <Icon aria-hidden="true" size={30} strokeWidth={1.5} />
        <div><h3>{heading}</h3><p>{description}</p></div>
      </div>
    </AnimatedReveal>
  );
}
