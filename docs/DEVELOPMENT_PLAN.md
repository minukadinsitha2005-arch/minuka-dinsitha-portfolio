# Development plan

## Four-project restoration — current scoped repair

- Inspect the live Projects routes, preserved Phase 07 source, schema/query/client and actual published inventory. Distinguish verified public records from unavailable draft/release inventory and uninspected Vercel environment values.
- Default configured Projects providers to deduplicated migration mode; keep explicit CMS-only cutover and all other page sources unchanged.
- Prepare a projects-only read-only plan, guarded draft import and published verification. Reuse stable existing import identities, match slugs/legacy identities, preserve matching/editor-owned records and Test Project, and stop on duplicates/collisions.
- Only after explicit approval: authenticated inventory review, approved-image upload and creation of missing project drafts. Publication and source cutover follow separate review. Never import the older broad seeder's 50 skills for this repair.
- Verify original titles/descriptions/technologies/GitHub links/images and four detail routes locally; run lint, route types, TypeScript, tests and production build. No push, deployment or production write during preparation.

## Phase 14. GitHub and Vercel preparation — current

- The user explicitly authorizes preparation and documentation, superseding prior phase stops without authorizing a Git push or deployment.
- Reuse the existing `main` branch and `origin`; never replace the repository or overwrite remote history. Review and preserve existing work.
- Update README, environment guidance and `docs/DEPLOYMENT.md`; pin Node 24 to match the tested local runtime and Vercel. Preserve the existing Next.js server configuration, fonts, assets, published queries, dynamic project routes, Contact mailto behavior and source selections.
- Verify ignored private files, tracked/history paths, production build, lint, generated route types, TypeScript and existing regression tests. Record actual results in the deployment guide; local checks do not prove a Vercel deployment succeeds.
- Production still requires real environment values, a confirmed HTTPS origin, exact Sanity Studio CORS origins and post-deployment checks. Webhook setup is optional for timed refresh and required for signed on-demand invalidation. Complete the unfinished Phase 12 browser sweep separately.
- Stop after preparation. No commit, push, remote change, cloud mutation, deployment, migration write or domain purchase is part of this task.

## Proposed folder structure

Keep the existing `src` layout and one root layout. The tree below is a target structure, not a claim that these pages or integrations already exist. Create directories when their first real implementation is needed.

```text
AGENTS.md                         # Project rules plus preserved Next.js block
docs/
  PROJECT_BRIEF.md
  DEVELOPMENT_PLAN.md
  CONTENT_TODO.md
public/
  images/                         # Later: approved public images only
src/
  app/
    layout.tsx                    # Shared document, fonts, navigation/footer, metadata
    globals.css                   # Tailwind and design tokens
    page.tsx                      # /
    about/page.tsx
    it/page.tsx
    projects/
      page.tsx
      [slug]/page.tsx
    tutor/page.tsx
    achievements/page.tsx
    entrepreneurship/page.tsx
    contact/page.tsx
    not-found.tsx                 # Add with route implementation
    sitemap.ts                    # Later, once canonical domain is known
    robots.ts                     # Later, once indexing policy is known
  components/
    ui/                           # Links/buttons, containers, section headings
    layout/                       # Shared navigation and footer
    sections/                     # Hero, career cards, project/testimonial sections
    motion/                       # Small client animation wrappers
  content/
    profile.ts                    # Created now: supplied public profile facts
    projects.ts                   # Later: approved local content only
    achievements.ts               # Later
    testimonials.ts               # Later
    entrepreneurship.ts           # Later
    tutor.ts                      # Later: tutor copy and tutor-only contact
  types/
    content.ts                    # Created now: UI-facing content contracts
  lib/
    content/                      # Later: server-only data access and normalization
    sanity/                       # Deferred: client, queries, generated document types
```

When Sanity is introduced, decide where Studio lives and where its schemas belong as part of that milestone. No Studio route or integration files are created now. Avoid empty scaffolding, generic repository frameworks, or route groups until they solve an actual need. Route-specific UI can be colocated in `_components` when it is not shared.

## Architecture decisions

