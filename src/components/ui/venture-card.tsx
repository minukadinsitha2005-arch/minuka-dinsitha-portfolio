import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { ContentExternalLink } from "@/components/ui/content-external-link";
import type { EntrepreneurshipInitiative } from "@/types/content";
import "./collection-card.css";

const statusLabels = { idea: "Idea", exploring: "Exploring", "in-progress": "In progress", launched: "Launched" };

export function VentureCard({ venture }: { venture: EntrepreneurshipInitiative }) {
  return (
    <article id={`venture-${venture.slug}`} className="collection-card venture-card" aria-labelledby={`venture-title-${venture.id}`}>
      {Boolean(venture.images?.length) && (
        <div className="venture-images">
          {venture.images?.map((image) => (
            <Image key={image.src} src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1024px) 28vw, (min-width: 640px) 44vw, 90vw" unoptimized={image.src.startsWith("https://")} className="collection-card-image" />
          ))}
        </div>
      )}
      {(venture.category || venture.featured || venture.status) && (
        <div className="collection-card-meta">
          {venture.category && <Badge tone="soft">{venture.category}</Badge>}
          {venture.featured && <span>Featured</span>}
          {venture.status && <span>{statusLabels[venture.status]}</span>}
        </div>
      )}
      <h3 id={`venture-title-${venture.id}`}>{venture.name}</h3>
      <p className="collection-card-description">{venture.description}</p>
      {(venture.myRole || venture.startYear !== undefined) && (
        <dl className="venture-facts">
          {venture.myRole && <div><dt>My role</dt><dd>{venture.myRole}</dd></div>}
          {venture.startYear !== undefined && <div><dt>Started</dt><dd><time dateTime={String(venture.startYear)}>{venture.startYear}</time></dd></div>}
        </dl>
      )}
      {Boolean(venture.technologies?.length) && <ul className="venture-technologies" aria-label="Technologies">{venture.technologies?.map((technology) => <li key={technology}><Badge>{technology}</Badge></li>)}</ul>}
      <ContentExternalLink href={venture.websiteUrl} context={venture.name}>Visit website</ContentExternalLink>
    </article>
  );
}
