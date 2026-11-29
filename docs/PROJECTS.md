# Project content and source review — Phase 07

## Editing projects

`src/content/projects.ts` is the canonical gallery/detail collection. It uses the CMS-independent `Project` contract in `src/types/content.ts`; Sanity is not configured in this phase. Add one real, approved record to the array, then run the normal checks and rebuild. `generateStaticParams` creates its `/projects/[slug]` route automatically.

Required fields: unique `id`, unique URL-safe `slug`, `title`, `description`, `category`, `type` (`Academic Group Project` or `Personal Project`), `year`, and `technologies`. An empty technologies array is appropriate when a stack has not been confirmed. Do not infer a completion status from a project year.

Optional fields: `status`, `thumbnail`, `screenshots`, `problem`, `solution`, `contribution`, `architecture`, `challenges`, `results`, `resultsContext`, `repositoryResults`, `githubUrl`, `liveDemoUrl`, `featured`, `seo`, and portable `body` content for later extensions. Omit unknown fields. In particular, no source-backed individual contribution has been supplied for Real Estate Agent Finder; Pandamalk has no approved stack, repository, demo, architecture or founder claim.

Images use the existing `ContentImage` contract: public `src`, descriptive `alt`, actual `width` and `height`, and optional `caption`. Put approved screenshots under `public/images/projects/`; check them for personal or confidential information. The gallery automatically uses a light-blue placeholder when `thumbnail` is omitted and omits the detail gallery when `screenshots` is absent. Do not substitute unrelated stock photography or mock application screens.

Only set `featured: true` for projects selected for the homepage. Its existing grid shows at most three, in array order; the initial selection is the hotel model, Stock Master and Real Estate Agent Finder. IT preview cards derive from the same collection and link to detail routes. About's résumé summary is preserved separately.

GitHub and live-demo links are optional and validated syntactically before rendering. GitHub links must be HTTPS repository URLs on `github.com`; a missing/invalid link produces no button. Provided links are not removed merely because a repository later becomes unavailable. Every rendered external project button opens a new tab with `noopener noreferrer`.

## Sources inspected

The public GitHub API and immutable raw files were read on 2026-11-28. No repository code, notebooks, trained models or tests were executed. Downloaded inspection files remain in ignored `node_modules/.cache/projects-qa/`.

- [Hotel model repository](https://github.com/minukadinsitha2005-arch/hotel-booking-cancellation-prediction-svm), commit `326c307f2df06bcef3d8a8fc48ce8dd4124d9aa3`: README, structure, requirements, model notebook source, evaluation CSV, run summary and three evaluation PNGs. The README explicitly attributes SVM model development, optimization and evaluation to Minuka within the academic group project. The notebook uses processed input splits, LinearSVC, GridSearchCV and five-fold stratified evaluation; do not conflate tuning folds with the subsequent validation step.
- [Stock Master shared repository](https://github.com/dinilkojitha/Stock-Management-System-Backend), commit `3b330a53f003f23979cae4770ad81f85b57cf649`: inventory frontend README, package manifest, API adapter, inventory controller/service/entity and Gradle configuration. These support a React/Vite frontend, Spring Boot controller/service/JPA layers and MySQL. The repository is hosted by **dinilkojitha**, not presented as Minuka's personal repository. The contribution description is restricted to the résumé-backed inventory CRUD scope; no claim of sole authorship or responsibility for every module is made.
- [Real Estate Agent Finder repository](https://github.com/minukadinsitha2005-arch/Real-Estate-Agent-Finder), commit `1ce6056ee5016256e7251e9c07c1b7d6d2bc20cc`: README, Maven configuration, appointment controller/service/repository, frontend JavaScript and image-folder notes. These support static HTML/CSS/JS pages, REST calls, Spring Boot services/JPA and MySQL. Team scope is preserved; a repository author label is not used to infer every individual contribution.

## Hotel result contexts

The supplied project summary states F1 **0.53 → 0.63** and cancellation recall **43% → 79%**. The inspected repository README/CSV/run summary instead record F1 **0.5479 → 0.6275** and recall **45.12% → 76.92%**. The user explicitly chose to retain the supplied values labelled as a separate project summary. The detail page therefore shows both contexts separately and labels the repository figures accordingly. Do not merge these figures or invent a reason for the difference. No training run was reproduced during this portfolio task.

## Image provenance

Three unmodified PNGs were copied from the hotel repository's `results/figures/` at the commit above: `svm_baseline_vs_tuned.png` (1600 × 880), `baseline_svm_confusion_matrix.png` (1135 × 845), and `tuned_svm_confusion_matrix.png` (1119 × 845). They are evaluation figures, not application screenshots; captions identify the saved repository evaluation.

No application screenshots were identified in the reviewed trees. Stock Master's `frontend/src/assets/hero.png` was visually checked and is a generic layered graphic, so it was not used as a screenshot. The real-estate assets are logos/property/agent imagery, not verified application captures. Stock Master, Pandamalk and Real Estate Agent Finder use the approved minimal placeholder until actual screenshots are supplied.

## GitHub icon compatibility

The installed Lucide 1.72 package does not export `Github`. `src/components/ui/github-icon.tsx` renders the official legacy Lucide 0.468 glyph through the installed `createLucideIcon` factory; its source and ISC notice are retained in the file. No package was installed, downgraded or replaced.

## Phase 07 validation

Lint, Next route type generation, TypeScript (including a non-incremental check), production build and `git diff --check` passed. All four detail routes are generated; unknown slugs return HTTP 404 using the installed Next version's `ensureStatic = "navigation"` option. The private résumé remains inaccessible by URL.

Production Chrome checks passed at 1920, 1440, 1024, 768, 390 and 320px for the gallery, all details and the homepage Featured Projects grid, with no text/horizontal overflow or console errors. Verified metadata, active navigation, mobile menu, back links, optimized images, keyboard focus, no-JavaScript content, reduced motion and permanent light mode. External navigation was intercepted to check the supplied GitHub URLs, new-tab behaviour and null opener; repository availability was checked separately during source inspection. In-memory fixtures checked missing/invalid links and omitted optional fields without adding sample content to the application. Chrome is the tested engine; other browsers have not been verified.

## Files changed in this phase

Modified existing files:

- `src/app/projects/page.tsx`
- `src/app/it/page.tsx` (preview action label only)
- `src/components/ui/project-card.tsx`
- `src/content/projects.ts`
- `src/content/it.ts` (canonical project preview mapping)
- `src/types/content.ts`
- `docs/PROJECT_BRIEF.md`
- `docs/DEVELOPMENT_PLAN.md`
- `docs/CONTENT_TODO.md`

Created files:

- `src/app/projects/[slug]/page.tsx`
- `src/app/projects/[slug]/not-found.tsx`
- `src/app/projects/projects.css`
- `src/components/sections/project-grid.tsx`
- `src/components/sections/project-details.tsx`
- `src/components/sections/project-gallery.tsx`
- `src/components/ui/project-links.tsx`
- `src/components/ui/project-thumbnail.tsx`
- `src/components/ui/project-card.css`
- `src/components/ui/github-icon.tsx`
- `public/images/projects/svm_baseline_vs_tuned.png`
- `public/images/projects/baseline_svm_confusion_matrix.png`
- `public/images/projects/tuned_svm_confusion_matrix.png`
- `docs/PROJECTS.md`

Earlier About, IT and certification changes already present in the working tree remain uncommitted and were preserved. No dependency, CMS, deployment or external-service configuration changed.