1. **Server-first rendering.** Pages and layout compose reusable sections and approved content as Server Components. Client Components are limited to interactive menus and Motion wrappers. Do not place the entire site behind `"use client"` for entrance animations.
2. **Separate facts from presentation.** `src/content/profile.ts` uses `satisfies PublicProfile` to check supplied facts without adding UI. Other local content modules will use the same contracts once real content is supplied. No fabricated sample records are needed.
3. **CMS-independent contracts.** `src/types/content.ts` defines public profile, media, SEO, project, achievement, testimonial, entrepreneurship, and tutor types. Stable IDs support React keys; slugs support project routes. Readonly fields discourage incidental mutation. Optional fields mean unprovided data can be omitted. These types are not Sanity schemas or runtime validators.
4. **Simple structured case studies.** A small discriminated union supports text, lists, and images. This avoids HTML strings and a premature rich-text dependency. Later, map supported Sanity content into these blocks; extend the union deliberately if richer content becomes necessary. CMS types and `_ref` asset objects should not leak into presentational components.
5. **Later data flow.** Initially: approved local modules -> Server Component page -> section/card props. Later: published Sanity query -> server-only validation/normalization -> the same content contracts -> the same components. Add small functions such as `getProjects()` and `getProjectBySlug(slug)` only when consumed. Query publication status and allowlist public fields; never pass raw documents or tokens to the browser. Missing project slugs use `notFound()`.
6. **Editorial approval is real work.** TypeScript cannot verify claims, consent, URL safety, image dimensions, date formats, or privacy. Later CMS schemas and the server adapter must validate input; factual and permission review happens before publication. Testimonial contracts represent approved public material only. Never export private consent evidence as page props.
7. **Tutor contact is scoped.** General profile data has email/social links and no phone field. `TutorContent` alone can contain `TutorWhatsAppContact`. Import/render it only for tutor contact, not global navigation/footer or metadata. Omit the action while the number is absent; never use a dummy number.
8. **Visual system lives in CSS and shared UI.** Use Tailwind 4 theme tokens in `globals.css`, Parisienne only for the hero name and Anybody for all other text through the installed Next.js font guidance, and a small component set. Keep typography as accessible text, portrait positioning responsive, and decorative elements outside the reading order. Motion should favor opacity/transforms and respect reduced motion without hiding content.
9. **Use this installed Next.js version.** Retain existing Cache Components and Partial Prefetching settings. For future CMS reads, use caching/revalidation supported by the local guides; do not copy older route-segment cache settings. Await dynamic route params and generate metadata on the server. Cache Components requires the Node.js runtime; do not add a route `runtime` export. The cache invalidation strategy is deferred until CMS publishing is implemented.
10. **Keep infrastructure proportional.** No database, authentication, global state library, API layer, or contact delivery provider is needed for this planning phase. Start general contact with supplied email/social destinations when pages are implemented. A contact form and its delivery service require a later decision.

## Milestones and completion criteria

### 1. Planning and content foundation — completed in Phase 01

- Inspect starter, local framework guidance, configuration, dependencies, and Git state.
- Preserve managed instructions and append concise project rules.
- Write brief, architecture/milestones, and content checklist.
- Add reusable content contracts and a checked module of supplied public profile facts.
- Complete ESLint, route type generation, TypeScript checks, and diff review.
- Deliver with starter UI/configuration unchanged and no installed services or dependencies.

### 2. Content collection and information architecture — later

- Collect portrait, approved biography, academic details, verified skills/projects, tutoring details, and any approved achievements/testimonials/initiatives.
- Confirm social destinations and tutor WhatsApp details. Prepare only an explicitly approved, redacted public CV if wanted.
- Finalize navigation order, page copy, and honest empty states. IT leads; tutoring stays prominent.
- Complete when every planned section has approved copy or an explicit omission/empty-state decision.

### 3. Design system and shared shell — Phase 02

- Implement the warm palette, accessible pairings, Syne/DM Sans typography, layout primitives, shared navigation/footer, and focus states.
- Add Lucide and Motion only as used. Use small client boundaries and reduced-motion behavior.
- Complete when shell and primitives work with keyboard, touch, zoom, and representative mobile/desktop widths without overflow.
- Include minimal navigation destination shells, not full content pages. See `DESIGN_SYSTEM.md` for component contracts and the `/design-system` reference surface. Keep the complete homepage deferred.

### 4. Homepage — Phase 04; detailed portfolio routes later

