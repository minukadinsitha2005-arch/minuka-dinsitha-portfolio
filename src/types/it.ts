import type { ContentImage, WebUrl } from "@/types/content";

/** Public, approved employment or internship facts only. */
export interface IndustryExperience {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly period: string;
  readonly description: string;
  readonly responsibilities?: readonly string[];
}

/** Completed, verified technical credentials selected for public display. */
export interface TechnicalCertification {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly category: string;
  /** ISO calendar date, YYYY-MM-DD. */
  readonly completionDate: `${number}-${number}-${number}`;
  readonly credentialId?: string;
  readonly verificationUrl?: WebUrl;
  readonly image?: ContentImage;
  readonly description?: string;
}

/** A separately redacted public document; never point this at a private source. */
export interface ApprovedPublicCv {
  readonly href: `/documents/${string}.pdf`;
  readonly approvedForPublication: true;
  readonly current: true;
}
