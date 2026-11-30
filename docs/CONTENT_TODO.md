# Content checklist

## Four-project restoration

- [x] Confirm all four Phase 07 projects and images remain in local source; preserve content and slugs without fabrication.
- [x] Reproduce hosted failure: live listing has only Test Project; four original detail paths return 404. Public dataset inventory has one published Test Project. Exact Vercel source override and private drafts remain unverified.
- [x] Make migration the default when Sanity is configured, preserving originals and deduplicating by slug. Keep explicit `sanity` as the reviewed post-migration cutover.
- [x] Prepare projects-only plan/import/verification commands. Preview proposes four drafts, no updates/deletes/publications and no changes to Test Project; authenticated preflight may reduce the create count or reveal conflicts.
- [ ] Obtain explicit approval before any production asset upload or draft creation. Configure a temporary Editor token privately, rerun authenticated inventory, and review a changed plan before writing.
- [ ] Review and explicitly publish the four projects in Studio, run `npm run cms:projects:verify`, then separately approve Projects-only CMS cutover/redeployment. Keep `SANITY_CONTENT_SOURCE=local`.
- [ ] Retest the actual production listing and all four detail URLs after approved deployment/publication. Local success does not change the existing hosted release.

## Phase 14 deployment requirements

- [x] Run the local public-visitor review: production build, lint, route types, non-incremental TypeScript, 29 regression tests, anonymous route checks, anonymous published Sanity read, representative Chrome Incognito layouts, Studio login gate on the existing development origin, and external Contact destination checks. Evidence and limits: `DEPLOYMENT.md#public-visitor-review-on-30-november-2026`.
- [ ] Resolve the published Test Project (`test-project`, description `test`) before recruiter launch: approve its public presence, replace with approved content, or explicitly unpublish it in Studio. No CMS mutation was performed by the review.
- [ ] Verify the actual stable production URL and Vercel Deployment Protection in Incognito. No hosted URL was supplied for this review; localhost success does not verify Vercel.
- [ ] Triage the fresh dependency audit's 14 moderate findings (0 high/critical), and finish LinkedIn ownership and configured email-compose checks. Details are in `DEPLOYMENT.md`; no package changes or messages were sent.

- [ ] Approve and commit the reviewed deployment-preparation changes, then explicitly approve a GitHub push. Existing remote: `minukadinsitha2005-arch/minuka-dinsitha-portfolio`; do not create a replacement repository.
- [ ] Configure Vercel with the real Sanity project/dataset, `SANITY_CONTENT_SOURCE=local`, `SANITY_PROJECTS_SOURCE=migration`, and Node 24. Supply a Viewer token only for a private dataset; never deploy the migration write token.
- [ ] Confirm the assigned production HTTPS origin, set Production `SITE_URL`, and rebuild/redeploy before enabling indexing. Leave Preview `SITE_URL` unset.
- [ ] Add exact approved Studio origins to Sanity CORS with credentials. Optionally configure the signed production webhook and matching secret; verify delivery separately.
- [ ] Perform the production route/image/metadata/Contact/CMS checks in `DEPLOYMENT.md`, complete the six-width browser sweep below, and finish factual/consent review. No deployment or cloud mutation has been performed during preparation.

## Phase 12 animation and responsive polish

- [x] Audit existing HeroEntrance, AnimatedReveal, presets and TutorHoverCard. Preserve hero composition, assets and entrance timings.
- [x] Reuse one-shot reveals with shorter phone travel/timing and skip controls already reached by keyboard focus. Add missing About/IT/certification headings and homepage featured-project reveals.
- [x] Keep hover lifts restrained and touch-aware; add project/certification focus feedback and align credential links. Preserve existing navigation interactions and reduced-motion fallbacks.
- [ ] Complete a live visual/overflow/animation review of every public route at 1920, 1440, 1024, 768, 390 and 320px. The native browser review was interrupted; source/HTTP/SSR checks must not be described as a completed browser sweep.
- The 30 November visitor review added representative opening-section checks for all eight public pages at 1440/320px, plus selected 390px menu/project/hero and narrow Contact form views. These do not complete the full-page six-width review or layout-shift/reduced-motion measurements.
- [ ] Measure browser layout shifts, verify rapid scroll/focus, dynamic reduced-motion preference changes and mobile menu interaction in the final viewport sweep. No content entries or results may be invented to populate empty collections.