- Retain the completed homepage sections and exactly two career cards. The subsequent approved redesign added a centered portrait/name composition and blue/navy themes; the current cleanup keeps the Parisienne name unchanged, applies Anybody globally, and uses permanent light mode.
- Add About, Featured Projects, Education, and Contact previews using shared UI and restrained, reduced-motion-aware reveals. Keep copy in `src/content/homepage.ts`.
- Use `src/content/projects.ts` and the existing `Project` contract; select explicitly featured projects in editorial order, capped at three. Keep the collection empty until real details are supplied. Use repository/demo links rather than deferred project-detail routes.
- Add a CMS-independent `EducationEntry` contract. Show only the confirmed Cybersecurity undergraduate entry until further academic facts are supplied.
- Phase 04 implementation is complete; project entries and fuller education details remain content follow-ups in `CONTENT_TODO.md`. Passed lint, route type generation, TypeScript checks, production build, production markup/ARIA/anchor checks, HTTP checks for linked destinations, and focused empty/populated project rendering checks. Actual Syne font measurements checked the new CTA and education headings at 1440, 1024, 768, 390, and 320px; small-screen sizing was adjusted to keep their longest words intact. These calculations are not browser layout tests. Browser visual verification was unavailable during the original Phase 04 work; the cinematic redesign verification is recorded in HERO.md.
- Later route work:
- Implement all nine required route patterns from the brief with approved content.
- Add project detail lookup, metadata, unknown-slug 404 behavior, image sizing and empty states.
- Add tutor-only WhatsApp contact if supplied; use general email/social contact elsewhere.
- Complete when navigation, content, privacy boundaries, responsive layouts, and reduced motion are verified across routes.

### Phase 05. About page — implemented

- Replace the `/about` shell with the supplied introduction, three-entry education timeline, English qualification cards, grouped résumé skills, academic/personal projects, and private tutoring experience.
- Store selected public facts in `src/content/about.ts`. Use namespaced, route-scoped white/light-blue tokens and the shared reduced-motion-aware `AnimatedReveal`; keep the page a Server Component. Preserve the existing editorial layout, homepage and global shell.
- Supplied education: SLIIT Information Technology undergraduate, Cybersecurity specialization, expected graduation 2029; Bandaranayake College, Gampaha, GCE Advanced Level, Physical Science Stream, 2024; GCE Ordinary Level, 2021.
- Supplied English qualifications: British Council KET, PET, FCE. The private résumé now also supplies A/L and O/L subject results. Do not add English qualification grades, dates, credential links, or employment/awards absent from the source.
- The résumé was read as text and visually reviewed. Its header and the user's current correction establish Cybersecurity; do not copy the stale AI specialization in its body. Personal phone numbers and referee details are excluded. Ignore private source files in Git and never import the PDF into runtime code or public assets.
- Résumé follow-up validation passed: lint, route types, standalone TypeScript and production build; production Chrome at all six widths from 320 to 1920px, both collapsed and expanded details; keyboard summaries, mobile menu, skip link, reduced motion, no-JavaScript content and homepage isolation. Source-derived privacy checks found no résumé phone numbers or referee names/emails in rendered HTML or client JavaScript; `/private/resume.pdf` returns 404. The PDF and all homepage, navbar, font, shared-animation and other route files remain byte-identical. White/light-blue text contrast exceeds 4.5:1. Ignored reports and screenshots are in `node_modules/.cache/resume-qa/`; browser coverage is Chrome.
- Validate responsive layouts, semantics, keyboard navigation, normal/reduced motion, static HTML, route metadata, lint, route types, TypeScript, and production build. Preserve all other routes and the shared shell.
- Validation passed: lint, Next route type generation, standalone TypeScript, production build, and diff whitespace checks. Production Chrome passed at 1920, 1440, 1024, 768, 390, and 320px with no horizontal/text overflow; screenshots were reviewed at desktop and phone sizes. Timeline motion, reduced motion, dark-OS light rendering, no-JavaScript content/menu, active navigation, metadata, and keyboard skip checks passed without browser errors. New text-colour contrast pairs exceed 4.5:1. Existing homepage, navbar, global styles, animation helpers, configuration, and other routes are byte-identical to the pre-phase baseline. Browser coverage is Chrome; other engines are not verified. Ignored QA artifacts are under `node_modules/.cache/about-qa/`.

### Phase 06. IT Industry page — implemented

