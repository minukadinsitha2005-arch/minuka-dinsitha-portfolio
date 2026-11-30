# MINUKA DINSITHA — PERSONAL PORTFOLIO

## Objective and phase boundary

The current project-restoration request authorizes a narrow Projects data-source repair and preparation of a projects-only Sanity migration. Preserve the four Phase 07 records, assets and slugs exactly, keep Test Project, and protect originals with deduplicated migration mode until verified cutover. Inspect production read-only, preview proposed drafts and assets, and run validation. Production dataset writes, publication, Vercel configuration changes, Git push and deployment still require explicit approval. Do not change homepage, other pages, typography, navigation, colors, project cards or motion. See `SANITY_CMS.md#four-project-restoration-review` for the concrete plan and current evidence.

Phase 14 explicitly authorizes preparation for the existing GitHub repository and Vercel, superseding earlier phase stops for this work only. Update repository/deployment/environment documentation, select the tested Node 24 runtime, review privacy/configuration and run final checks. Preserve design, approved content, local/CMS source choices and existing functionality. Do not push, replace a repository, configure cloud services, deploy or purchase a domain. Wait for user approval before any publication. See `DEPLOYMENT.md` for the manual runbook; unfinished Phase 12 browser checks remain outstanding.

Phase 12 polishes existing animation, hover/focus and responsive consistency without redesigning the approved hero or changing content/data sources. Audit the four existing Motion helpers and reuse them. Preserve the hero's portrait depth/fade, entrance/name/category/navbar timings and composition, Anybody typography, Allura signature and permanent light palette. Use brief one-shot upward fades, smaller travel/delay on phones, focus-safe reveals and restrained hover transforms with reduced-motion alternatives. Extend missing section/featured-project reveals, align certification actions and keep the six requested viewport checks distinct from source-only review when browser access is interrupted. No new dependency, parallax loop, CMS/contact change, service, deployment or Phase 13 work is authorized. Stop after Phase 12.

Phase 11 implements only `/contact` with the approved “LET'S CONNECT.” introduction, direct Email/WhatsApp cards, LinkedIn/GitHub/Instagram/Facebook cards, Name/Email/Subject/Message form and separate Mathematics class enquiry. The user explicitly approves the public Contact WhatsApp destination `94713108990`, displayed as `071 310 8990`, and the new encoded class-enquiry message. This extends the earlier tutor-only restriction to Contact only; keep the number out of general profile data, shared layout, metadata and other routes. Store approved copy in `src/content/contact.ts`, use Anybody, existing light tokens/shared reveals, route-scoped CSS and the unchanged shared footer. No email service or service environment keys are configured, so the form validates and prepares a mailto draft in the visitor's email application. The visitor must review and send it; the page never claims submission/delivery. Preserve all other pages, navigation/fonts, portrait/depth/fade, animations, local content and CMS integration. No dependencies/services/deployment are added. Stop after Phase 11.

Phase 10 supersedes the earlier Sanity deferral. Integrate an authenticated embedded `/studio` and seven editable content types: projects, achievements, IT certifications, testimonials, entrepreneurship ventures, professional experience and technical skills. Preserve the public design, all local data/assets, existing project slugs/GitHub links, consent requirements and tutor-only contact isolation. Server-only published queries normalize content into the existing contracts, with explicit source selection. The user has now configured the production dataset and published Test Project (`test-project`). The Projects fix uses a separate source from other pages; the user explicitly approved migration mode showing all five projects: the four local originals plus published CMS projects, deduplicated by slug with CMS precedence. This is a deliberate exception to the original no-merging plan during migration. Preserve local files, create no duplicate cloud records and make Sanity authoritative only after verified cutover. In migration mode the original local projects remain available even if a matching CMS record is later unpublished; CMS-only projects disappear when unpublished. Full setup/admin instructions are in `SANITY_CMS.md`. Deployment and other services remain deferred. Stop after Phase 10.

Phase 09 adds `/achievements` and `/entrepreneurship` with reusable achievement, testimonial and venture cards, responsive galleries and minimal empty states. Canonical collections live in `src/content/achievements.ts`, `src/content/testimonials.ts` and `src/content/ventures.ts`, using the existing CMS-independent contracts updated to the requested fields. Tutor milestones derive from the shared Teaching category; Tutor reviews use the shared testimonials collection. Both Tutor evidence sections stay hidden while empty. Testimonials require `published: true` and explicit publication consent, with separate image consent; private identities and consent evidence must never enter public records. No achievement, review or venture has been supplied for this phase, so all three arrays remain empty. Existing projects are not automatically promoted into ventures, and no founder status is inferred. The IT technical-certification collection, card and section remain unchanged, without KET/PET/FCE. Preserve the white/light-blue palette, Anybody type, Allura logo, current navigation and all unrelated pages. Sanity, deployment and external services remain deferred. Stop after Phase 09.

