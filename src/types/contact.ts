export type ContactPlatform = "email" | "whatsapp" | "linkedin" | "github" | "instagram" | "facebook";

export interface ContactChannel {
  readonly platform: ContactPlatform;
  readonly name: string;
  readonly detail: string;
  readonly href: `mailto:${string}` | `https://${string}`;
}

export interface ContactMessage {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export type ContactField = keyof ContactMessage;
export type ContactErrors = Partial<Record<ContactField, string>>;