- Replace `/it` with the approved technology hero and seven requested sections. Use `src/content/it.ts` and public contracts in `src/types/it.ts`; keep the route a Server Component and reuse the shared `AnimatedReveal` and buttons.
- Match the existing white/ice-blue palette and Anybody typography. Add a decorative, aria-hidden technical SVG, responsive skill/project/qualification grids, restrained hover transitions and reduced-motion overrides. No fake terminal, security results, employer or cybersecurity project is added.
- Reuse sanitized project facts from About. Preview cards link to `/projects`; that destination remains its existing shell. Preserve the shared homepage project collection and every other route. English qualifications remain on About; IT section 05 is now exclusively for technical certifications.
- Keep `industryExperience` and `src/content/certifications.ts` empty, with honest states. Future credentials use `TechnicalCertification` with required title, issuer, category and ISO completion date, plus optional credential ID, verification URL, certificate image and description. `TechnicalCertifications` and `CertificationCard` render supplied records automatically. CMS remains deferred.
- Focused refinement: section 05 reads “IT CERTIFICATIONS” / “Certifications & Technical Qualifications.” with the exact approved empty state; no speculative certificate cards or completed Cisco claims are added. Only the second Career Interests card changes to AI Developer and BrainCircuit, retaining the other two cards and all existing grid, typography and motion rules.
- Refinement validation passed: lint, route types, `npx.cmd tsc --noEmit`, production build and whitespace checks. Chrome verified empty and populated certification layouts at 1920, 1440, 1024, 768, 640, 390 and 320px; future cards use three desktop, two tablet and one mobile column. Browser-only fixtures exercised all optional fields, long IDs/titles, images, verification-link focus and omission of absent fields; real records remain empty. No-JavaScript content, exact AI copy/BrainCircuit, unchanged About English qualifications and unchanged outer career cards passed. Baseline rendering and file hashes confirm every unrelated IT section, stylesheet declaration, page, font, navbar, portrait and animation helper is preserved. QA artifacts are ignored under `node_modules/.cache/it-refinement-qa/`.
- Keep `careerDownloads.cv` null. Only a separate current, approved, redacted file under `/documents/` may enable Download CV; never use the private résumé or auto-detect it as publishable.
- Validate lint, route type generation, TypeScript and production build; check desktop/mobile layouts, links, keyboard focus, motion/reduced motion, no-JavaScript content, privacy and unchanged existing work.
- Validation passed: lint, Next route types, standalone TypeScript, production build and whitespace checks. Production Chrome passed at 1920, 1440, 1024, 768, 390 and 320px with no text/horizontal overflow; settled desktop/mobile screenshots were reviewed. Project/CTA navigation, hover transitions, keyboard focus/skip link, mobile disclosure, reduced motion, no-JavaScript content and private-PDF 404 checks passed without browser errors. In-memory fixtures verified future experience/credential rendering and the current/approved CV guard; fixtures never enter public data. Baseline hashes confirm the homepage, About, shared shell/fonts/animations, project collection, dependencies and other routes are unchanged. QA artifacts live in ignored `node_modules/.cache/it-qa/`; browser coverage is Chrome.

### Phase 07. Project showcase — implemented

- Use the existing `src/content/projects.ts` and expand the CMS-independent `Project` contract with year/type, optional media, case-study fields and repository/demo links. Keep unsupported fields absent; no fake completion status is required.
- Build the gallery and four statically generated detail pages using awaited params and route metadata. Unknown slugs call `notFound()`; `ensureStatic = "navigation"` waits for the complete static result so unknown requests return HTTP 404 rather than a streamed 200 shell. Do not add `dynamicParams`, which is unsupported with the installed Cache Components configuration.
- Reuse the shared Card, Badge, buttons and AnimatedReveal. ProjectCard, ProjectGrid, ProjectDetails, ProjectGallery and ProjectLinks remain Server Components; no new filtering/client state is necessary for four projects.
- Populate the existing homepage Featured Projects grid with three approved entries and make IT preview cards resolve to detail pages. Preserve all unrelated sections, navigation, typography and animation helpers.
- Inspect the supplied repositories without executing their code. Use unmodified hotel evaluation PNGs, minimal placeholders elsewhere, and distinguish supplied summary metrics from differing repository evaluation results as requested. Source provenance and editing instructions live in `PROJECTS.md`.
- Keep Sanity/deployment and Phase 08 deferred. Validate route generation, unknown-slug handling, link security/omission, optional fields, responsive/keyboard layouts, image optimization, reduced motion and no-JavaScript behavior, plus lint, type generation, TypeScript and build.
- Validation passed: lint, Next route type generation, standalone TypeScript, production build and whitespace checks. Production Chrome passed gallery, all four details and the populated homepage at 1920, 1440, 1024, 768, 390 and 320px without horizontal/text overflow or browser errors. Reviewed desktop/mobile captures; checked optimized image loading, active navigation, metadata, back links, keyboard focus, mobile menu, reduced motion, dark-OS light rendering and no-JavaScript content. GitHub new-tab navigation was intercepted to verify the correct URL and null opener without contacting GitHub in the browser. Invalid/absent links and unsupported optional fields were omitted; unknown slugs and the private PDF returned 404. Baseline hashes confirm unrelated source, homepage shell/hero, fonts/navigation, About, animation helpers and configuration are unchanged. QA artifacts are ignored under `node_modules/.cache/projects-qa/`; browser coverage is Chrome only.

