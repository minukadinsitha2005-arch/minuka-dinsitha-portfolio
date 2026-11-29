# Sanity CMS — Phase 10

The portfolio keeps its existing design and local content. `/studio` is the embedded Sanity editor; it uses Sanity's own login and project membership. The seven document types are Projects, Achievements, IT Certifications, Testimonials, Entrepreneurship Ventures, Professional Experience, and Technical Skills.

**Current setup:** Studio and server queries use the same configured project and `production` dataset. The published **Test Project** has type `project` and slug `test-project`. The user explicitly selected `SANITY_PROJECTS_SOURCE=migration` so `/projects` and its detail routes show the four preserved local projects plus published CMS projects. Other pages retain their existing `SANITY_CONTENT_SOURCE` behavior. No cloud records were created or changed by the fix. Website deployment remains Phase 14.

## Projects data source and the missing published project fix

The original issue was an unset `SANITY_CONTENT_SOURCE`: the shared provider defaults to local content, so Studio publication could not affect the gallery. The project schema/query type, actual published slug and production dataset were correct. This was a source-selection issue rather than a stale Sanity CDN response.

`/projects`, its detail lookup and generated metadata now use `src/lib/content/projects.ts`. This provider reads published Sanity content independently of the other pages, using the existing `getPublishedClient`, typed GROQ query, normalization and ProjectCard/detail layouts. It excludes draft/release records and safely normalizes missing technologies/media/links. `src/sanity/env.ts` also exports the compatibility names expected by the CLI-generated client/image helpers, all pointing to the same configured project/dataset.

- `SANITY_PROJECTS_SOURCE=migration`: explicitly selected by the user. Show the four originals plus published CMS records, one card per slug. A matching published CMS record takes precedence. The local arrays and original GitHub links remain intact. This is not an API-error fallback: failed requests propagate instead of masquerading as an empty CMS.
- `SANITY_PROJECTS_SOURCE=sanity`: after migration verification, show only published CMS records. Unpublishing/removing any project is then authoritative; local records are never restored.
- `SANITY_PROJECTS_SOURCE=local`: deliberate local-only rollback. With no override, configured Studio environments default to Sanity, and unconfigured checkouts default to local content.

During **migration** the four originals are still local content. Unpublishing a CMS version of an original slug reveals the retained local original; unpublishing a CMS-only project removes it. Complete and verify migration, then choose **sanity** to manage removal of all projects exclusively in Studio. No records are automatically imported by the gallery.

Only the Projects routes use this override. The homepage featured grid, About, IT and Tutor keep their existing provider and design. Project cache settings are `stale: 30`, `revalidate: 1`, `expire: 300` seconds, compatible with the installed Next.js static navigation requirements and real HTTP 404s. After one second, the next request starts a server refresh; refresh again once it completes to see a new publication. Existing browser navigations may retain data for 30 seconds. The signed webhook described below also expires this cache immediately on the server. No webhook secret is currently configured, so timed refresh is active; no source edits are required for future publications.

Observed fix validation: the real published document was read from the production dataset with perspective `published`; its `_type` is `project` and slug is `test-project`. Development (`localhost:3000`) and a temporary production preview both returned exactly five unique gallery cards and HTTP 200 for all five detail URLs, Studio and the other existing pages. Unknown project URLs and the private résumé returned 404. Original GitHub links were checked in rendered gallery HTML. Nineteen CMS tests passed, including explicit migration deduplication, future publications, draft/release exclusion and optional-field rendering. Lint, route types, incremental/non-incremental TypeScript and production build passed. The first build found the CLI-helper environment export mismatch; after fixing it, sandboxed prerendering was blocked from Sanity by EACCES, and the network-enabled build passed. Hash checks confirm 76 protected files are unchanged, including public assets, all local content, UI/layout/motion/styles, homepage/IT/Tutor pages, Studio config and dependencies. Checks used HTTP/server HTML rather than browser visual automation; no actual cloud drafts were created for testing. Reports are ignored under `node_modules/.cache/phase10-project-fix/`.

## 1. Create your project and production dataset