Phase 08 implements `/tutor` using the current white/light-blue palette, Anybody typography, shared reveals and unchanged Allura navbar. The approved offering is English Medium Mathematics for Grades 6–11 (O/L), two years of teaching experience, online/physical lessons and individual/group classes. The page includes the requested hero, teaching introduction, subject, four class-option cards, five teaching principles and WhatsApp class enquiries. The explicitly approved destination and encoded message live only in tutor content and contact links; they must not enter general profile data, shared layout or metadata. Reusable teaching-achievement and student/parent testimonial sections remain hidden while their real collections are empty. No Teaching Materials section, fabricated outcomes, location, schedule, fees, CMS or contact backend is added. All existing pages, shared fonts, navigation and global styles are preserved. Sanity, deployment and external services remain deferred.

Phase 07 implements the `/projects` gallery and four `/projects/[slug]` detail routes using the existing white/light-blue editorial system. Canonical, typed records live in `src/content/projects.ts`; real repository evaluation figures are used for the hotel model and honest placeholders for projects without verified screenshots. The existing homepage Featured Projects grid now shows three approved projects, and IT preview cards link to their detail routes. Shared layout/fonts/animation helpers, hero, About and other sections are preserved. GitHub buttons use the supplied URLs, including the collaborative Stock Master repository hosted by dinilkojitha; Pandamalk has no fabricated links, technical stack or founder role. Numerical hotel results keep the supplied summary separate from differing saved repository evaluation figures, as explicitly chosen by the user. See `PROJECTS.md` for source snapshots, image provenance and editing instructions. Sanity remains deferred.

Phase 06 implements `/it` for recruiters, internship coordinators, developers and technology companies. It presents the approved “MY WORLD OF TECHNOLOGY.” hero, Cybersecurity Undergraduate identity, seven skill groups, four résumé-backed project previews linking to `/projects`, current academic study, an honest industry-experience empty state, a technical-certification section, three career interests and project/contact actions. IT section 05 now shows “Certifications & Technical Qualifications.” and an honest empty state; KET/PET/FCE remain on About only. Real future credentials belong in `src/content/certifications.ts`, with title, issuer, category, completion date and optional credential ID, verification URL, image and description. No Cisco or other planned credential is claimed as completed. Career interests are Cybersecurity, AI Developer (with BrainCircuit), and Technology Innovation; only the middle card changed. Download CV is omitted: the private résumé is not an approved public CV. White/light-blue styling, Anybody typography, Allura navigation, shared animations, homepage, About and other routes are preserved. Phase 07 now completes the `/projects` destination and links these previews to their individual details.

Phase 05 implements `/about` with the approved “BEYOND THE CODE.” introduction, education timeline, British Council KET/PET/FCE qualifications, and résumé-backed skills, subject results, four academic/personal projects, and private English/Mathematics tutoring experience. The latest approval restores white/light-blue tokens on About while preserving its layout, Anybody typography and reveal animations. The shared shell, right-aligned Allura navbar, bold Anybody homepage name, homepage content and other routes remain unchanged. The source `private/resume.pdf` is kept outside public assets and ignored by Git; the app imports only explicitly selected public facts from `src/content/about.ts`. No phone numbers or referee information is copied into public content. Current identity is Cybersecurity Undergraduate; the résumé body's older Artificial Intelligence specialization is superseded by the user's explicit correction. CMS, deployment, and external services remain deferred.

Create a production-quality personal portfolio for IT industry opportunities, with a distinct, professional Mathematics Tutor section. Present Minuka as a Cybersecurity undergraduate, developer, mathematics tutor, and aspiring entrepreneur.

Phase 01 delivered inspection, architecture, project instructions, a development plan, a missing-content checklist, and reusable TypeScript contracts. Phase 02 implemented the design system and global layout. Phase 03 delivered the editorial hero and two career cards, followed by focused typography, text-flow, and portrait-panel refinements. Phase 04 completed the homepage below the hero with career cards, About, Featured Projects, Education, and Contact previews. The subsequent approved cinematic redesign replaces the hero and warm palette, originally added global light/dark themes and preserved every completed section and route. The latest focused cleanup uses Anybody globally and permanent light mode while keeping the Parisienne hero name unchanged. Detailed content pages remain deferred. Do not configure Sanity, deployment, or external services. Vercel is the intended deployment platform for a later phase.