### Phase 08. Mathematics Tutor page — implemented

- Replace only the `/tutor` shell with the approved “MATHEMATICS MADE SIMPLE.” hero, four teaching highlights, teaching introduction, subject/levels, four class options, five teaching principles and final class enquiry.
- Keep approved facts and copy in `src/content/tutor.ts`, using a CMS-independent `TutorPageContent` contract. Use the existing `Achievement` and `Testimonial` contracts for future genuine teaching evidence; reusable sections return null for empty collections and testimonials require tutor context and publication consent.
- Reuse `ContentContainer`, semantic headings/lists and `AnimatedReveal`. Keep the page a Server Component, with a small Motion hover wrapper for class cards. Match current light-palette tokens, Anybody type and thin borders; use four desktop, two tablet and one mobile class-card columns with reduced-motion support.
- The explicitly supplied WhatsApp destination and enquiry message belong only to tutor content/contact links. Encode the message and use `target="_blank" rel="noopener noreferrer"`. Never send a message as part of testing. Keep contact details out of shared profile, layout, other routes and metadata.
- Preserve every other page, navbar/Allura logo, homepage, fonts, global stylesheet, animation helpers, dependencies and configuration. No Teaching Materials, invented reviews/achievements, fees, physical location, CMS, backend, deployment or later-phase work.
- Validate lint, route type generation, TypeScript, production build, responsive layout, WhatsApp URL/attributes, empty evidence sections, no-JavaScript content and source isolation. Record observed results after validation; prior phase reports are not current Phase 08 verification.
- Validation: lint, Next route type generation, non-incremental TypeScript and production build passed. The first sandboxed build failed to fetch the unchanged Allura font; the network-enabled retry passed. Production HTTP checks passed for `/tutor` and all ten existing page URLs, including all four project details. Server HTML contains the approved class details, four option cards, five teaching principles and two WhatsApp links with the exact decoded enquiry and secure new-tab attributes. Empty evidence sections and Teaching Materials are absent; in-memory fixtures verified future evidence rendering, quote escaping and testimonial consent/context guards without adding public records. The number is absent from other route responses and tutor head metadata. Unknown projects and the private résumé return 404. Baseline hashes confirm 74 other existing files, including completed pages, shared fonts/navbar/styles, configuration and dependencies, remain unchanged. QA scripts/report are ignored under `node_modules/.cache/tutor-qa/`.
- Verification limit: live browser visual, mobile overflow and interaction tests could not run because the browser connection was unavailable and native browser access timed out awaiting approval. Responsive CSS was reviewed (four/two/one class-card columns, flexible grids, wrapping and reduced-motion overrides); this is not a substitute for a browser layout test. The WhatsApp destination/message and attributes were verified locally without sending any message or checking external WhatsApp availability.

### Phase 09. Achievements, testimonials and entrepreneurship — implemented

