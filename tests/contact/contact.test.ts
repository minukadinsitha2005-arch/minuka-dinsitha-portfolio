import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { buildContactMailto, contactLimits, validateContactMessage } from "../../src/lib/contact-message";
import { contact } from "../../src/content/contact";

const valid = { name: "Example Visitor", email: "visitor+portfolio@example.com", subject: "A project & collaboration", message: "Hello Minuka,\n\nA question about technology." };

test("all four required fields reject missing and whitespace-only input", () => {
  const errors = validateContactMessage({ name: " ", email: "", subject: "\t", message: "\n" });
  assert.deepEqual(Object.keys(errors), ["name", "email", "subject", "message"]);
  assert.deepEqual(validateContactMessage(valid), {});
});
test("email validation rejects malformed addresses and accepts a valid plus address", () => {
  for (const email of ["invalid", "visitor@", "@example.com", "visitor example@host.com", "visitor@example", "a@@b.com"]) assert.ok(validateContactMessage({ ...valid, email }).email, email);
  assert.equal(validateContactMessage(valid).email, undefined);
});
test("single-line fields reject control characters while message paragraphs are retained", () => {
  for (const name of ["Example\nBcc: hidden@example.com", "Example\rVisitor", "Example\0Visitor"]) assert.ok(validateContactMessage({ ...valid, name }).name);
  assert.ok(validateContactMessage({ ...valid, subject: "Subject\nBcc: hidden@example.com" }).subject);
  assert.equal(validateContactMessage(valid).message, undefined);
});
test("field length validation matches the form limits", () => {
  for (const field of ["name", "email", "subject", "message"] as const) assert.ok(validateContactMessage({ ...valid, [field]: "a".repeat(contactLimits[field] + 1) })[field]);
});
test("mailto draft preserves special characters, unicode and message line breaks", () => {
  const values = { ...valid, subject: "AI & security? #1 + 2", message: "Hello — ආයුබෝවන්\n\nA&B + C? 100%\n<script>plain text</script>" };
  const href = buildContactMailto(contact.email, values);
  const url = new URL(href);
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, contact.email);
  assert.equal(url.searchParams.get("subject"), values.subject);
  assert.equal(url.searchParams.get("body"), `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`);
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
  assert.ok(!href.includes("<script>"));
});
test("all approved contacts and tutor enquiry are exact and separate", () => {
  assert.deepEqual([...contact.direct, ...contact.social].map((channel) => channel.href), [
    "mailto:minuka.dinsitha2005@gmail.com", "https://wa.me/94713108990",
    "https://www.linkedin.com/in/minukadinsitha", "https://github.com/minukadinsitha2005-arch",
    "https://www.instagram.com/minuk_a__din/", "https://www.facebook.com/minuka.dinsitha",
  ]);
  const url = new URL(`${contact.mathematics.href}?text=${encodeURIComponent(contact.mathematics.message)}`);
  assert.equal(url.pathname, "/94713108990");
  assert.equal(url.searchParams.get("text"), "Hello Minuka,\n\nI'm interested in your English Medium Mathematics classes for Grades 6–11.\n\nCould you please share the available class options and further details?");
});
test("rendered Contact page has unique IDs, labelled required fields, safe links and honest form copy", async () => {
  const requireModule = createRequire(resolve("package.json"));
  requireModule.extensions[".css"] = () => undefined;
  const { default: ContactPage } = await import("../../src/app/contact/page");
  const html = renderToStaticMarkup(createElement(ContactPage));
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const name of ["name", "email", "subject", "message"]) {
    assert.ok(html.includes(`for="contact-${name}"`));
    assert.match(html, new RegExp(`(?:input|textarea)[^>]*id="contact-${name}"[^>]*required`));
  }
  assert.match(html, /type="email"/);
  assert.equal((html.match(/class="contact-card"/g) ?? []).length, 6);
  assert.equal((html.match(/target="_blank" rel="noopener noreferrer"/g) ?? []).length, 6);
  assert.ok(html.includes("Open email app"));
  assert.ok(html.includes("you review and send it there"));
  assert.ok(!/message (?:has been |was )?sent|successfully sent/i.test(html));
});
