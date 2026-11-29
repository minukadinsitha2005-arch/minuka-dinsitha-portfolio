<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project rules

- Read `docs/PROJECT_BRIEF.md`, `docs/DEVELOPMENT_PLAN.md`, and `docs/CONTENT_TODO.md` before changing scope or content.
- Current scope: Phase 11 professional `/contact`. Use the approved six contact channels, route-scoped content/styles, existing Anybody/Allura light design, shared reveal motion/footer and a small client form. No email service is configured: validate and open an encoded mailto draft, never claim delivery. Phase 11 explicitly approves WhatsApp on Contact (general card and separate Mathematics enquiry); keep it out of shared profile/layout/metadata and all unrelated routes. Preserve completed pages, assets, navigation and Phase 10 CMS behavior, including the explicitly approved Projects migration source. Do not install a new email service, deploy, or proceed to Phase 12. Stop after Phase 11.
- IT industry opportunities are the primary focus; Mathematics Tutor remains a prominent, professional secondary path.
- Current academic specialization is **Cybersecurity**. Do not copy the older Artificial Intelligence specialization from a CV.
- Never invent achievements, testimonials, employment, certifications, project results, or business traction. Missing content belongs in `docs/CONTENT_TODO.md`.
- Testimonials require explicit publication approval and `published: true`; images need separate explicit permission. Keep private attribution/consent records outside public data. Tutor achievements derive from the shared Teaching category. Do not promote projects into ventures or claim founder status without verified approval. Preserve the separate technical-certification collection and keep KET/PET/FCE on About only.
- Never publish CV reference contacts or private documents. Preserve the Phase 08 tutor-only contact/message. Phase 11 separately approves the supplied WhatsApp number on `/contact`, stored only in Contact content and links; never add it to shared profile data, layout, metadata or other routes.
- Use Next.js App Router, React, strict TypeScript, Tailwind CSS, and the existing `@/*` alias. Add Motion for React and Lucide only when implementation needs them; avoid unnecessary dependencies.
- Keep routes in `src/app`, shared UI in `src/components`, approved copy in `src/content`, and CMS-independent contracts in `src/types`. Create future folders when needed.
- Prefer Server Components. Keep client boundaries small for navigation interactions and animation. Keep future CMS credentials and queries server-side.
- Use semantic HTML, keyboard navigation, visible focus, accessible contrast, responsive images, and reduced-motion support. Add route metadata when implementing pages.
- Preserve the current cinematic editorial direction: permanent white/ice-blue light mode, bold Anybody hero name and Anybody page typography, with the existing Allura signature navbar logo. Preserve the existing next/font/google setup, portrait, name composition, depth effect, categories, navigation, and animation. AI Developer is a user-supplied hero category; the academic specialization remains Cybersecurity. Use semantic light-palette tokens, thin blue borders, accessible navigation, and reduced-motion support. There is no theme toggle, provider, dark stylesheet, or operating-system theme dependency. IT and tutor career cards must both remain prominent.
- Check with `npm run lint`, `npx --no-install next typegen`, and `npx --no-install tsc --noEmit --incremental false`. Run a production build for runtime/UI/config changes. Report failures accurately; do not edit generated Next.js files.