- Add `/achievements` and `/entrepreneurship` as Server Components with metadata, shared layout primitives, subtle AnimatedReveal motion and responsive collection grids. Preserve the current navbar/menu, Allura signature, Anybody fonts, light tokens and other completed pages. Keep both galleries minimal while empty; no speculative filters, detail routes, CMS, backend or deployment.
- Reuse and update the existing `Achievement`, `Testimonial`, `EntrepreneurshipInitiative` and `EntrepreneurshipContent` contracts in `src/types/content.ts`. No real evidence records existed under their earlier contracts, so no approved entries are discarded. Existing Project, profile, education and tutor-contact contracts remain intact.
- One source per collection: `src/content/achievements.ts`, `src/content/testimonials.ts` and `src/content/ventures.ts`. Remove the empty duplicate collections from tutor content; the existing Tutor sections receive canonical data. Teaching achievements are a category-filtered view, not copied records. Do not auto-publish About qualifications or treat academic/personal projects as verified ventures.
- Achievements require id, title, slug, description and category (Academic, Cybersecurity, Artificial Intelligence, Competitions, Teaching, Leadership or Personal). Date, image, verificationUrl and featured remain optional. `AchievementCard` serves both the gallery and Tutor milestones.
- Testimonials require id, approved public name, testimonial text, context and published; role, date, image and displayOrder are optional. Publication additionally requires `publicationConsent: "granted"`; photographs separately require `imagePublicationConsent: "granted"`. The collection helper filters before stable sorting, and TestimonialCard independently guards against accidental unpublished rendering. Keep real consent evidence, student identities and private photographs outside public modules and page props.
- Ventures require id, slug, name and description. myRole, category, startYear, status, technologies, images, websiteUrl and featured are optional; never infer founder status, launch, customers or results. `VentureCard` omits absent fields and links. Status uses the existing idea/exploring/in-progress/launched vocabulary.
- Optional dates use `ContentDate` (`{ year, month?, day? }`) to preserve known precision; invalid dates are omitted. Images use `ContentImage` with accurate dimensions and approved alt text. Public verification/website links require HTTPS, omit unsafe destinations and use secure new-tab attributes. Slugs identify gallery cards; they do not imply unimplemented detail pages.
- Editorial workflow: add only real, approved records to the canonical array, with unique ids and URL-safe slugs where applicable. Use approved public attribution and separate image consent for reviews; displayOrder controls review ordering, with unspecified orders last. Set featured only when explicitly selected. A later server-side Sanity adapter will validate and normalize published content into these same contracts; no Sanity package or configuration is added now.
- Preserve `src/content/certifications.ts`, `TechnicalCertification`, CertificationCard, TechnicalCertifications and the IT route/styles byte-for-byte. They already support Cisco as issuer and open technical categories; no English qualification is added to IT.
- Validate lint, route type generation, TypeScript, production build, new route responses/metadata, empty states, optional-card rendering, testimonial publication/image permission/order, date precision, links, source preservation and responsive layouts where browser access permits. All real arrays remain empty; QA fixtures stay in memory or ignored cache.
- Validation passed: lint, Next route type generation, non-incremental TypeScript, production build and whitespace checks. The initial sandboxed build could not fetch the unchanged Anybody Google Font; the network-enabled retry built all routes successfully. Production HTTP checks passed for both new routes and eleven existing page URLs, with correct new-page metadata, loaded stylesheets, seven achievement categories and explicit empty galleries. Tutor class details and two WhatsApp actions remain present, with empty evidence sections omitted. The unchanged IT section has no certification cards or KET/PET/FCE. Unknown projects and the private résumé return 404, and tutor contact data is absent from all other responses.
- In-memory rendering checks passed for future populated achievement/venture cards, absent optional fields, HTML escaping, date precision/invalid calendar dates, safe HTTPS links, published/approved/context filtering, separate image consent and stable review ordering without mutating input. No QA record or image is added to public application content. Baseline hashes confirm 76 other existing files are unchanged, including shared layout/navigation/fonts, homepage/About/IT/Projects, technical-certification files, configuration, dependencies and public assets. Reports/scripts and captured server HTML are ignored under `node_modules/.cache/phase09-qa/`.
- Responsive verification limit: source review confirms one/two/three gallery columns, existing one/two Tutor testimonial columns, wrapping metadata, flexible images and reduced-motion reveals. Browser-host access remained unavailable; the native-browser retry connected after the user resumed but was interrupted before the new-page visual review completed. Browser visual/overflow/keyboard checks are therefore unverified, not recorded as passing. No automated fallback browser or public deployment was used. Stop after Phase 09.

### Phase 10. Sanity editorial integration — code implemented; account activation pending