## Confirmed public information

| Field | Supplied information |
| --- | --- |
| Name | Minuka Dinsitha |
| Professional identity | Cybersecurity Undergraduate \| Developer \| Mathematics Tutor \| Aspiring Entrepreneur |
| Current specialization | Cybersecurity |
| Location | Ganemulla, Sri Lanka |
| Email | minuka.dinsitha2005@gmail.com |
| LinkedIn slug | minukadinsitha |
| GitHub username | minukadinsitha2005-arch |
| Facebook profile | minuka.dinsitha |

The supplied identifiers are recorded in `src/content/profile.ts`. Their conventional profile URLs have been assembled from those identifiers; ownership and destinations have not been independently verified. Phase 03 supplies `public/images/minuka-portrait.png` (3024 × 4032, transparent) and approved hero copy in `src/content/home-hero.ts`. A private résumé has now been supplied for fact extraction only; it is not approved as a public download. Phase 08 explicitly approves a tutor-only WhatsApp destination, stored in `src/content/tutor.ts`. Never generate a replacement person or distort the supplied portrait.

## Visual direction

Premium Editorial: minimal, sophisticated, creative, modern, and professional. Use generous whitespace, confident typography, clear hierarchy, and restrained accents.

| Semantic token | Permanent light palette |
| --- | --- |
| Background | `#FFFFFF` |
| Secondary | `#F7FBFF` |
| Elevated | `#EAF5FF` |
| Accent | `#A8D8FF` |
| Strong accent | `#75BFFF` |
| Main text | `#17263A` |
| Muted | `#64748B` |
| Borders | `#DCEEFF` |

Use Parisienne at its supported 400 weight only for the main MINUKA DINSITHA hero heading. Use Anybody globally for every other heading, navigation item, control, and body text, with 400–700 weights. Load both once with next/font/google in the root layout using --font-signature and --font-body. Preserve natural script spacing and allow a balanced two-line name on phones. A darker companion blue (`#55677E`) keeps small light-mode text readable on every supplied surface. All pages use permanent light mode. Stored theme choices and operating-system preference have no effect; the unused provider, toggle, dark configuration, and next-themes dependency are removed. No yellow or orange remains in the design.

## Homepage requirements

- Use a large centered original portrait above one connected **MINUKA DINSITHA** H1. Keep all typography below the photograph. Use a subtle blue radial glow, with no frame or portrait floating. Keep the exact ordered categories CYBERSECURITY / AI DEVELOPER / TUTOR / ENTREPRENEUR beneath the name, followed by one scroll cue. The longer introduction belongs in About. Retain prior copy/action fields in local data. Use shallow perspective and a rising portrait entrance, with no face/text overlap.
- Smooth cinematic entrance animations with an immediate, readable reduced-motion alternative. Content must remain usable without animation or JavaScript.
- Transparent shared navigation with Home, About, IT Industry, Tutor, Projects, and Contact; a one-pixel blue divider, and clear keyboard focus. Preserve the mobile menu; no theme control is shown.
- Two prominent career cards labeled **IT INDUSTRY** and **MATHEMATICS TUTOR**, linking to `/it` and `/tutor`.
- Give IT the leading position and strongest professional emphasis; keep tutoring easy to discover.
- Responsive desktop and mobile compositions with normal-flow text and image, no horizontal overflow, a fully visible head, and no overlapping important content. Add the two requested career cards directly below the hero as a responsive bento grid.
- Career actions: **Explore IT Journey** to `/it` and **Explore Tutoring** to `/tutor`; use the latest supplied descriptions and numbers 01/02. Reuse the existing cards rather than adding another career section.
- Follow with a brief About preview linking to `/about`, up to three explicitly featured projects from structured local data, a concise Education preview, and **LET'S BUILD SOMETHING MEANINGFUL.** linking to `/contact`.
- Phase 07 populates the project collection with the four approved records and selects three for the existing homepage grid. The homepage Education preview is unchanged. Do not infer unprovided project links, study start dates, or a fuller formal degree title.

## Required routes

