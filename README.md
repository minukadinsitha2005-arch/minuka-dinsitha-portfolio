# Minuka Dinsitha — Personal Portfolio

An editorial portfolio for IT opportunities, with a prominent Mathematics Tutor path. The existing application uses permanent white/ice-blue styling, Anybody typography, an Allura signature navbar, a portrait hero and reduced-motion-aware animation.

Public pages: Home, About, IT Industry, Projects and project details, Mathematics Tutor, Achievements, Entrepreneurship and Contact. Sanity Studio is embedded at `/studio` with seven editable collections. Empty evidence collections remain intentional until approved content is supplied.

## Technology

- Next.js 16.4.6 App Router, React 19.3.1, strict TypeScript and Tailwind CSS 4.
- Motion for React, Lucide, Sanity Studio 5 and next-sanity 13.
- Published-only server queries, normalization and tagged caching.
- Node.js **24.x**, npm and the committed `package-lock.json`.
- GitHub source control and planned Vercel hosting; deployment requires approval.

## Local development

Use the existing checkout. On a fresh checkout install the locked dependencies with `npm ci`. Windows PowerShell commands are shown below; other shells can use `npm` and `npx`.

```powershell
npm.cmd ci
# Preserve existing configuration.
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
# Edit .env.local with your actual values before starting.
npm.cmd run dev
```

Visit `http://localhost:3000` and `/studio`. Never commit `.env.local` or private source documents.

```powershell
npm.cmd run lint
npx.cmd --no-install next typegen
npx.cmd --no-install tsc --noEmit --incremental false
npx.cmd --no-install tsx --test tests/cms/*.test.ts tests/contact/*.test.ts tests/seo/*.test.ts
npm.cmd run build
npm.cmd run start
```

`next typegen` creates ignored route types needed by a fresh checkout. `build` produces the production application; `start` serves that build. Build workers need access to Google Fonts and, when enabled, the configured Sanity dataset.

## Environment and content sources

See [the complete environment table and Vercel runbook](docs/DEPLOYMENT.md). `.env.example` contains variable names and blank credential fields.

- `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`: actual configuration for Studio and CMS reads.
- `SANITY_CONTENT_SOURCE=local`: preserve current homepage/About/IT and other local collections.
- `SANITY_PROJECTS_SOURCE=migration`: retain four local projects and add published CMS projects, deduplicated by slug with CMS precedence.
- `SITE_URL`: confirmed production HTTPS origin for canonical URLs, robots and sitemap. Leave unset locally and in Preview to keep those builds noindex.
- `SANITY_API_READ_TOKEN`: server-only Viewer token, required only for a private dataset.
- `SANITY_REVALIDATE_SECRET`: optional server-only secret matching a signed Sanity webhook.
- `SANITY_API_WRITE_TOKEN`: local migration tool only; **never configure it on Vercel**.

Do not switch to CMS-only sources until the originals are migrated and verified. In migration mode, unpublishing a matching CMS record can reveal its preserved local original; CMS-only projects disappear when unpublished. See [Sanity administration](docs/SANITY_CMS.md).

Contact validates a message and prepares a `mailto:` draft in the visitor's email application. It has no email-delivery backend or delivery-success claim. WhatsApp actions open the approved destinations; testing must not send messages.

## Structure

```text
src/app/                 Routes, metadata, robots/sitemap, Studio and webhook
src/components/          Shared layout, sections, UI and small client boundaries
src/content/             Approved local copy and collection snapshots
src/types/               CMS-independent public contracts
src/lib/content/         Server adapters and explicit project migration mode
src/sanity/              Schemas, queries, normalization and generated types
public/images/           Approved portraits and project evidence images
scripts/cms/             Migration dry run, explicit import and verification
scripts/qa/              Local production HTTP checks
tests/                   CMS, Contact and SEO regression tests
docs/                    Brief, plan, content checklist and deployment guides
private/                 Ignored source documents; never public assets
```

## GitHub and Vercel

Existing origin: `https://github.com/minukadinsitha2005-arch/minuka-dinsitha-portfolio.git`, branch `main`. Reuse it. Review and commit selected changes, and push **only after approval**. Do not force-push or initialize a replacement repository. [The runbook](docs/DEPLOYMENT.md#github-review-and-update) includes the review/push sequence and remote-connection alternatives.

After separate deployment approval, import that GitHub repository into Vercel with the **Next.js** preset, root `.`, Node **24.x**, install command `npm ci`, build command `npm run build`, and automatic framework output settings. Configure environment variables before building. Use the Next.js server integration for dynamic routes, image optimization and webhooks; no static export or `vercel.json` override is needed.

Follow [the manual deployment process](docs/DEPLOYMENT.md#manual-vercel-deployment-after-approval) for Sanity CORS, indexing, production checks and a future custom domain. No deployment URL or domain is assumed to exist.

Environment files other than `.env.example`, private documents, dependencies, build output and `.vercel` state are ignored. Never copy the private résumé, referee details or consent evidence into `public/`, source content or CMS records.

## Documentation

- [Brief](docs/PROJECT_BRIEF.md), [development plan](docs/DEVELOPMENT_PLAN.md) and [content / launch checklist](docs/CONTENT_TODO.md).
- [Sanity CMS](docs/SANITY_CMS.md), [project provenance](docs/PROJECTS.md) and [Contact flicker investigation](docs/CONTACT_FLICKER_FIX.md).
- [Deployment preparation, validation results and remaining limits](docs/DEPLOYMENT.md).
- [Public visitor review, Incognito instructions and post-deployment checklist](docs/DEPLOYMENT.md#public-visitor-review-on-30-november-2026).
