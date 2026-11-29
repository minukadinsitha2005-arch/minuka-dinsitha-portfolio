import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ContentDateText } from "@/components/ui/content-date";
import { ContentExternalLink } from "@/components/ui/content-external-link";
import type { Achievement } from "@/types/content";
import "./collection-card.css";

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  return (
    <article id={`achievement-${achievement.slug}`} className="collection-card achievement-card" aria-labelledby={`achievement-title-${achievement.id}`}>
      {achievement.image && <Image src={achievement.image.src} alt={achievement.image.alt} width={achievement.image.width} height={achievement.image.height} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 90vw" unoptimized={achievement.image.src.startsWith("https://")} className="collection-card-image" />}
      <div className="collection-card-meta">
        <Badge tone="soft">{achievement.category}</Badge>
        {achievement.featured && <span>Featured</span>}
        <ContentDateText date={achievement.date} />
      </div>
      <h3 id={`achievement-title-${achievement.id}`}>{achievement.title}</h3>
      <p className="collection-card-description">{achievement.description}</p>
      <ContentExternalLink href={achievement.verificationUrl} context={achievement.title}>Verify achievement</ContentExternalLink>
    </article>
  );
}