1. Open [Sanity Manage](https://www.sanity.io/manage) and sign in or create your account.
2. Choose **Create project**. Give it a recognizable name, such as **Minuka Dinsitha Portfolio**, and choose your own organization and plan. The project name is a label, not your project ID.
3. Open the project's settings and copy its **Project ID**.
4. In **Datasets**, create a dataset named **production** if it does not already exist.
5. Choose dataset visibility. **Public** is the simplest choice for this public portfolio: published content and published asset URLs are readable. Draft documents still require authentication. **Private** requires a server-side Viewer token for the website. Neither choice is a place to store private résumés, referee contacts, students' private identities, or consent evidence. Uploaded asset URLs should be treated as public media.
6. Under **API → CORS origins**, add the exact development origin, normally `http://localhost:3000`, and enable **Allow credentials** for that Studio origin. If you use another port, add its exact origin. Do not use a wildcard. Add your real production origin when deployment is separately approved.
7. Confirm your account has an editing role in this project. Invite any other editor through Sanity's member management, not through a custom application login.

Sanity may adjust dashboard labels. Use its [project and dataset documentation](https://www.sanity.io/docs/platform-management) if a setting has moved.

## 2. Configure the existing Next.js project

Use Node.js **22.12 or later** (this integration was developed with Node 24). The installed package lock pins the tested dependency graph. Next.js stays at 16.4.6; React/React DOM were patched from 19.3.0 to 19.3.1 for the current Sanity editor peer requirement.

1. Copy the committed `.env.example` to `.env.local` in the repository root. `.env.local` is ignored by Git.
2. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` to the actual project ID you copied.
3. Set `NEXT_PUBLIC_SANITY_DATASET=production`.
4. Leave `SANITY_CONTENT_SOURCE=local` for now. This preserves all current public content while you prepare and verify migration.
5. For a **public** dataset, leave `SANITY_API_READ_TOKEN` empty. For a **private** dataset, create a dedicated Viewer API token under the project's API settings and put it in `SANITY_API_READ_TOKEN`.
6. Leave the write token empty until the migration step. Tokens must never use a `NEXT_PUBLIC_` name or be pasted into documentation/chat/source code.
7. Restart the existing development server with `npm run dev`, then visit `http://localhost:3000/studio`.
8. Sign in through Sanity's built-in login. You should see the seven content types. If login fails, check the project ID, membership, CORS origin, credentials setting, and actual development port.

The Studio provides its own editing interface within the existing application shell. The public navbar, fonts, portrait, hero, colors, animations, route layouts and tutor-only WhatsApp settings are preserved. General profile, hero/About biography/education, English qualifications, soft skills and tutor class/contact copy remain approved local content; Phase 10 makes the seven requested collections editable.

## 3. Import the current projects and skills safely

Do not manually recreate the four existing projects. The importer preserves their original slugs, three GitHub links, collaborative attribution, verified descriptions, project years, ordered featured selection and hotel evidence images. It retains the supplied hotel summary separately from the saved repository results. Existing About project copy is stored on those same four project records as an optional presentation field.

1. In Sanity's API settings, create a **temporary Editor token** for this migration.
2. Put it in `.env.local` as `SANITY_API_WRITE_TOKEN`. Do not use it as the website's read token.
3. Run `npm run cms:seed` to preview the migration. The default is a dry run: no network requests, uploads or document writes.
4. Run `npm run cms:seed -- --write` to import. This explicitly uploads only the three existing approved project PNGs and creates **four project drafts plus 50 skill presentation drafts**. No certification, testimonial, achievement, venture or experience is fabricated. IT and About retain their distinct approved skill groupings.
5. Open `/studio`, review the imported project facts, media, public attribution, GitHub links and skill records. Nothing is published by the importer.
6. Publish the reviewed projects and skill records using Studio's **Publish** action. Use the document list's bulk actions if offered and review the selection carefully.
7. Run `npm run cms:verify`. This reads the **published** perspective and checks that all four projects, original slugs/links, evidence dimensions/captions, About presentation and skill groupings match the local baseline. It also detects duplicate published project slugs. If a check fails, review the affected entries and rerun it before switching sources.
8. Remove/revoke the temporary Editor token when migration is complete. The normal website never uses it.

The importer uses stable draft IDs and `createIfNotExists`, skips existing imported draft/published records, refuses conflicting project slugs, and never overwrites or publishes an existing document. Reruns are safe while migrating; do not run it as ongoing synchronization or after intentionally removing imported records. It could recreate a missing original as a draft, which must still be explicitly published. Local source files and assets remain intact.

## 4. Activate Sanity as the public content source

After `npm run cms:verify` succeeds:

1. Set `SANITY_CONTENT_SOURCE=sanity` in `.env.local`.
2. Restart the development server. For a production server, rebuild with the real environment values, then restart: `NEXT_PUBLIC_` values are baked into the Studio bundle, and rebuilding also replaces the original local prerender snapshot. Routine content edits after this initial cutover do not need a rebuild.
3. Check `/`, `/about`, `/it`, `/projects`, each of the four existing project detail URLs, `/achievements`, `/entrepreneurship`, and `/tutor`.
4. Confirm the current projects and skills appear once, with their existing links and layouts. Certification/achievement/venture galleries should stay honestly empty until approved content is published. Tutor evidence sections remain hidden when empty.

Source selection is explicit. In **local** mode the website makes no Sanity content requests. In **sanity** mode it uses published Sanity records only: it does not combine them with local arrays or silently fall back when a collection is empty. This prevents duplicates and prevents removed/unpublished content reappearing from source files. Missing required Sanity configuration or a failed initial CMS request is reported as a configuration/service error rather than silently restoring deleted content. Existing cached data can survive an API outage under Next.js cache behavior.

For a deliberate pre-launch rollback, set `SANITY_CONTENT_SOURCE=local` and restart/rebuild. This restores the original snapshot, including entries you may have subsequently removed from Sanity; it is not an automatic outage fallback.

## 5. Editing through Studio

### Add a project and upload screenshots

1. Open **Projects → Create**.
2. Enter title, generate a unique lowercase/hyphenated slug, description, category, confirmed project type, and year.
3. Add verified technologies, optional status, problem, solution, your contribution, challenges and results. Preserve academic group attribution. Do not claim an unverified founder role or results.
4. Upload a **Card image** and/or images under **Project images**. Give each uploaded image meaningful alternative text; add a caption when it supplies useful context. Only approved public media belongs here.
5. Enter genuine HTTPS GitHub/demo links; omit missing links. Select **Featured** if the project should be eligible for the existing homepage grid. The first three featured projects in display order appear there.
6. Save/review the draft, then click **Publish**. A new `/projects/<slug>` route becomes available without source changes or rebuilding the website. Keep an existing slug unchanged to preserve its URL.

### Add a Cisco or other IT certificate

1. Open **IT Certifications → Create**.
2. Enter the actual certificate name, organization (for example Cisco only if it issued the credential), and completed date.
3. Choose Cybersecurity, Networking, Artificial Intelligence, Cloud, Software Development, or Other IT Qualifications.
4. Optionally add a public credential ID, HTTPS verification URL, description and redacted certificate image with alt text.
5. Review and **Publish**. It appears in the existing IT certification section. A draft, planned course or future completion date is not a completed public credential. KET/PET/FCE remain on About.

### Add an achievement

Open **Achievements**, enter the verified title, unique slug, description and category. Add only the date precision you actually know: year, optional month, optional day. Evidence links/images are optional. Publish when ready. **Teaching** entries also populate the existing Tutor milestones automatically; no duplicate Tutor entry is needed.

### Add a testimonial

Enter only the exact approved quote, approved public name (or approved anonymous label), optional public role, context, known date, and display order. Confirm explicit publication/attribution permission and enable **Approved for public display**. Upload a photograph only with separate explicit image permission and confirm the separate photograph permission field. Then click **Publish**. Public Tutor reviews additionally require context **Tutor**. IT/Entrepreneurship quotes are stored for their context; this phase does not add new review sections to those page layouts. The order is ascending, with stable ties. Keep real consent evidence and private student identities outside public data and the CMS.

### Add a venture

Open **Entrepreneurship Ventures**, enter the actual venture name, unique slug and description, and optionally verified role, year, stage, website, technologies and approved media. Stage can be idea, exploring, in progress or launched. Publish only supported claims. Existing portfolio projects are not automatically ventures.

### Edit skills and professional experience

**Technical Skills:** edit the name, page (IT Industry or About), category heading, category order and display order. Visibility must be on and the document must be published. The two pages' original groupings are deliberately preserved as page-specific presentation records. If a skill is listed on both pages, edit both relevant records. Do not infer proficiency or years of experience.

**Professional Experience:** enter role, organization, start date, optional end date or current-position switch, responsibilities, visibility and display order. Publish only actual approved employment/internships. Entries appear in the existing IT professional journey layout. Academic projects are not employment. The separate approved private-tutoring summary on About is preserved.

### Edit, publish and remove information

- Select an existing entry to edit it. Autosave updates its **draft**; the currently published version remains public until you click **Publish**.
- New entries stay private drafts until **Publish**. This integration has no public Draft Mode or preview token endpoint.
- Use **Unpublish** to remove an entry from the website while keeping it available in Studio. For skills/experience, switch visibility off and **Publish** that change to hide the published record.
- For testimonials, revoke the public-display approval and **Publish**, or **Unpublish** the document. Remove a photograph and republish if its permission changes.
- Use Studio's document menu to **Delete** obsolete records after checking whether you want to retain their history. Deleting or unpublishing the last record leaves an empty gallery; it does not restore local data in Sanity mode.
- New projects and removed/renamed slugs update through the cached collection. Unknown project slugs return 404. Renaming a slug does not automatically create a redirect; preserve published slugs where possible.

## 6. Caching and signed revalidation

The server uses `perspective: "published"`, explicit draft/release exclusion, an allowlisted GROQ projection, TypeGen, runtime normalization and the current Next.js `use cache` API. Sanity's API CDN is bypassed so revalidation reads the latest Content Lake state. No server token is passed to a Client Component.

The collection cache has `stale: 30`, `revalidate: 60`, `expire: 300` seconds. These values support this installed Next.js version's static navigation requirements. Without a webhook, a request after 60 seconds starts a background refresh; this is not a promise that every change is visible exactly 60 seconds after publishing. Existing browser navigation caches may retain content for 30 seconds. Refresh a page to check a publication.

For on-demand updates once your server has a reachable HTTPS URL:

1. Generate a long random secret locally, for example `node -e "process.stdout.write(require('node:crypto').randomBytes(32).toString('hex'))"`. Keep the output private.
2. Set `SANITY_REVALIDATE_SECRET` to that value in the server environment and restart.
3. In Sanity **API → Webhooks**, create a webhook targeting `https://<your-real-origin>/api/sanity/revalidate`, method **POST**, for the `production` dataset.
4. Enable **create**, **update**, and **delete** events. Keep draft and version events disabled. Use this filter:

```groq
_type in ["project", "achievement", "technicalCertification", "testimonial", "venture", "professionalExperience", "technicalSkill"]
&& !(_id in path("drafts.**")) && !(_id in path("versions.**"))
```

5. Use projection `{_id, _type}`. Set the webhook's **Secret** to the same private value as `SANITY_REVALIDATE_SECRET`.
6. Publish or unpublish real approved content and check Sanity's webhook delivery log. A valid event returns HTTP 200; a missing server secret returns 503, an invalid signature 401, and unsupported events 400.

The endpoint verifies the signature with the official `next-sanity/webhook` helper, waits for Content Lake propagation, then expires the portfolio cache using `revalidateTag(tag, { expire: 0 })`. It never takes a URL/tag/token from untrusted query parameters. The next request fetches fresh published records. A running local server cannot receive cloud webhooks at `localhost`; time-based refresh works during local setup. No tunnel or hosting service has been configured by this phase.

## 7. Developer checks and setup verification

```text
npm run cms:typegen
npm run lint
npx --no-install next typegen
npx --no-install tsc --noEmit --incremental false
npm run test:cms
npm run build
```

Commit the generated `src/sanity/schema.json` and `src/sanity/sanity.types.ts` with the schema/query changes when you choose to commit. Regenerate them using `cms:typegen`; do not hand-edit generated types. Sanity configuration and schemas do not need credentials for offline extraction/type generation. No schema deployment is required for embedded Studio editing.

Before considering the live setup verified, check:

- Studio login with your real project, CORS origin and editor account.
- Imported projects/skills match via `cms:verify` before enabling Sanity mode.
- Add a private test draft in Studio: it must be absent from all public pages and its project URL must return 404.
- Publish a real approved entry and confirm it appears in the right existing section. Publish an edit and confirm it updates; unpublish/remove it and confirm it disappears.
- Confirm a published project's subsequent draft edits remain hidden until republished.
- Confirm an unapproved testimonial and a photo without separate permission stay absent.
- Confirm new project URLs work without rebuilding, and old unknown/deleted URLs return 404 after revalidation.
- Check desktop/mobile layouts, keyboard access, empty collections and optional image/link handling after adding your actual content.

No real account migration, login, publication or webhook delivery can be verified until you create the project and configure its environment. See `docs/DEVELOPMENT_PLAN.md` for observed local validation results and remaining setup work.

## Official references

- [Embed Studio in Next.js](https://www.sanity.io/docs/nextjs/embedding-sanity-studio-in-nextjs)
- [Configure the Sanity client](https://www.sanity.io/docs/nextjs/configure-sanity-client-nextjs)
- [Sanity TypeGen](https://www.sanity.io/docs/apis-and-sdks/sanity-typegen)
- [Published and draft perspectives](https://www.sanity.io/docs/content-lake/perspectives)
- [Caching and revalidation](https://www.sanity.io/docs/nextjs/caching-and-revalidation-in-nextjs)
- [Validate Sanity webhooks](https://www.sanity.io/docs/nextjs/validating-sanity-webhooks-nextjs)
