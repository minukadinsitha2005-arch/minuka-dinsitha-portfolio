# Phase 14 — GitHub and Vercel preparation

Prepared on 30 November 2026 for the existing application. This is a manual runbook: no repository was created/replaced, no commit/push or deployment was performed, and no cloud settings, CMS records or domains were changed. The user's Phase 14 request supersedes older phase stops only for preparation.

## Public visitor review on 30 November 2026

The current checkout builds successfully and its local production server is accessible anonymously. Public launch is **not signed off**: no hosted URL was supplied, Vercel account settings were not inspected, and the complete six-width motion/layout review remains open. All browser production checks below used `http://localhost:3100`; localhost is accessible on this computer and is not an Internet deployment.

| Review item | Observed result |
| --- | --- |
| Build and code checks | ESLint, `next typegen`, `tsc --noEmit --incremental false`, production build and all 29 existing CMS/Contact/SEO tests passed. Build generated all 22 entries. |
| Anonymous public access | No cookies, bearer tokens or login supplied to HTTP checks. Eight public pages and all five current project details returned 200. Internal links/fragments, unknown project 404s, private/env 404s, metadata and security-header assertions passed. |
| Published Sanity access | A direct anonymous API query returned 200 and the published `test-project`. No server read/write token is set. Its gallery card and detail page are visible in production HTML and Chrome Incognito. |
| Content source boundary | Projects use `migration`, preserving four local originals plus published CMS records with slug deduplication. General content defaults to `local`; publishing other collection types does not activate them on public pages. Preserve this approved selection. |
| Studio editing | Chrome Incognito on the existing development origin `http://localhost:3000/studio` shows **Choose login provider**, with Google, GitHub and email/password. No editor is exposed while logged out. Production-build `/studio` on port 3100 instead shows **Connect this studio to your project**. The final hosted origin still needs Sanity connection/CORS and authenticated-editor verification. |
| Desktop and mobile | Native Chrome Incognito visually reviewed the opening sections of all eight public pages at emulated 1440 and 320px. Additional checks covered the settled home hero, desktop career/project grids and social cards, 390px homepage/menu/Projects navigation/project cards/CMS detail, and the 320px Contact cards, form controls and required-field errors. No obvious clipping was seen in these reviewed views. This is a representative review, not a full-page overflow measurement or completed six-width sweep. |
| Production browser diagnostics | Reviewed public-page Console views showed unused stylesheet-preload warnings. No public-page JavaScript error was observed in those views. Core Web Vitals, layout shifts, rapid focus/scroll and dynamic reduced-motion changes were not measured. |
| Images | Optimized portrait and three hotel evidence image requests returned 200 with image content types. The current CMS Test Project has no image, so a real CMS-image optimization request remains untested. |
| Repository privacy | `.env.local`, `private/resume.pdf` and `.vercel/project.json` match ignore rules. No `.env.local`/`private/` paths are tracked or found in the inspected local Git history. No local `.vercel/project.json` exists; this does not prove no remote Vercel project exists. |
| Vercel protection | Unverified without the actual project/production URL. Local anonymous access cannot establish Vercel access policy. |

### Contact link results

Read-only requests followed the actual rendered Contact/Tutor destinations; no email, WhatsApp message, account signup or CMS mutation was sent.

| Channel | Result and limit |
| --- | --- |
| Email | Correct `mailto:minuka.dinsitha2005@gmail.com`. Clicking the link invoked the OS handler and opened a Brave profile picker; no compose window or delivery was confirmed. The picker was closed without selecting a profile. |
| WhatsApp | Direct Contact link and both distinct Contact/Tutor enquiry messages returned 200 after redirecting to WhatsApp with the correct approved number and encoded text. A response does not establish recipient ownership or delivery. |
| GitHub | HTTP 200; returned profile title identifies `minukadinsitha2005-arch (Minuka Dinsitha)`. |
| Instagram | HTTP 200; returned title identifies Minuka Dinsitha / `minuk_a__din`. |
| Facebook | HTTP 200; returned title identifies Minuka Dinsitha. |
| LinkedIn | Automated requests returned LinkedIn's 999 response. Real Chrome Incognito navigation reached LinkedIn's join/sign-in wall, retaining the intended profile as the redirect destination. Profile availability/ownership behind that wall remains unverified. |

