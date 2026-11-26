# Rules — how this project is built

These apply to everyone working on the project, human or AI. If a rule blocks progress, stop and ask Nishant; never quietly break it.

## 1. Permission & scope
1. No code is written until **Product.md** and **Design.md** are approved by Nishant.
2. Build only what the approved design and **Task.md** describe. New ideas go to Memory.md under "Ideas", not into the code.
3. Anything outward-facing (deploying, pushing to GitHub, buying a domain) needs Nishant's explicit OK each time.

## 2. "No mistakes" — the verification rule
Nobody can promise zero mistakes. This project promises that **no unverified work is ever called done**. Every task ends with evidence:
1. `npm run build` passes with **zero** errors.
2. `npm run lint` and `npx tsc --noEmit` pass with **zero** errors and **zero** warnings.
3. The change is checked in a real browser, at desktop width (1440px) **and** phone width (390px), with the console free of errors.
4. Any visible change is compared against Design.md.
5. If any check fails, the task is **not done**. Fix the root cause, never hide the symptom (no `// @ts-ignore`, no `eslint-disable`, no deleting tests).
6. Progress.md records what was verified and how.

## 3. Content truth
1. All facts come from the resume (`Nishant_.pdf`) or the two repos. **Never invent** metrics, clients, testimonials, dates, or links.
2. Every piece of text lives in `src/content/site.ts`. Components never hard-code copy.
3. Placeholder or unknown content is hidden, never faked (for example, no live demo button without a real URL).

## 4. Privacy
1. Phone number is **not** published unless Nishant says so.
2. No analytics, trackers, or third-party scripts without approval.
3. Never commit secrets or `.env` files.

## 5. Originality
1. igloo.inc is inspiration for *techniques* only. Copy none of its assets, colors, models, shaders, text, or layouts.
2. All 3D is procedural or created for this project. Fonts and libraries must be free and properly licensed.

## 6. Code quality
1. TypeScript strict. No `any` unless justified in a comment.
2. Small components, one responsibility each. The 3D lives in `src/scene/`, the HTML sections in `src/sections/`.
3. Keep it simple: no abstraction until a second use exists.
4. Respect `prefers-reduced-motion` and keep a no-WebGL fallback working at all times.
5. Performance budgets in Design.md §6 are hard limits.

## 7. Workflow
1. Work one Task.md item at a time. Mark it `[x]` only after the §2 verification.
2. Commit after each completed task with a clear message (git, local; pushing needs approval).
3. Update **Progress.md** after every task and **Memory.md** whenever a decision is made.
4. When unsure, ask. A question costs less than a wrong build.