## Phase 11 Contact

- [x] Use the approved heading, introduction and six exact contact destinations: Email, WhatsApp, LinkedIn, GitHub, Instagram and Facebook.
- [x] Explicit approval permits `071 310 8990` / `94713108990` on Contact only, alongside the separate Mathematics enquiry. The shared profile, layout, metadata and Tutor implementation remain unchanged.
- [x] Add required Name/Email/Subject/Message validation, email format checks, labelled errors, keyboard focus, loading/error states and an encoded mailto fallback. No email service is configured or installed; never display fake delivery success.
- [x] Preserve the supplied class-enquiry text and paragraph breaks in the encoded WhatsApp link.
- [ ] Verify the external Instagram/social accounts' availability/ownership manually; exact supplied destinations are implemented, without logging into those services or sending messages.
- [ ] Visitors need a configured email application/protocol handler for mailto. A future delivery service requires separate approval; it is not required for Phase 11.

## Phase 10 Sanity activation

- [x] Prepare embedded Studio, seven schemas, published-only typed queries, normalization, cache/revalidation endpoint, safe draft import and admin documentation in `SANITY_CMS.md`.
- [x] Preserve the four existing project records, verified GitHub links, local content/assets, public design and tutor contact boundaries.
- [ ] User: create a Sanity project and `production` dataset; configure real project ID, dataset visibility and Studio CORS origin.
- [ ] User: configure `.env.local`; keep `SANITY_CONTENT_SOURCE=local` until migration is verified. Use a server-only Viewer token only for a private dataset.
- [ ] Import existing projects/skills as drafts, review and explicitly publish them in Studio. Run `npm run cms:verify` before switching to Sanity.
- [ ] Verify real Studio login, draft isolation, publication, updates, removal and newly created project routes against the configured dataset.
- [ ] Configure a signed webhook when a reachable server origin is available; deployment remains deferred.
- [ ] Supply real approved certifications/achievements/testimonials/ventures/experience. Empty collections remain intentional; no fabricated records are seeded.

Confirmed facts are in `PROJECT_BRIEF.md` and `src/content/profile.ts`. Unchecked entries are missing or require confirmation; they are not claims about Minuka. Never generate substitute achievements, testimonials, certifications, employment, project results, or student outcomes.

## Phase 04 homepage

- [x] Reuse the two existing career cards with the supplied descriptions and Explore IT Journey / Explore Tutoring actions.
- [x] Add a fact-based About preview, Contact CTA, and current Cybersecurity undergraduate education entry.
- [x] Add a structured local project collection and an explicit empty state; show at most three entries marked `featured: true` when real content is provided.
- [x] Phase 07 supplies four real project records and selects three for the existing homepage Featured Projects grid. Status, media and links remain optional where unverified.
- [ ] In a later homepage update, apply the education facts supplied for Phase 05 About. The existing homepage preview remains unchanged in this phase; do not infer start dates or a fuller formal degree title.
- [x] Verify the refined homepage in Chrome at 1920, 1440, 1024, 768, 390, and 320px in both themes, including screenshots, overflow, portrait/name geometry, navigation, theme persistence/system preference, keyboard interactions, reduced motion, and no-JavaScript fallbacks. See HERO.md for scope and browser-coverage limits.

## Before visual implementation

- [x] Professional portrait supplied and explicitly selected for the Phase 03 hero: `public/images/minuka-portrait.png`, 3024 × 4032 transparent cutout. Preserve the file and the person's proportions. Descriptive alt text is based on the supplied image.
- [x] Approved hero introduction, identity, tagline, description, and button labels supplied in Phase 03; recorded in `src/content/home-hero.ts`.
- [x] Phase 05 About introduction supplied and stored in `src/content/about.ts`.
- [x] Phase 05 public education supplied: SLIIT, Information Technology Undergraduate, Cybersecurity, expected graduation 2029; Bandaranayake College, Gampaha, GCE Advanced Level, Physical Science Stream, 2024; GCE Ordinary Level, 2021. Homepage education is unchanged; start dates and a fuller formal degree title remain unprovided.
- [x] Extract the résumé's programming languages, web technologies, backend/data tools, ML libraries, development tools, operating systems, and AI-assisted automation skills. No proficiency ratings or years of experience are inferred.
- [ ] Confirm LinkedIn, GitHub, and Facebook destinations assembled from the supplied identifiers.
- [ ] Confirm preferred opportunity types and availability wording before adding recruitment calls to action.