- The user explicitly approved Phase 10, superseding previous Sanity deferrals, and confirmed that no Sanity project exists yet. Do not invent project IDs/datasets/tokens or claim a live migration. Stop after this phase; deployment remains deferred.
- Added an embedded `/studio/[[...tool]]` using NextStudio and Sanity's built-in authentication, with a noindex setup screen until real environment values are supplied. Seven document types cover projects, achievements, IT certifications, testimonials, ventures, professional experience and technical skills. Shared approved-image and precision-preserving date fields include validation; Studio keeps standard draft/publish workflows.
- Current compatible packages: next-sanity 13.5.1, Sanity 6.25.0, @sanity/client 8.17.0; Next.js remains 16.4.6. React/React DOM move to 19.3.1 to satisfy the current Portable Text editor's peer requirement. Styled Components 6.7.0 is the Studio styling peer. Targeted same-major parser overrides remove high-severity Sanity CLI dependency findings; no broad audit fix or framework upgrade was applied.
- Added TypeGen schema/query outputs, a public-field allowlisted GROQ query, published-only server client and runtime normalization. Draft/release versions are excluded, hidden skills/experience stay absent, and testimonial publication plus separate image-consent requirements remain enforced. No read/write token enters public page props or client components.
- Existing page layouts and shared UI remain intact. Only collection data connections change for homepage featured projects, About project/skill presentations, IT collections, project gallery/detail/metadata, achievements, ventures and Tutor evidence. Static class details/contact, profile, biography/education, English qualifications and soft skills stay local.
- Local arrays/assets remain byte-identical. `SANITY_CONTENT_SOURCE=local` is the default, with no content requests; explicit `sanity` mode makes published Sanity data authoritative and never merges/restores local records when CMS entries are unpublished/deleted. An API/configuration failure is not interpreted as permission to resurrect local content.
- Next.js Cache Components use `use cache`, a portfolio tag and `cacheLife({ stale: 30, revalidate: 60, expire: 300 })`, matching the installed static-navigation constraints. Signed `/api/sanity/revalidate` events expire cached published content after propagation. New project slugs remain supported at runtime; empty CMS project collections use a reserved prerender 404 parameter rather than breaking `ensureStatic` builds.
- `cms:seed` is dry-run by default. Explicit `--write` creates only deterministic drafts for the four existing projects and 50 existing skill presentation records, preserving links, original About copy and distinct hotel metrics/evidence. It checks existing IDs/slugs, uses createIfNotExists, and uploads only approved existing project images. `cms:verify` compares published migration against the local snapshot before source cutover. Neither command has been run against a real account.
- `docs/SANITY_CMS.md` documents account/project creation, the production dataset, CORS, environment variables, read/write token separation, migration, editing all seven types, image uploads, publication/removal, webhook setup, cache timing and verification limits. `.env.example` contains no credential values; `.env.local` and private source documents remain ignored.
- Validation observed: Sanity schema extraction/TypeGen, ESLint, Next route type generation, non-incremental TypeScript, production build and whitespace checks passed. Fourteen query/normalization/migration/SSR tests passed, including rendering published fixtures through existing project/achievement/venture/certification cards and Tutor reviews, excluding drafts/versions/unapproved quotes, optional-field safety and hidden empty Tutor sections. Dry-run import reports four projects and 50 skill records without network requests/writes.
- Production HTTP checks passed for all nine existing page URLs, all four project details, `/studio` and a nested Studio URL. Unknown projects and the private résumé return 404. The setup screen is noindex; original featured project/GitHub links remain, empty galleries are minimal, and tutor-only WhatsApp links appear only on `/tutor`. Hash comparisons confirm 46 protected existing files (all content modules/assets, styles, layout/fonts/navigation, homepage composition and animation helpers) are unchanged. No server token variable names were found in public static JavaScript. QA reports/server HTML are ignored under `node_modules/.cache/phase10-qa/`.
- Remaining external verification: create/configure the real project and production dataset; check actual Studio login/CORS, import/review/publish the migration, run `cms:verify`, switch content source, and check real publication/draft isolation/update/unpublish/new-slug behavior. A reachable server origin is needed for cloud webhook delivery. Browser visual/keyboard/mobile checks with actual CMS data remain pending; source/HTTP/SSR checks are not browser verification.
- Dependency audit after targeted fixes reports 21 moderate findings (transitive CLI/tooling paths), no high or critical findings. These remain a later dependency-maintenance follow-up; broad forced downgrades are not appropriate for this phase.
- Additional production webhook checks passed using a randomly generated, temporary test-only signing secret on an isolated local server: unsigned/incorrect signatures return 401, signed draft/unsupported-type events return 400, and signed published project/certification events return 200. The unconfigured default server returns 503. No real project or token was used, no webhook was created externally, and the temporary test server was stopped.

### Phase 11. Professional Contact page — implemented