The Contact form remains an email-draft helper, with no delivery backend. The browser test confirmed all four required-field errors and readable mobile controls; existing tests verify invalid-email handling and message encoding. Visitors must have a working email handler and review/send their own draft.

### Launch gates and follow-ups

- **Hosted access:** supply and anonymously test the stable production URL and inspect Vercel Project Settings → Deployment Protection before sharing with recruiters. Do not use a signed bypass/share link as evidence of public access.
- **Production identity:** `SITE_URL` is currently unset. The verified build intentionally has noindex metadata, disallowed crawling and an empty sitemap. Set the actual stable Production HTTPS origin and redeploy before enabling discovery; leave Preview unset.
- **Studio origin:** connect the final origin in Sanity, add its exact credential-enabled CORS origin, then verify the logged-out login gate and authorized editor access there. No cloud settings were changed during review.
- **Editorial decision:** published **Test Project** currently has the description **test** and is publicly included by migration mode. Replace it with approved real content or explicitly unpublish it in Studio before recruiter launch unless its public presence is intentional. No record was changed during this review.
- **Responsive and motion review:** complete all routes/details at 1920, 1440, 1024, 768, 390 and 320px, including full-page overflow, keyboard focus, reduced motion and layout stability. The representative checks above do not complete Phase 12.
- **Dependency maintenance:** fresh `npm audit --omit=dev` reports **14 moderate, 0 high, 0 critical** findings. The two underlying advisories are [minimatch amplification](https://github.com/advisories/GHSA-g3hv-75wg-m249) (`@oclif/core` → minimatch 10.2.6) and [uuid buffer bounds](https://github.com/advisories/GHSA-w5hq-g745-h8pq) (`typeid-js` → uuid 10.0.0), propagated through Sanity CLI packages. These are dependency-tree findings, not 14 independently demonstrated public-site exploits. Review compatible fixes and deployed reachability; no package fix, downgrade or risk acceptance was applied.
- **External services:** verify LinkedIn ownership manually and test Email on a device with a configured handler. Social HTTP success is not proof of ownership. Optional webhook delivery and live publish/update/unpublish propagation still require hosted verification.

### Vercel protection and Incognito testing

Open the intended Vercel project → **Settings → Deployment Protection** and inspect the effective scope for the exact domain you will share. Current [Vercel documentation](https://vercel.com/docs/deployment-protection) says **Standard Protection** protects deployments except production domains; **All Deployments** also protects production domains. A generated per-deployment URL can be gated even when the stable production domain is public. Check password/IP/firewall restrictions too. Review any intended change yourself; this review did not alter security settings.

1. Close all existing Incognito windows to end their shared session. In Chrome on Windows press **Ctrl+Shift+N**, or choose **⋮ → New Incognito window**. See [Chrome Incognito instructions](https://support.google.com/chrome/answer/95464).
2. Paste the stable production URL exactly as a recruiter would receive it, without bypass query parameters. Do not sign in to Vercel or Sanity in that window and do not use a protection-bypass link.
3. Visit all eight public pages and follow every project detail link. Refresh a detail URL directly and use Back/Forward. Public pages should load without a Vercel access request or password screen.
4. Confirm the expected published CMS project is present once. Draft changes should stay private; use separately approved editorial changes to verify publishing/unpublishing. In migration mode, unpublishing a CMS override reveals its preserved local original.
5. Open `/studio`. A login screen for editors is expected; anonymous editing is not. Sign into Studio only in a separate normal session when checking authorized editor access. Sanity requires authentication and suitable permissions for writes; see [Sanity authentication](https://www.sanity.io/docs/content-lake/http-auth).
6. Check navigation, cards, images and Contact on desktop and a real phone, preferably using mobile data as a separate network. Test contact destinations without sending messages. Third-party social sites may request their own login.

Incognito separates browser session data; it does not deploy localhost, bypass access controls or prove reachability from every network. You can use the same process with `http://localhost:3100` for local production checks while `npm.cmd run start -- --port 3100` is running, but a recruiter cannot use your localhost URL.

### Post-deployment sign-off checklist

- [ ] Record the stable production HTTPS URL, approved commit and deployment. Confirm Node 24, successful build and no failing runtime requests in Vercel logs.
- [ ] Confirm anonymous access to all eight public routes and every current project detail using a clean Incognito session and a phone on another network. Check direct refresh, navigation and 404s.
- [ ] Verify the effective Vercel protection rules for the shared production domain. Retain intended Preview protection; no public bypass token should be needed.
- [ ] Confirm Production environment values preserve `local` / `migration`; never deploy the write token. Rebuild after environment changes.
- [ ] Set real Production `SITE_URL`, redeploy, and verify canonicals/Open Graph, `/robots.txt`, and a nonempty `/sitemap.xml`. Preview and Studio remain noindex.
- [ ] Verify expected published CMS content, draft isolation and approved update/new-slug/unpublish behavior after cache refresh. Resolve the Test Project editorial decision.
- [ ] Connect production Studio/CORS and verify anonymous login gate, authorized editor permissions and logout. Do not treat a setup screen as a successful login check.
- [ ] Check portrait, project evidence and any approved CMS images through Next image optimization.
- [ ] Finish the six-width full-page, keyboard/menu, motion/reduced-motion and layout-shift review; test a physical phone and another browser engine.
- [ ] Check all six Contact channels and both class-enquiry texts. Verify a real email draft/recipient on a configured device; any delivery test requires a separately authorized send.
- [ ] Confirm private/env URLs return 404; review content facts, testimonial/photo consent and the dependency findings before sharing.
- [ ] If enabled, verify signed webhook delivery and its rejection of invalid requests against the final domain. Check logs and rollback controls.

Use the existing [manual Vercel steps](#manual-vercel-deployment-after-approval) and [environment table](#environment-guide) below. No push, deployment, security-setting change or content publication is performed by this checklist.

## Repository and build review

- Branch: `main`. Origin: `https://github.com/minukadinsitha2005-arch/minuka-dinsitha-portfolio.git`.
- Earlier changes were present initially. During inspection commit `e6b5af1` (`updated phse 13`) appeared and the tree became clean. That commit is the preparation baseline; it was not created by this task.
- `package.json` and its lockfile select Node `24.x`, matching local Node 24.21.0. No dependency version changed or package was installed.
- Preserve `cacheComponents`, `partialPrefetching`, the Tailwind Turbopack loader, security headers and project-scoped Sanity image allowlist in `next.config.ts`.
- Use Vercel's Next.js integration with automatic output settings. No static export, custom server, SPA rewrite or `vercel.json` is required.
- `.gitignore` already excludes `.env*` except `.env.example`, `/private/`, `.next`, `node_modules`, `.vercel`, PEM files and TypeScript build info. Ignore rules do not remove already tracked files. Tracked-path/local-history review found no `.env.local` or `private/` documents.
- Portraits and three project evidence PNGs are tracked under `public/images/`. Paths are case-sensitive on Vercel. Local imports and Sanity image configuration remain unchanged.

## Environment guide

Enter values in Vercel Project Settings → Environment Variables or the import form. Local `.env.local` is not transferred automatically. Never upload it or give a secret a `NEXT_PUBLIC_` name.

| Variable | Production | Preview / Development | Exposure |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Actual existing project ID; required for Studio and CMS-backed projects | Same approved project or an explicitly prepared test project | Public, baked into Studio bundle |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` for the existing setup; confirm it exists | Approved dataset with its own content/access | Public, baked into Studio bundle |
| `SANITY_CONTENT_SOURCE` | Explicitly `local` to preserve non-project collections | `local` | Server only |
| `SANITY_PROJECTS_SOURCE` | Explicitly `migration` to retain originals plus published CMS projects | `migration` when CMS is configured | Server only |
| `SITE_URL` | Confirmed stable public HTTPS origin, no path/port/query/credentials | Leave unset; do not inherit Production value | Server setting; generated URLs are public |
| `SANITY_API_READ_TOKEN` | Omit for public dataset; dedicated Viewer token for private dataset | Only if selected dataset is private | Secret, server only |
| `SANITY_REVALIDATE_SECRET` | Optional until signed webhook setup; privately generate your own matching value | Omit unless intentionally testing a separate webhook | Secret, server only |
| `SANITY_API_WRITE_TOKEN` | **Never add to Vercel**; not used to build/serve the app | Explicit local migration only; revoke after migration | Secret, local administration only |

Observed locally: real project ID and `production` dataset configured, Projects in `migration`, general source unset (defaults to `local`). `SITE_URL`, read/write tokens and webhook secret are unset. This does not establish Vercel configuration or the dataset's access policy.

The example uses migration mode and needs real CMS configuration. For an intentional offline/local-only run, explicitly set **both** sources to `local`; Studio shows setup guidance if public configuration is absent. This changes the project set and is not the approved production source choice.

Changing environment values requires a new Vercel deployment. Public Sanity values are build-time inputs; source selections and metadata also affect prerendered pages. Do not rely on runtime-only changes to an existing build.

### Origin and indexing

With `SITE_URL` unset, pages are noindex, robots disallows crawling and the sitemap is empty. Keep Preview unset. Production needs the actual stable HTTPS origin for canonicals, Open Graph URLs and an indexable sitemap. Never use the synthetic QA origin `https://portfolio.example` as the site identity.

If the production domain is unknown before the first approved deployment, leave `SITE_URL` unset for that noindex build. Copy the stable project production domain actually assigned by Vercel, set Production `SITE_URL`, and redeploy. Do not use a per-deployment hash URL as the canonical origin. Retest metadata, `/robots.txt` and `/sitemap.xml` before public launch.

## Sanity production requirements

1. Reuse the existing project/dataset; confirm read access and editor membership in Sanity Manage. Do not seed, duplicate or republish data just to deploy. Public published reads need no token; private reads need a server-only Viewer token at build time and runtime.
2. Keep `SANITY_CONTENT_SOURCE=local` and `SANITY_PROJECTS_SOURCE=migration`. Homepage featured projects, About/IT and evidence sections retain their existing local source. Do not switch to `sanity` until originals are migrated/reviewed and `cms:verify` passes.
3. Migration mode preserves four originals, lets published CMS records override matching slugs, and adds CMS-only records once. Unpublishing an override restores its local original; unpublishing a CMS-only project removes it. Preserve existing slugs. Full cutover is a separate decision.
4. For `/studio`, add the exact assigned production **origin**, without `/studio`, to Sanity API → CORS origins with credentials enabled. Add exact approved Preview origins only if editing there is needed. Never allow `https://*.vercel.app` with credentials. Server-side reads do not depend on browser CORS.
5. Builds fetch published projects and download Anybody/Allura fonts. Missing configuration, inaccessible datasets, invalid tokens or network failures can fail builds; do not conceal these through automatic local fallback.
6. Published queries exclude drafts/releases and enforce testimonial/photo consent. Only approved public media belongs in Sanity; never upload private résumés, referee contacts or consent evidence.

Projects use `stale: 30`, `revalidate: 1`, `expire: 300` seconds; other CMS collections, if later enabled, use 30/60/300. Refresh is request-driven, not guaranteed one-second visibility; browser navigation caches can retain data. No live-content subscription is mounted in the public layout.

For signed on-demand invalidation after deployment, privately generate your own secret, configure Production `SANITY_REVALIDATE_SECRET` and redeploy. Create a Sanity POST webhook to the actual production origin plus `/api/sanity/revalidate`, with the same secret, create/update/delete events, no draft/version events, projection `{_id, _type}`, and the seven-type filter in [SANITY_CMS.md](SANITY_CMS.md#6-caching-and-signed-revalidation). Check any Vercel deployment protection rules if cloud delivery receives an authentication page; do not disable protections or introduce bypass credentials without approval.

Delivery results: valid supported signed events return 200, missing secret 503, invalid signature 401 and unsupported events 400. Successful invalidation still requires a new page request/navigation. Timed refresh works without a webhook. Real signed cloud delivery has not been verified during preparation.

## GitHub review and update

The existing remote is connected. Review before any commit:

```powershell
git status --short
git branch --show-current
git remote -v
git diff --stat
git diff
git check-ignore .env.local private/resume.pdf .vercel/project.json
git ls-files -- .env.local private
```

The last command should produce no private tracked paths. `.env.example` is intentionally tracked. Review new/untracked files too. Never commit generated output, local reports or credentials; pattern scans cannot guarantee arbitrary secrets are absent.

After approval of the exact final diff, stage only reviewed preparation paths (adjust if the diff differs):

```powershell
git add README.md .env.example package.json package-lock.json AGENTS.md docs/PROJECT_BRIEF.md docs/DEVELOPMENT_PLAN.md docs/CONTENT_TODO.md docs/DEPLOYMENT.md
git diff --cached --stat
git diff --cached
git commit -m "Prepare GitHub and Vercel deployment documentation"
```

Before a separately approved push:

```powershell
git fetch origin
git log --oneline --left-right main...origin/main
# Continue only if the remote is not ahead/diverged and the push is approved.
git push origin main
```

If histories diverge, stop and reconcile; never force-push/reset/overwrite remote history. Remote authentication, reachability and ahead/behind state were not checked by network fetch in this task. A push may trigger deployment if Vercel is already connected: inspect its Git settings before approving the push.

For another checkout with **no** origin, inspect the intended existing GitHub repository, confirm ownership/destination, then use `git remote add origin <confirmed-existing-repository-url>`. If an origin already exists, review it instead of blindly adding/replacing it. This checkout needs no remote change or replacement repository.

## Manual Vercel deployment after approval

1. Confirm the reviewed commit was approved and pushed. Sign in to the intended Vercel account/team. If this repository already has a Vercel project, reuse it rather than creating a duplicate.
2. Otherwise choose **Add New → Project → Import Git Repository**, connect GitHub with access to this repository, and select `minukadinsitha2005-arch/minuka-dinsitha-portfolio`. Do not select a template or create a source repository.
3. Set Framework Preset **Next.js**, Root Directory **`.`**, Node **24.x**, Install Command **`npm ci`**, Build Command **`npm run build`** and leave Output Directory at the framework default. Do not set it to `out` or `public`. Confirm Production Branch `main`. No custom Start Command or Vercel API token is needed for dashboard import.
4. Enter actual values from the environment table before building. Scope Production/Preview deliberately, keep Preview `SITE_URL` unset, and exclude the write token. No values were uploaded during preparation.
5. Review settings, then click **Deploy** only after deployment approval. Watch logs for Node version, font/Sanity access, framework errors and route generation. Local build success does not prove Vercel adapter behavior or account limits.
6. Record the assigned production domain. Follow the noindex-first `SITE_URL` procedure if necessary and redeploy. Add the exact Sanity CORS origin and verify `/studio` using an authorized editor account. Do not send contact messages.
7. Run the checklist below and inspect Vercel runtime logs after navigation/project requests. Configure the optional signed webhook only with approved cloud changes.
8. The Git integration can deploy future pushes/PRs automatically. Review its behavior before future pushes. No GitHub Action was added. For a failed release inspect logs and Vercel rollback/redeployment controls, preserving Git/CMS history.

### Production verification checklist

- All eight pages return 200: `/`, `/about`, `/it`, `/projects`, `/tutor`, `/achievements`, `/entrepreneurship`, `/contact`.
- Follow every gallery detail link. Four originals plus `/projects/test-project` should appear once if that CMS record remains published. Unknown slugs return 404. Verify later approved new-slug/update/unpublish behavior without deleting/duplicating records for preparation.
- `/studio` loads and authorized login works with exact CORS; drafts remain absent publicly. Test actual webhook delivery separately.
- Portrait, fade, local evidence PNGs and actual CMS images load through `next/image`; no case-sensitive path or image-allowlist failures.
- Canonicals/Open Graph use the real origin. Robots includes the real sitemap; sitemap lists public pages/current project details. Preview, `/studio` and `/design-system` stay noindex.
- `/private/resume.pdf`, `/.env.local` and unknown paths return 404; private documents/contacts/consent evidence are absent publicly.
- Contact shows six approved channels, validates required/invalid input and prepares an encoded mailto draft without claiming delivery. Check WhatsApp destinations/enquiry text without sending. An OS email handler is required.
- Finish 1920/1440/1024/768/390/320px layout, keyboard/menu/focus, reduced-motion and idle Contact checks; inspect console/layout shifts. Production has no development HMR. Earlier flicker evidence is in `CONTACT_FLICKER_FIX.md`.

### Future custom domain

No domain is required or purchased now. Once you own and approve one, add it in Vercel Project Settings → Domains and apply the **exact DNS records Vercel shows for this project** at your registrar. Do not copy generic DNS values or disturb mail records. Verify ownership/HTTPS, choose the primary hostname and configure the alternate hostname redirect. Update Production `SITE_URL`, redeploy, add the new exact Sanity CORS origin and update the webhook target. Retest metadata, sitemap, redirects, Studio and signed delivery before retiring the old hostname.

## Earlier preparation validation and remaining requirements

Observed on 30 November 2026 using the existing real Sanity configuration and unset `SITE_URL`:

| Check | Result |
| --- | --- |
| `npm.cmd run lint` | Passed, no ESLint warnings/errors |
| `npx.cmd --no-install next typegen` | Passed |
| `npx.cmd tsc --noEmit` | Passed |
| Existing CMS/Contact/SEO tests | 29 passed, none failed |
| `npm.cmd run build` | Passed; all 22 entries generated, including five project details |
| Local production HTTP smoke script | Passed for eight public pages and five project details, unique project cards, internal links/fragments, metadata/headers, Contact labels/privacy, missing/private/env 404s and unsigned webhook rejection |
| Local optimized image requests | Portrait and all three hotel evidence images returned 200 with image content types |
| Literal public asset path check | No missing concrete referenced paths found |
| Git privacy review | No `.env.local`/`private/` tracked paths or such paths in local history; a scan of 140 tracked files found no matches for the selected credential/private-key patterns |
| Package/lockfile review | Engines and dependency declarations agree; only Node engine metadata changed |
| `git diff --check` | Passed; Git separately reports LF-to-CRLF conversion notices |

The first optional HTTP smoke-script attempt failed in the sandbox with `uv_os_get_passwd` / `ENOMEM` before executing assertions. The approved unsandboxed retry passed. It did not require code changes. The initial asset scan treated a TypeScript template path contract as a file; excluding non-concrete template paths resolved that diagnostic false positive.

The build under unset `SITE_URL` verifies the intentional noindex/empty-sitemap mode. Existing SEO tests exercise a synthetic configured origin; the actual production canonical origin remains unknown and must be tested after configuration. Smoke reports are ignored under `node_modules/.cache/phase13-qa/`; that existing script's directory name is retained.

Readiness remains locally buildable and prepared for an approved Vercel deployment, not a verified live production release. Required next inputs are repository/push/deployment approval, actual Vercel environment settings and the assigned HTTPS origin. Sanity Studio CORS and real signed webhook delivery need cloud verification. The six-width browser sweep and the previously recorded development-only `/projects` instant-navigation validation issue remain outstanding; a successful build/HTTP request does not close them. This earlier preparation did not include fresh browser, email-handler, social-destination or audit checks; the later [public visitor review](#public-visitor-review-on-30-november-2026) above records those results and their limits, including successful mobile Projects navigation on the production build. Cloud publication/update/unpublish and Vercel deployment remain untested. The scanner is bounded and cannot prove the absence of every possible secret.

No source UI, public content, assets, CMS data, local credentials, remote URL or Next.js configuration was changed. Preparation changes are documentation, environment-template comments, project instructions and matching Node engine metadata. No files were staged or committed by this task.

## Official references

- [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) and [Node versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).
- [GitHub integration](https://vercel.com/docs/git/vercel-for-github), [environment configuration](https://vercel.com/docs/environment-variables/managing-environment-variables) and [custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain).
- [Sanity CORS](https://www.sanity.io/docs/content-lake/cors) and [embedded Studio](https://www.sanity.io/docs/nextjs/embedding-sanity-studio-in-nextjs).

The installed Next.js deployment/platform/environment guides under `node_modules/next/dist/docs/` were reviewed; retain that version's Cache Components and dynamic-route conventions.