## Phase 05 About

- [x] Use the supplied introduction and education, including résumé subject results. Add the résumé's Organization and Management to the six previously supplied soft skills.
- [x] Include the user-supplied British Council English qualifications KET, PET, and FCE without adding grades, dates, or credential URLs.
- [x] Read `private/resume.pdf` and replace the technical-skill empty state with source-backed groups. Keep Cybersecurity Undergraduate as the identity despite the older AI specialization in the résumé body. The app does not import or serve the PDF.
- [x] Add four résumé projects to About only, distinguishing academic group projects from the ongoing Pandamalk personal project. Preserve the homepage and shared project collection.
- [x] Add current part-time private tutoring in English and Mathematics for Grades 6–11, with Sinhala-medium and English-medium explanations. No other employment is listed; do not invent an employer or start date.
- [x] Exclude personal phone numbers and all referee details from public data, metadata, HTML and client output. Ignore `/private/` in Git; do not create a résumé download.
- [ ] Optional qualification dates, grades, and public evidence links, if selected for publication. Never publish private certificates or CV reference contacts.

## Phase 06 IT Industry

- [x] Use the approved Cybersecurity Undergraduate identity, supporting areas and exact seven technical-skill groups.
- [x] Preview the four résumé-backed academic/personal projects and retain their collaborative/ongoing descriptions. All preview cards link to `/projects` as requested.
- [x] Phase 07 implements the project gallery/detail routes. IT cards now link to the corresponding detail pages.
- [ ] Supply verified employment/internship records before populating `industryExperience`. Do not present academic projects as employment.
- [x] IT section 05 is technical-only: remove KET/PET/FCE from IT while retaining them on About. Keep `src/content/certifications.ts` empty until genuine completed credentials are supplied; planned Cisco, cybersecurity, AI, networking and cloud learning must not appear as held certificates.
- [x] Support each future credential's name, issuer, category, completion date, optional credential ID, verification URL, image and description using a reusable section/card. No CMS is configured or installed.
- [x] Update only the middle Career Interests card to AI Developer with the approved description and BrainCircuit icon. Cybersecurity and Technology Innovation are unchanged.
- [ ] Supply a separate current, redacted CV explicitly approved for publication before enabling Download CV. `careerDownloads.cv` stays null; never link `private/resume.pdf`.

## Projects — later managed through Sanity

- [x] Phase 07 publishes four typed records, a responsive gallery, individual routes, conditional GitHub buttons and back links. See `PROJECTS.md` for sources and editing instructions.
- [x] Inspect all three supplied repositories and retain collaborative attribution, particularly Stock Master's repository under dinilkojitha.
- [x] Keep the supplied hotel summary metrics distinct from the saved repository evaluation, following the user's explicit choice. No reason for their difference has been inferred.
- [ ] Supply actual application screenshots for Stock Master, Pandamalk and Real Estate Agent Finder. Minimal placeholders are used; the hotel gallery contains real source evaluation figures.
- [ ] Supply Pandamalk's confirmed technology stack, GitHub/demo URLs, architecture and any selected personal contribution details. No founder or business-traction claim is made.
- [ ] Confirm an individual contribution for Real Estate Agent Finder before adding that field. Stock Master remains limited to verified inventory CRUD; repository architecture is collaborative.
- [ ] Supply supported challenges/results for projects other than the hotel model, and any public demos. Unknown optional fields are omitted.

- [x] Four project names and summaries extracted into About content. Phase 07 adds shared-collection slugs and three supplied repository links; completion status remains omitted where unprovided.
- [x] Extract supplied project contributions and technologies. Retain collaborative attribution; no Pandamalk technology stack was supplied, so none is inferred.
- [ ] Case-study content: problem, approach, implementation, limitations, and lessons where supplied.
- [ ] Screenshots/images, publication rights, descriptive alt text, and original dimensions.
- [x] Inspect and link the three supplied public repositories. No private source files or documents are copied into public assets; demo links and Pandamalk's repository remain unprovided.
- [x] Preserve the supplied hotel metrics as a separate project summary and present the saved repository evaluation in its own labelled context. No model run was independently reproduced.
- [x] Select hotel prediction, Stock Master and Real Estate Agent Finder as the three homepage featured projects, in that order.

