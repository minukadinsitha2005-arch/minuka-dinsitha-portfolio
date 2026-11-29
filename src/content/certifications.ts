import type { TechnicalCertification } from "@/types/it";

/**
 * Add only real, completed and verified technical credentials here.
 * Required: id (unique slug), title, issuer, category, completionDate (YYYY-MM-DD).
 * Optional: credentialId, verificationUrl (https), description, image.
 * An image needs src, alt, width and height; review it for private details first.
 * Categories may include Networking, Cybersecurity, Artificial Intelligence,
 * Cloud Computing or another technical learning area. Cisco belongs in issuer
 * when it is the actual issuing organization. These are not completed records.
 */
export const technicalCertifications: readonly TechnicalCertification[] = [];
