import type { ContactErrors, ContactMessage } from "@/types/contact";

export const contactLimits = { name: 100, email: 254, subject: 160, message: 2000 } as const;

export function validateContactMessage(values: ContactMessage): ContactErrors {
  const errors: ContactErrors = {};
  for (const field of ["name", "email", "subject", "message"] as const) {
    const value = values[field].trim();
    if (!value) errors[field] = `Please enter your ${field}.`;
    else if (value.length > contactLimits[field]) errors[field] = `Use ${contactLimits[field]} characters or fewer.`;
    else if (field !== "message" && /[\r\n\u0000]/.test(value)) errors[field] = "Please use a single line of text.";
  }
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address, such as name@example.com.";
  return errors;
}

/** Visitor input is encoded as draft text, never sent to a backend or added as email headers. */
export function buildContactMailto(recipient: string, values: ContactMessage) {
  const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
}