## Mathematics Tutor

- [x] Phase 08 confirms English Medium Mathematics for Grades 6–11 (O/L) and two years of teaching experience.

- [x] Résumé confirms English and Mathematics for Grades 6–11 and Sinhala-medium/English-medium learning environments. Curriculum, exam board and topic details remain pending.
- [x] Online and physical lessons, with individual and group class options, explicitly supplied for Phase 08.
- [x] Teaching approach: conceptual understanding, clear explanations, problem-solving, guided practice and individual learning needs.
- [x] Tutor-only WhatsApp destination and exact enquiry message explicitly approved in Phase 08. Keep the number solely in `src/content/tutor.ts`; generate encoded, secure new-tab contact links. Do not reuse it in general contact, shared layout, metadata or social sharing.
- [x] Implement the complete `/tutor` page and reusable achievement/testimonial sections. Both collections remain empty and their sections are omitted until genuine approved content is supplied. Do not add Teaching Materials.
- [ ] Public physical-class service area, without a private address.
- [ ] Availability, lesson duration and fees only if intended for public display.
- [ ] Any additional verified teaching qualifications or achievements selected for publication.
- [ ] Genuine student/parent feedback and results require evidence, permission and approved public attribution; keep consent records and private identities outside public modules.

## Achievements and certifications — later managed through Sanity

- [x] Phase 09 implements `/achievements`, seven requested categories, a reusable AchievementCard and minimal empty state. Canonical source: `src/content/achievements.ts`; Tutor milestones derive from its Teaching category. No existing qualifications are automatically republished as achievement records.
- [x] Keep the existing IT technical-certification contract, source, card and section unchanged. Cisco can be an issuer; Networking, Cybersecurity, Artificial Intelligence, Cloud Computing and other technical categories remain supported without claiming completion. KET/PET/FCE remain on About only.
- [ ] Verified titles, categories, issuer/organizer, dates at the precision actually known, and approved descriptions.
- [ ] Evidence or credential URLs and approved images, if available. Review certificates for private IDs/contacts before publication.
- [ ] Select featured items. If none are supplied, do not invent awards or certifications.

## Testimonials — later managed through Sanity

- [x] Phase 09 uses one collection in `src/content/testimonials.ts`, a reusable TestimonialCard and the existing Tutor section. Render only approved, published Tutor quotes, ordered by displayOrder. Hide the empty section and omit photographs without separate image permission.
- [ ] Exact approved quote, context (IT/tutoring/entrepreneurship), display name, and optional public role.
- [ ] Explicit permission for publication and attribution; record evidence privately, outside public content modules and page props.
- [ ] Review for student privacy and unnecessary identity details. Omit the section if no approved quotes exist.

## Entrepreneurship — later managed through Sanity

- [x] Phase 09 approves “IDEAS INTO IMPACT.” and “Exploring entrepreneurship, technology, and opportunities to build meaningful solutions.”
- [x] Implement `/entrepreneurship`, reusable VentureCard, optional venture details and minimal empty state from `src/content/ventures.ts`. No projects, including Pandamalk, are automatically promoted into ventures or founder claims.
- [ ] Actual initiative names, summaries, verified involvement, and public links, if any.
- [ ] Accurate stage for each initiative: idea, exploring, in progress, or launched. Do not imply a registered business, customers, revenue, employment, or traction without supplied evidence.
- [ ] Approved media and any supporting detail. An aspirations-only page is acceptable when no initiative is ready.

## Publication and optional features

- [ ] Final domain for canonical URLs and sitemap; no hosting configuration in this phase.
- [ ] Approved page descriptions, social-share image, and personal favicon.
- [ ] Decide whether a downloadable CV is wanted. Any public CV must use Cybersecurity as current specialization and omit reference contacts and private details; never copy a private CV directly into `public/`.
- [ ] Decide whether email/social links are sufficient or a contact form is needed later. No delivery service, analytics, or other external integration is configured now.
- [ ] Final factual, privacy, and consent review of all selected public material before launch.

Sanity project/dataset/access details and Vercel configuration are deferred integration decisions, not prerequisites for this planning phase. Keep credentials out of these documents and source control.
