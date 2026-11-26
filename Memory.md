# Memory — decisions, facts, and context

The project's long-term memory. Read this first when resuming work.

## Decisions (newest first)
| Date | Decision | Why | Decided by |
|---|---|---|---|
| 2026-11-26 | Resume PDF published as-is at /Nishant-Tubnani-Resume.pdf (contains phone number and "Oodoo" spelling) | Nishant chose to publish it unchanged; the website itself still never shows the phone | Nishant |
| 2026-11-26 | Phones boot the 3D on first interaction (or 8 s); static constellation shows first, then cross-fades | Mobile Lighthouse TBT 1,060 ms → 110 ms (Perf 73 → 96) | Claude |
| 2026-11-26 | Moved project to D:/Projects/Portfolio | C: drive full | Nishant |
| 2026-11-26 | Product.md + Design.md approved; open questions resolved (see Design §10) | Gate to start building | Nishant |
| 2026-11-26 | Stack: Next.js static export + React Three Fiber + GSAP + Lenis, deployed on Vercel | Matches Nishant's existing stack; real HTML content for SEO and clients; maintainable | Claude, approved by Nishant |
| 2026-11-26 | Theme: Option A, Agent Constellation (dark navy, cyan/violet signals) | Expresses multi-agent AI work; ANTARA fits as centerpiece | Nishant |
| 2026-11-26 | igloo.inc used for techniques only, never its look | Originality; avoid looking like a copy of a famous site | Claude, agreed in chat |
| 2026-11-26 | Content-first build: HTML sections work before any 3D is added | Clients must always see the work and contact, even without WebGL | Claude |
| 2026-11-26 | ANTARA is the hero project; MedFlow is supporting full-stack proof | ANTARA shows agentic-AI depth; MedFlow is a course project | Claude, agreed in chat |
| 2026-11-26 | Lead with Next.js/TypeScript over Django/Flask | It's the stack both shipped projects actually use | Claude |

## Key facts
- **Owner:** Nishant Tubnani, B.Tech CSE at Parul University (2024–2028), Vadodara.
- **Goal:** freelance clients + AI Engineer roles.
- **ANTARA:** built for the Razorpay AI Builder Internship 2026 (Track 1). 5 agents plus an orchestrator with about 20 intent categories. Demo mode needs no API keys, so it's ideal for a public live demo. Repo: github.com/fwnishaant/Antara.
- **MedFlow:** SE Lab course project (code 303105254) with 8 HMS modules and 11 practicals. Repo: github.com/fwnishaant/Medflow.
- No live URLs exist for either project yet.
- **Project location: `D:/Projects/Portfolio`** (moved from OneDrive on C: on 2026-11-26 because C: was full). npm cache: `D:/.devcache/npm` (via `.npmrc`). Playwright browsers live inside `node_modules` (`PLAYWRIGHT_BROWSERS_PATH=0`, set by `npm run e2e`). The old C: copy is stale; do not edit it.
- Environment: Windows 11, Node 26.13, npm 11.20, git 2.56, Next.js 16.4.6 (Turbopack), React 19.3, three 0.187, R3F 9.8, drei 10.7.

## Deployment notes
- **Live site:** https://portfolio-six-phi-bo353delb2.vercel.app (Vercel, auto-deploys on every push to `main`). Base URL lives in `src/lib/siteUrl.ts` (or set `NEXT_PUBLIC_SITE_URL`).
- **GitHub:** https://github.com/fwnishaant/Portfolio (public). History was squashed to one clean commit before the first push; a local-only `backup/pre-squash` branch holds the old history and must never be pushed.
- Static export: `npm run build` → `out/`. Deploy `out/` (or let Vercel run the build).
- To add the live ANTARA demo or resume: set `liveUrl` / `resumeUrl` in `src/content/site.ts` (resume PDF goes in `public/`). Buttons appear automatically.

## Links
- LinkedIn: https://www.linkedin.com/in/nishant310806
- GitHub: https://github.com/fwnishaant

## Pending from Nishant (non-blocking)
- ANTARA live demo URL (button hidden until then)

## Ideas (parked, not in v1)
- Contact form via an email service
- Real screenshots of ANTARA and MedFlow inside the 3D panels
- Optional ambient sound toggle
- Embedded live mini-demo of ANTARA's orchestrator
