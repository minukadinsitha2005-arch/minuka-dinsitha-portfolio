# Contact flicker investigation — 30 November 2026

## Observed cause

The running Next.js development process was stuck in a Turbopack HMR restart loop. Its HMR WebSocket repeatedly sent `turbopack-message` entries with `type: "restart"` for the shared browser entry chunk `static/chunks/_1anvha4rlo79g._.js`. A five-second capture received 48 HMR messages, including repeated restart events. The development log also contained repeated compilation messages and fresh React initialization messages at subsecond intervals. Filesystem observation found no source changes during the idle capture.

Those full client restarts remounted the Contact reveal wrappers and replayed their entrances. The apparent dark-to-gray color change is consistent with navy text repeatedly fading against white; Contact has no animated text-color rule. The exact earlier event that left the old Turbopack process in this state was not established. Dependency/configuration changes had occurred during the development session, but that is context rather than a proven trigger.

## Animation review

- Contact uses the shared `AnimatedReveal`, not `whileInView` variants with a repeating transition.
- The wrapper already uses `useInView(..., { once: true })` and a per-mount `revealed` ref. Its keyframes end at opacity 1 and zero translation; cleanup restores visible styles.
- Contact cards use stable platform keys. There is no timer, router refresh, random key, or conditional page remount in Contact.
- The only infinite Contact CSS animation is the submit spinner, which is rendered only briefly while opening a mailto draft. It does not animate headings, paragraphs, or cards.
- Reduced-motion CSS forces reveal content visible, and server-rendered content is visible without JavaScript. No animation or visual-design changes were needed for this runtime failure.

## Fix applied

Stopped only the verified portfolio development process tree and restarted `npm.cmd run dev -- --port 3000`. The production preview and unrelated processes were preserved. No dependency was installed, cache directory deleted, credentials changed, or application source edited for this fix. Existing uncommitted work was preserved.

The first 12-second HMR capture after restarting contained only connection/synchronization messages: zero `building`, `built`, `turbopack-message`, or restart events. The production build then passed while development remained running, without the previous repeating React initialization log.

## Verification

| Check | Result |
| --- | --- |
| Contact animation/CSS/key review | Passed; no repeating fade or unstable Contact key |
| Development HMR idle observation | Passed: 12,035 ms; zero restart or build events |
| `npm.cmd run lint` | Passed |
| `npx.cmd --no-install next typegen` | Passed |
| `npx.cmd tsc --noEmit` | Passed |
| `npx.cmd --no-install tsc --noEmit --incremental false` | Passed |
| `npm.cmd run build` | Passed; all 22 build entries generated |
| Development desktop browser idle observation | Passed: heading/copy observed without input for over 12 seconds; six cards observed separately for 12.3 seconds after scrolling into view; no repeated fades |
| Production desktop browser idle observation | Passed: three spaced snapshots over 12.4 seconds, after initial entrance; heading/copy and visible cards stayed visible |
| Mobile/tablet visual check | Passed in Chrome emulation at 390px and 768px; reviewed heading, card stack, form and Mathematics panel at 390px; no clipping observed |
| Production mobile idle observation | Passed at 390px: 12.3-second no-input/no-scroll capture; heading/copy and visible Email card stayed visible |
| Browser console | Production showed a repeated unused-preload warning; no hydration or animation runtime error was seen during this review |
| Reduced motion | Reviewed existing CSS/hook fallbacks; no separate reduced-motion browser emulation or physical-device test was performed |

Diagnostic captures are ignored under `node_modules/.cache/contact-flicker/`; they are not public website assets. This document is the only repository file created or edited for this fix. The existing Contact, shared Motion, CSS, configuration and design were preserved. Chrome was returned to `http://localhost:3000/contact` with DevTools closed.

The reported blinking was no longer observed after the server restart in the tested development and production sessions. These are bounded local observations, not a guarantee against every future development-server fault or a substitute for the unfinished broader portfolio QA.

## If the symptom returns

Inspect HMR messages and terminal/browser logs before changing animations. A genuine page remount starts a new per-mount reveal, even when its viewport setting is `once: true`. Restart the development server after dependency changes rather than keeping an old bundler process alive. Do not disable Strict Mode, suppress errors, or remove all reveals to conceal an HMR loop.

The restarted server separately reported a `/projects` instant-navigation validation error during prefetch. It is outside this Contact fix and was not changed. No claim is made that this separate route error caused the former entry-chunk restart loop.