| Route | Purpose and content |
| --- | --- |
| `/` | Editorial hero, two career cards, selected verified work, contact entry points |
| `/about` | Approved biography, current education, interests and professional direction |
| `/it` | Cybersecurity/developer positioning, verified skills and relevant projects |
| `/projects` | Published project collection; show an honest empty state when needed |
| `/projects/[slug]` | Verified project details, role, process, media, optional evidence/results; unknown slugs return 404 |
| `/tutor` | Confirmed subjects, levels, teaching approach, formats and tutor-only contact |
| `/achievements` | Verified achievements and certifications, with supporting details where available |
| `/entrepreneurship` | Approved initiatives and aspirations, clearly distinguishing ideas from launched work |
| `/contact` | Phase 11 approved professional contact/social cards, public WhatsApp, mailto form and separate Mathematics enquiry |

Phase 02 supplied minimal destination shells. Phases 05–07 complete About, IT Industry, the project gallery and four project detail routes. Phase 08 completes the Tutor page. Phase 09 adds the achievements and entrepreneurship galleries and consolidates Tutor evidence into shared collections/cards. Homepage and IT project cards link to matching detail routes. Contact detail work remains deferred. `/design-system` is an unlinked, noindex component reference. Empty collections must not be populated with fictional examples. See `DESIGN_SYSTEM.md` for shared conventions and `PROJECTS.md` for the current project contract. Earlier Parisienne/warm-palette descriptions below and in historical design notes are superseded by the current bold Anybody hero and Allura navbar; subsequent phases preserve the implemented fonts without changing them.

## Content integrity and privacy

- Cybersecurity is authoritative for current specialization. An older CV may say Artificial Intelligence; do not import that as current information.
- Do not invent employment history, achievements, certifications, testimonials, projects, results, student outcomes, or business traction.
- Publish testimonials only with permission and approved public attribution. Keep consent records and private identities outside public content.
- Do not publish CV reference contacts, private documents, full home addresses, or unnecessary personal information. Any eventual public CV needs a separate redacted copy and explicit selection for publication.
- The Phase 08 WhatsApp approval remains tutor-only; Phase 11 separately approves WhatsApp on Contact. Keep both destinations/messages route-scoped and out of global layout/profile data, SEO, structured data and social sharing. Contact links expose their destination to visitors; they are not a secret storage mechanism.
- Use approved material only; omissions are preferable to unsupported claims. Track missing details in `CONTENT_TODO.md`.

## Technical and editorial requirements

- Next.js App Router, React, TypeScript, Tailwind CSS; Motion for React and Lucide React when needed during UI implementation.
- Reusable components, semantic HTML, keyboard accessibility, responsive layouts, and reduced-motion support.
- Optimize portrait/project images with known dimensions, responsive sizes, and appropriate loading priority. Use optimized fonts and keep client JavaScript limited.
- Provide descriptive metadata per route, project metadata from verified content, and later sitemap, robots, favicon, canonical URLs, and share images. A final domain is required before production URL metadata is completed.
- Projects, achievements, testimonials, and entrepreneurship content must later be editable through Sanity. Keep UI contracts independent of the CMS and normalize future CMS documents at a server boundary.
- No Sanity client, Studio, schema configuration, credentials, deployment configuration, contact backend, or external services in this phase.

## Existing-project inspection

Inspected on 2026-11-13. The working tree was clean before this phase.

- `package.json`: Next.js **16.4.6**, React/React DOM **19.3.0**, Tailwind CSS **4.3.3**, TypeScript **^5**, ESLint **^9**. An npm lockfile and local dependencies exist.
- `src/app` contains starter `layout.tsx`, `page.tsx`, `globals.css`, and favicon. It still uses Geist, starter metadata, starter imagery, and light/dark starter styles.
- Strict TypeScript is enabled and `@/*` maps to `src/*`. ESLint uses the Next.js core-web-vitals and TypeScript presets.
- `next.config.ts` already enables `cacheComponents` and `partialPrefetching`, and configures the Tailwind Turbopack loader. These settings are retained.
- No existing content model, feature components, other portfolio routes, CMS integration, or test suite was found. Motion, Lucide, and Sanity are not installed.
- The existing `AGENTS.md` contains a framework-managed block. Project instructions are appended without removing it.

Local framework guidance consulted: project structure, Server and Client Components, TypeScript, metadata, `cacheComponents`, and `partialPrefetching`, under `node_modules/next/dist/docs/01-app/`. The managed-block behavior was also checked in `node_modules/next/dist/server/lib/generate-agent-files.js`. Re-read the relevant installed guide before implementation because these APIs differ from older versions.

See `DEVELOPMENT_PLAN.md` for the proposed structure, architecture, milestones, and acceptance checks.
