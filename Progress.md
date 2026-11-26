# Progress

**Current phase:** 5 — Quality gate complete; awaiting final review and deploy approval
**Next step:** Nishant reviews the site locally (`npm run build && npm run serve` → http://localhost:3100) and decides on deployment to Vercel.
**Blockers:** none (open questions in Design.md §10 have defaults)

## Log
### 2026-11-26
- Gathered requirements in chat: audiences are freelance clients and AI Engineer hiring teams.
- Read the resume (`Nishant_.pdf`).
- Reviewed repos `fwnishaant/Antara` and `fwnishaant/Medflow` (READMEs, file trees, orchestrator). Found no live deployment URL in either.
- Studied igloo.inc as a reference (the page is canvas-rendered, so it was reviewed from known characteristics). Decided: borrow techniques, not the look.
- Nishant chose theme **Option A: Agent Constellation**.
- Created Rules.md, Product.md, Design.md, Task.md, Progress.md, Memory.md.
- Checked the environment: Node v26.13.0, npm 11.20.0, git 2.56.0 available.
- **Verified:** documents only, no code yet.
- Nishant **approved** Product.md + Design.md. LinkedIn added; "Odoo" confirmed; the defaults accepted for the live demo, phone, resume PDF, and domain.

### 2026-11-26 (build)
- Moved the project to `D:/Projects/Portfolio` (C: was full; approved by Nishant).
- Built Tasks 1–13 of `docs/superpowers/plans/2026-11-26-portfolio-3d.md` on branch `build/portfolio`, one commit per task.
- **Verified (evidence):**
  - `npm run verify` (typecheck + lint with zero warnings + 88 unit tests + build + bundle budget): pass.
  - First-load JS: **185.7 KB** gzipped (budget 350 KB).
  - Playwright e2e: **113 passed**, 10 skipped by design (device-specific), 0 failed. Projects: desktop Chromium 1440px, mobile Chromium 390px, Firefox. Edge (real msedge): 38/38 desktop tests passed.
  - axe-core WCAG 2 A/AA: 0 violations (desktop, mobile, Firefox).
  - Lighthouse **mobile**: Performance 96 · Accessibility 100 · Best Practices 100 · SEO 100 (FCP 0.8 s, LCP 2.6 s, TBT 110 ms, CLS 0).
  - Lighthouse **desktop**: Performance 95 · Accessibility 100 · Best Practices 100 · SEO 100 (LCP 0.6 s, TBT 150 ms, CLS 0).
- Bugs found and fixed during the build (each with a regression test): body background hid the 3D layer; camera drifted off the ANTARA story; one 3D label never rendered (switched to GPU text); quality controller never downgraded on very slow GPUs; 3D boot froze the hero decode; JSON-LD escape was a no-op.

### 2026-11-26 (final review fixes)
- Independent review: "ready with fixes". Fixed all Critical/Important findings, each with a test that failed first:
  - 3D failures (WebGL 1-only browser, 3D code failing to download, GPU context lost) now fall back to the static constellation instead of crashing the page (error boundary + WebGL 2 check).
  - Share image is now a real `.png`, served as `image/png`, so LinkedIn/X previews work.
  - Tests no longer contain fragments of the phone number (generic pattern instead).
- **Verified:** `npm run verify` green; Playwright **125 passed**, 0 failed.
- **Before the first GitHub push:** older commits still contain the phone fragments in test files, so the history must be squashed/rewritten first (needs Nishant's OK).
- Deferred minors: quality can drop to "low" on desktop from shader-compile stalls; GPU textures not disposed; grain animates under reduced motion; tablets (769–1023px) use desktop camera framing; possible one-frame flash on anchor clicks; device/motion settings read once per visit.

### 2026-11-27 (v2 redesign: new repo portfolio-v2)
- Nishant found v1 too blue and "AI-generated" looking. Reviewed six palette directions on localhost, then a reference site (carterogunsola.com) and its extracted design system. Approved preview v3.
- Ported v3 into this fresh copy of the project (old repo `fwnishaant/Portfolio` untouched). The new design uses tokens from the extracted design system: #1e1e1e, #f7f7f7 and #262626, a #f4bf3c accent, Geist and Geist Mono via next/font, weight-400 headings.
- Removed React Three Fiber, drei, postprocessing, Lenis and Tailwind. The 3D is now plain three.js, loaded on demand: a work wheel (`src/scene/wheel.ts`) and the ANTARA pipeline (`src/scene/pipeline.ts`).
- New third-party request (approved with the v3 preview): the GitHub public events API, for the "latest activity" widget. Fonts are self-hosted, so the browser makes no request to Google.
- **Verified:** `npm run verify` green (tsc, eslint 0 warnings, 31 unit tests, build, JS budget 181.6 KB / 350 KB). Playwright: 70 passed, 5 skipped by design (desktop-only features on mobile), 0 failed across desktop Chromium, mobile and Firefox. axe WCAG 2 A/AA: 0 violations in dark and light. Screens checked at 1440px and 390px with no console errors and no sideways scroll.
- The old tests were replaced because they covered removed code (R3F scene, decode text, camera rig). New tests cover the wheel math, pipeline timeline, GitHub activity parsing, content truth, shell, work wheel, no-WebGL fallback, reduced motion, sections, SEO and a11y.

### 2026-11-27 (cursor-reactive background)
- The page's 6px halftone dot grid is now drawn by a tiny WebGL shader (`src/scene/backdrop.ts`, no three.js). Around the cursor's fading trail the dots bend (a lens push plus a slight swirl), grow and tint toward the accent. It renders only while the trail is alive, and the static grid stays when idle.
- It is off for touch pointers, reduced motion and no WebGL; the plain CSS dots stay in those cases. The shader loop is bounded by the live trail length, and resolution is capped at 1.5×.
- **Verified:** `npm run verify` green (37 unit tests incl. trail logic; JS 181.8 KB / 350 KB). Playwright 76 passed, 8 skipped by design, 0 failed. Visual check in dark and light at 1440px.
- Tuned per Nishant: neutral only (grey on dark, near-black on light, no accent tint), much subtler (push 24→9 px, swirl 9→2.5, brightness boost 0.42→0.1), and slower. The distortion now glides after a lagging copy of the cursor, the swirl runs at 0.7×, and the trail fades over 2–3 s. Re-verified: verify green, Playwright 76 passed / 0 failed.
- Added smoke per Nishant: a thin grey smoke (fbm noise, light grey on dark and dark grey on light, alpha 0.11 / 0.08) rises and spreads from the same cursor trail behind the dots, and thins out as the trail fades. The noise is computed only where the smoke mask is non-zero. Everything else unchanged. Re-verified: verify green, Playwright 76 passed / 0 failed.
- Smoke brighter (dark #a8a8a8 at 0.18, light #2a2a2a at 0.13), and it now stays visible behind a still cursor: a soft plume rises from the resting cursor, fades in while the pointer is on the page and fades out when it leaves the window, the window loses focus or the tab is hidden. The animation runs while the pointer is on the page and stops otherwise. Re-verified: verify green, Playwright 76 passed / 0 failed.

### 2026-11-27 (glove cursor + smoke that follows it)
- Original cartoon glove cursor (`public/cursor/glove*.svg`, rendered to crisp 1x/2x PNGs) with a "tap" variant on clickable things. Native CSS cursor, so it never lags. The hotspot is the index fingertip (9, 7). Mouse users only; touch keeps the system cursor. Uses image-set where supported, with a plain PNG fallback.
- Smoke reworked: it rises from the glove's hand. Its texture is anchored to the cursor, so it moves with the hand as one plume instead of revealing patches of a fixed noise field. It is soft-modulated rather than hard-thresholded, so there are no scattered blobs. The cursor follow is tighter (7.5). Light-theme smoke alpha 0.17.
- **Verified:** `npm run verify` green (37 unit tests, JS 181.8 KB / 350 KB). Playwright 82 passed, 11 skipped by design (device-specific), 0 failed, incl. new cursor tests (assets served, glove/tap applied in Chrome and Firefox, none on touch). Visual check of the smoke during movement and at rest, in both themes.

### 2026-11-27 (pixel hand cursor, smaller smoke)
- The glove is replaced by Nishant's pixel hand. It was traced cell by cell from his image (a 15×15 grid, inside filled white), built as `public/cursor/hand.svg` plus crisp PNGs: 1x at 23 px and 2x at 45 px, so it shows at about 22 CSS px. Hotspot: index fingertip (8, 1). The same hand is used on clickable things. The glove files were removed.
- Smoke and ripple scaled down to suit the small cursor: smoke from the palm (offset 5, 13) with a resting wisp 7 px wide growing slowly with height, trail puffs 12–54 px fading faster (trail FADE 2.8, puff strength squared), dot ripple radius 120→64 px, push 9→6.
- A smooth-scroll test assertion timed out once in a full parallel run (passed 9/9 alone and in two full runs). Its timeout was raised to 10 s; the site's behaviour is unchanged.
- **Verified:** `npm run verify` green (37 unit tests, JS 181.8 KB). Playwright 82 passed / 11 skipped by design / 0 failed. Visual check of the cursor and smoke at rest and while moving, in both themes.

### 2026-11-27 (smoke removed)
- Per Nishant, the smoke was removed entirely (shader, resting plume, its CSS tokens and the README mention). The pixel hand cursor and the subtle dot ripple are unchanged. Without the plume, the effect stops rendering once the cursor is still.
- **Verified:** `npm run verify` green (37 unit tests, JS 181.8 KB). Playwright 82 passed / 11 skipped by design / 0 failed. Visual check: no smoke at rest or while moving; the ripple still follows the cursor.
