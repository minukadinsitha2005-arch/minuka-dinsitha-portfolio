import { MessageCircle } from "lucide-react";
import type { TutorWhatsAppContact } from "@/types/content";

export function TutorWhatsAppLink({ contact }: { contact: TutorWhatsAppContact }) {
  if (!/^\d{7,15}$/.test(contact.internationalNumber)) return null;
  const message = contact.enquiryMessage ? `?text=${encodeURIComponent(contact.enquiryMessage)}` : "";

  return (
    <a
      href={`https://wa.me/${contact.internationalNumber}${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="editorial-button editorial-button--primary tutor-whatsapp-link"
    >
      <MessageCircle aria-hidden="true" size={19} />
      Join My Classes
      <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
    </a>
  );
}
