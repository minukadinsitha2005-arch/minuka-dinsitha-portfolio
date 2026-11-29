import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { TechnicalCertification } from "@/types/it";

function formatCompletionDate(value: TechnicalCertification["completionDate"]) {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return value;
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(date);
}

export function CertificationCard({ certification }: { certification: TechnicalCertification }) {
  return (
    <article className="it-qualification-card certification-card" aria-labelledby={`certification-${certification.id}`}>
      {certification.image && (
        <Image
          src={certification.image.src}
          alt={certification.image.alt}
          width={certification.image.width}
          height={certification.image.height}
          sizes="(min-width: 1440px) 360px, (min-width: 1024px) 27vw, (min-width: 640px) 40vw, 85vw"
          unoptimized={certification.image.src.startsWith("https://")}
          className="certification-image"
        />
      )}
      <p className="it-card-label">{certification.category}</p>
      <h3 id={`certification-${certification.id}`}>{certification.title}</h3>
      <p>{certification.issuer}</p>
      <p className="certification-date">Completed <time dateTime={certification.completionDate}>{formatCompletionDate(certification.completionDate)}</time></p>
      {certification.description && <p className="certification-description">{certification.description}</p>}
      {certification.credentialId && (
        <dl className="certification-credential"><dt>Credential ID</dt><dd>{certification.credentialId}</dd></dl>
      )}
      {certification.verificationUrl && (
        <a href={certification.verificationUrl} className="it-text-link">
          Verify credential<span className="sr-only">: {certification.title}</span><ArrowUpRight aria-hidden="true" size={17} />
        </a>
      )}
    </article>
  );
}
