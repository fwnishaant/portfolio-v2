# Tasks

Every task follows the verification rule in Rules.md §2 before it is ticked.
Order matters: the content works without 3D first, then 3D is layered on.

## Phase 0 — Planning
- [x] Understand goals and audiences (freelance clients + AI Engineer roles)
- [x] Review resume and both repos (ANTARA, MedFlow)
- [x] Study reference site (igloo.inc) and choose a theme → Option A, Agent Constellation
- [x] Write Rules, Product, Design, Task, Progress, Memory
- [x] Nishant approves Product.md + Design.md (2026-11-26)

## Phase 1 — Foundation
- [x] 1.1 `git init`, `.gitignore`, first commit of the planning docs
- [x] 1.2 Scaffold Next.js (TypeScript, Tailwind, ESLint, App Router, `src/`), static export config
- [x] 1.3 Design tokens (colors, fonts via `next/font`) in global CSS and Tailwind config
- [x] 1.4 `src/content/site.ts`, all resume and repo content, typed

## Phase 2 — Content layer (no 3D yet; must be complete and usable alone)
- [x] 2.1 Nav (fixed, mono labels, Hire me) + skip link
- [x] 2.2 Hero section
- [x] 2.3 Services section
- [x] 2.4 ANTARA section (problem, solution, 5 agents, stack, links)
- [x] 2.5 MedFlow section
- [x] 2.6 Skills section
- [x] 2.7 Proof section (achievements, certifications, education)
- [x] 2.8 Contact section + footer
- [x] 2.9 Responsive pass at 390 / 768 / 1440 px

## Phase 3 — 3D world
- [x] 3.1 Fixed canvas, lazy-loaded; WebGL detection + static fallback
- [x] 3.2 Background particle field
- [x] 3.3 Hero core node (fresnel glow, orbiting particles)
- [x] 3.4 Scroll → camera waypoints (GSAP ScrollTrigger + Lenis)
- [x] 3.5 ANTARA constellation: nodes, edges, signal pulses
- [x] 3.6 ANTARA story: scroll-driven flow, failure → recovery
- [x] 3.7 MedFlow floating panels
- [x] 3.8 Skills constellation with hover labels
- [x] 3.9 Bloom post-processing + adaptive quality

## Phase 4 — Polish
- [x] 4.1 Intro loader (particles converge)
- [x] 4.2 Text decode effect on headings
- [x] 4.3 Cursor attraction (desktop)
- [x] 4.4 Reduced-motion mode verified

## Phase 5 — Quality & launch
- [x] 5.1 SEO: metadata, OG image, JSON-LD, sitemap, robots
- [x] 5.2 Accessibility audit (keyboard, contrast, screen-reader labels)
- [x] 5.3 Lighthouse mobile ≥ 80 / 95 / 95 (Perf / A11y / SEO)
- [x] 5.4 Cross-browser check: Chrome, Edge, Firefox; Android-size viewport
- [x] 5.5 Deploy to Vercel (https://portfolio-six-phi-bo353delb2.vercel.app)