- Replace only `/contact` with the approved “LET'S CONNECT.” introduction, two direct-contact cards, four social-profile cards, a four-field form and separate Mathematics enquiry. Approved public destinations live in `src/content/contact.ts`; small CMS-independent contracts live in `src/types/contact.ts`. The new WhatsApp approval applies only to Contact in addition to the existing Tutor functionality, without changing Tutor, general profile data or metadata.
- Preserve the current Anybody typography, Allura navigation, white/ice-blue tokens and shared footer. Use route-scoped `contact.css`, existing `AnimatedReveal` and Lucide plus the existing GitHub glyph. LinkedIn/Instagram/Facebook use simple text marks because the installed Lucide package does not contain those brand icons. No new dependency is added.
- Keep the page/cards as Server Components and the form as a small Client Component. No email service dependency, delivery route or matching service environment variable is configured, so use an encoded mailto draft with the visitor's name, email, subject and message. Required fields, valid email, field limits and single-line header inputs are validated; an error summary links to labelled fields, input errors use aria-invalid/aria-describedby, and submit-only focus avoids stealing focus while correcting text. Native required/email validation remains available before hydration. Request-animation-frame gives the opening state a render opportunity without simulating network submission; exceptions show a retry path without clearing entered text. The prepared state never claims the app opened or that a message was delivered.
- All new external contact links use secure new-tab attributes; Email uses mailto. The separate class enquiry encodes the supplied paragraph-separated message to the exact approved destination. The number is absent from Contact metadata and other routes except the already approved Tutor page. Reuse the root footer once rather than adding a duplicate.
- Validation passed: ESLint, Next route type generation, incremental and non-incremental TypeScript, production build, whitespace checks and seven focused validation/URL/SSR tests. Tests check required/whitespace fields, malformed emails, length/header controls, special-character/Unicode encoding, exact approved destinations, the decoded class enquiry, unique IDs, labels and honest form copy. The build uses network permission for the unchanged Sanity-backed project routes.
- Production HTTP checks passed for Contact and thirteen other existing URLs, including Studio and all five project details. The Projects gallery still has exactly five cards; unknown project slugs and the private résumé return 404. Contact has six cards, six new secure external links (five cards plus class enquiry), one shared footer and no phone data in its head metadata. Baseline hashes confirm 110 existing files outside Contact and documentation are unchanged, including homepage/IT/Tutor/Projects, all shared layout/motion/UI, all pre-existing content/assets, CMS code/configuration, dependencies and environment values. Ignored HTTP reports/HTML are under `node_modules/.cache/contact-qa/`.
- Native Chrome visual review passed at the available desktop width (approximately 1078px), responsive 768px tablet, and 400/320px phone widths. Reviewed introduction/navigation, contact/social grids, form and Mathematics panel; required errors and invalid-email feedback display clearly, and Tab from Email visibly focuses Subject. Corrected a duplicate section/input ID found during the accessibility review, then verified the Message label and unique-ID SSR check. No clipping was observed in the reviewed views; this is not exhaustive measurement or cross-browser coverage. Shared reduced-motion behavior and Contact overrides are preserved in source; no physical-device, no-JavaScript or reduced-motion browser session was run.
- Actual OS email-handler launch and external social-account availability were not triggered/verified. Visitors need a configured mail application/handler and must review/send the draft themselves. No email or WhatsApp message was sent and no delivery service/account was introduced. Adding a service requires future explicit approval. Stop after Phase 11; do not proceed to Phase 12 or deployment.

### 6. Production readiness and Vercel — deferred

- Finish per-page SEO, canonical URLs, share assets, favicon, sitemap and robots once the domain/indexing policy is known.
- Review accessibility, keyboard/touch interactions, contrast, performance, image loading, reduced motion, public CV redaction, contact destinations, and factual accuracy.
- Run lint, route type generation, type checking, and production build; add focused route/privacy tests when implementations exist.
- Configure Vercel, environment variables, and domain only in a later deployment phase. Verify the deployed routes and CMS publication behavior.

## Verification strategy

For implementation phases, run `npm run lint`, `npx --no-install next typegen`, `npx --no-install tsc --noEmit --incremental false`, and `npm run build`; review `git diff --check` and the changed-file list. Type generation is required for the global `LayoutProps` helper even in a fresh checkout. Check desktop/mobile navigation, keyboard focus, responsive overflow, and reduced-motion behavior where preview tooling permits. Record any verification limitations; a build is not a substitute for browser or privacy review.

Keep the brief, checklist, and this plan updated as requirements are resolved. Track missing facts in the checklist rather than inventing copy.
