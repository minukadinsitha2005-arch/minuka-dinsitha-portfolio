"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { buildContactMailto, contactLimits, validateContactMessage } from "@/lib/contact-message";
import type { ContactErrors, ContactField, ContactMessage } from "@/types/contact";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "subject", label: "Subject", type: "text", autoComplete: "off" },
  { name: "message", label: "Message", type: "text", autoComplete: "off" },
] as const;

function readMessage(form: HTMLFormElement): ContactMessage {
  const data = new FormData(form);
  return { name: String(data.get("name") ?? ""), email: String(data.get("email") ?? ""), subject: String(data.get("subject") ?? ""), message: String(data.get("message") ?? "") };
}

export function ContactForm({ email }: { email: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const focusErrorsRef = useRef(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "opening" | "prepared" | "error">("idle");
  const [draftHref, setDraftHref] = useState<string>();

  useEffect(() => {
    // Native required/email validation still works before hydration or without JavaScript.
    if (formRef.current) formRef.current.noValidate = true;
    return () => { if (frameRef.current !== null) cancelAnimationFrame(frameRef.current); };
  }, []);
  useEffect(() => {
    if (focusErrorsRef.current) { errorRef.current?.focus(); focusErrorsRef.current = false; }
  }, [errors]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "opening") return;
    const values = readMessage(event.currentTarget);
    const nextErrors = validateContactMessage(values);
    focusErrorsRef.current = Object.keys(nextErrors).length > 0;
    setErrors(nextErrors);
    setDraftHref(undefined);
    if (Object.keys(nextErrors).length) { setStatus("idle"); return; }
    const href = buildContactMailto(email, values);
    setDraftHref(href);
    setStatus("opening");
    // Yield one frame for the busy state, without simulating a network submission.
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      try {
        window.location.assign(href);
        setStatus("prepared");
      } catch {
        setStatus("error");
      }
    });
  }

  function handleEdit(field: ContactField, form: HTMLFormElement | null) {
    if (status !== "opening") { setStatus("idle"); setDraftHref(undefined); }
    if (!errors[field] || !form) return;
    const next = validateContactMessage(readMessage(form));
    setErrors((previous) => { const updated = { ...previous }; if (next[field]) updated[field] = next[field]; else delete updated[field]; return updated; });
  }

  const opening = status === "opening";
  return (
    <form ref={formRef} className="contact-form" action={`mailto:${email}`} method="post" encType="text/plain" onSubmit={handleSubmit} aria-describedby="contact-form-note">
      <p id="contact-form-note" className="contact-form-note">All fields are required. This form prepares a draft in your email app; you review and send it there.</p>
      {Object.keys(errors).length > 0 && (
        <div ref={errorRef} className="contact-form-errors" role="alert" tabIndex={-1}>
          <p>Please check your message.</p>
          <ul>{fields.filter((field) => errors[field.name]).map((field) => <li key={field.name}><a href={`#contact-${field.name}`} onClick={() => formRef.current?.elements.namedItem(field.name) instanceof HTMLElement && (formRef.current.elements.namedItem(field.name) as HTMLElement).focus()}>{field.label}: {errors[field.name]}</a></li>)}</ul>
        </div>
      )}
      <div className="contact-form-fields">
        {fields.map((field) => {
          const props = {
            id: `contact-${field.name}`, name: field.name, required: true, maxLength: contactLimits[field.name],
            autoComplete: field.autoComplete, disabled: opening,
            "aria-invalid": errors[field.name] ? true as const : undefined,
            "aria-describedby": errors[field.name] ? `contact-${field.name}-error` : undefined,
            onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => handleEdit(field.name, event.currentTarget.form),
          };
          return (
            <div key={field.name} className={`contact-field contact-field-${field.name}`}>
              <label htmlFor={props.id}>{field.label}<span aria-hidden="true"> *</span></label>
              {field.name === "message" ? <textarea {...props} rows={6} /> : <input {...props} type={field.type} />}
              {errors[field.name] && <p id={`contact-${field.name}-error`} className="contact-field-error">{errors[field.name]}</p>}
            </div>
          );
        })}
      </div>
      <div className="contact-form-bottom">
        <button type="submit" className="editorial-button editorial-button--primary contact-submit" disabled={opening} aria-busy={opening}>
          {opening ? <><LoaderCircle className="contact-spinner" aria-hidden="true" size={18} />Opening email app…</> : <>Open email app<ArrowUpRight aria-hidden="true" size={18} /></>}
        </button>
        <a className="contact-inline-link" href={`mailto:${email}`}>Email me directly<ArrowUpRight aria-hidden="true" size={15} /></a>
      </div>
      <div className="contact-form-status" role="status" aria-live="polite" aria-atomic="true">
        {status === "prepared" && <p>Your message is ready for your email app. Review and send it there. If no app appeared, <a href={draftHref}>open your prepared draft</a> or email me directly. Delivery is not confirmed by this page.</p>}
      </div>
      {status === "error" && <p className="contact-field-error" role="alert">Your email app could not be opened. <a href={draftHref}>Try opening the prepared draft</a> or use the email link above. Your text is still here.</p>}
      <noscript><p className="contact-form-note">You can also use the Email card above to write directly in your email app.</p></noscript>
    </form>
  );
}
