> **Superseded 2026-11-27:** the live design is the v2 redesign (see Progress.md, "v2 redesign"). This document describes v1.

# Design — Agent Constellation

Status: **APPROVED by Nishant on 2026-11-26.**

## 1. Concept
The whole site is one dark 3D space: a **constellation of agents**. Glowing nodes are connected by thin lines, and pulses of light ("signals") travel along those lines. As the visitor scrolls, a camera moves through the space chapter by chapter. The metaphor shows how Nishant works: independent agents that cooperate to get things done.

Borrowed from igloo.inc (technique only): one continuous scroll-driven camera, small uppercase monospace labels, text that "decodes" into place, restraint. **Not borrowed:** ice, crystals, their palette, models, or layouts.

## 2. Approaches considered
| | Approach | Trade-off |
|---|---|---|
| **✅ A (chosen)** | **Next.js (static export) + React Three Fiber + drei + GSAP ScrollTrigger + Lenis** | Same stack Nishant already ships (Next.js/TS), so he can maintain it. Real HTML content is good for SEO, accessibility and clients. Deploys to Vercel like his other projects. Slightly larger bundle than vanilla. |
| B | Vite + TypeScript + vanilla Three.js + GSAP | Leanest and fastest, with full control. But it's imperative code that's harder for Nishant to extend, and he'd manage content and 3D state by hand. |
| C | Single HTML file + Three.js from a CDN | No build step. Becomes unmaintainable at this size, with no types and weak performance tooling. |

**Why A:** the content must live in real HTML (clients, SEO, screen readers), the 3D must be componentized (5 agents, panels, constellation), and Nishant must be able to edit it himself. *This was Claude's call; Nishant can override it.*

## 3. Page structure (one page, 8 chapters)
The HTML sections scroll normally. A fixed full-screen `<canvas>` sits behind them, and the scroll progress of each section drives the camera and scene.

```
┌────────────────────────────────────────────────────────────┐
│ NT·            work  services  about  contact   [Hire me]  │ ← fixed nav, mono labels
├────────────────────────────────────────────────────────────┤
│ 00 INTRO    loader: particles converge → "core" node forms │
│ 01 HERO     NISHANT TUBNANI (decode-in)                     │
│             AI Engineer — I build agents that act.          │
│             [See my work]  [Hire me]      ● core pulsing    │
│ 02 SERVICES 4 cards: Agents · LLM integration · Full-stack  │
│             · Payments & automation (each lights a node)    │
│ 03 ANTARA ★ camera flies into 5-agent constellation;        │
│             scroll plays the flow: Intent → Recommend →     │
│             Growth → checkout; payment FAILS (red flicker)  │
│             → Recovery agent fires link → recovered (green) │
│             side text: problem · solution · stack           │
│             [Live demo*] [GitHub]                           │
│ 04 MEDFLOW  floating glass dashboard panels in 3D           │
│             8 modules · 11 SE practicals · [GitHub]         │
│ 05 SKILLS   skill constellation, grouped clusters, hover    │
│ 06 PROOF    200+ DSA · Hackathon · AWS/IBM/Certiport ·      │
│             education timeline                              │
│ 07 CONTACT  "Let's build your agent."  email · GitHub ·     │
│             LinkedIn · [Download resume]                    │
└────────────────────────────────────────────────────────────┘
 * shown only once a live URL exists
```
A persistent **Hire me** button stays in the nav. A "skip to content" link sits at the top.

## 4. Visual system
**Colors (CSS variables)**
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#05070F` | page / scene background (near-black navy) |
| `--bg-2` | `#0B1124` | panels, cards |
| `--line` | `#1C2540` | borders, constellation lines (dim) |
| `--text` | `#E6EDF7` | primary text |
| `--muted` | `#8A94A7` | secondary text, labels |
| `--cyan` | `#22D3EE` | primary signal, links, CTAs |
| `--violet` | `#8B5CF6` | secondary signal, agent glow |
| `--success` | `#34D399` | "recovered" state in the ANTARA story |
| `--danger` | `#F43F5E` | "payment failed" flicker |

Dark theme only, which is intentional for the cinematic look. Text contrast meets WCAG AA.

**Type** (Google Fonts, self-hosted via `next/font`)
- Display: **Space Grotesk** 600/700, for the name and chapter titles
- Body: **Inter** 400/500
- Labels / HUD: **JetBrains Mono** 400, uppercase, letter-spacing 0.12em, small

**Motion**
- Text decode: random glyphs settle into the real text over about 600 ms (headings only).
- Signals: pulses travel along edges at a steady speed, with an emissive glow (bloom).
- Camera: eased (GSAP scrub) between chapter waypoints. Smooth scroll via Lenis.
- Cursor: nearby nodes lean slightly toward the pointer (desktop only).
- `prefers-reduced-motion`: no camera flight, no decode. A static constellation, with content fully readable.

## 5. 3D scene spec
- **Background field:** about 1,500 instanced points on desktop and 500 on mobile, with slow drift.
- **Core node (hero):** an icosahedron with a fresnel glow shader and a pulsing emissive, ringed by orbiting particles.
- **ANTARA constellation:** 5 labeled agent nodes plus "Customer", "Razorpay" and "Dashboard" nodes. Edges follow the README's flow. Scroll progress lights each step in order, and the failure branch is shown in danger → success colors.
- **MedFlow panels:** 3–4 thin rounded planes showing stylized dashboard UI (drawn in-scene; no copyrighted screenshots needed, though real screenshots can be added later).
- **Skills:** nodes clustered by category. Hovering shows the label.
- **Post-processing:** bloom only (`@react-three/postprocessing`). Disabled on low-end or mobile.
- **No external 3D models.** Everything is procedural, which keeps it light and fully original.

## 6. Performance & robustness
- Content renders as HTML first. The canvas loads lazily after first paint, so text never waits on 3D.
- Device pixel ratio capped at 1.75. Adaptive quality: drop the bloom and particle count if frame rate stays under 45 fps.
- WebGL unavailable → a CSS gradient and static SVG constellation fallback, and the site stays fully usable.
- Budget: first-load JS ≤ 350 KB gzipped (the 3D chunk is loaded separately).

## 7. Accessibility & SEO
- Semantic sections, headings in order, the canvas set to `aria-hidden`, and visible focus styles.
- All 3D labels are also present in the HTML.
- Metadata, Open Graph image, JSON-LD `Person` schema, sitemap and robots file.

## 8. Tech
- Next.js 15 (App Router, `output: 'export'`), TypeScript strict, Tailwind CSS
- three, @react-three/fiber, @react-three/drei, @react-three/postprocessing
- gsap (+ ScrollTrigger), lenis
- Content in one typed file: `src/content/site.ts` (edit text there, never inside components)
- Deploy: Vercel (static)

## 9. Left to the builder
Exact camera paths, shader details, easing curves, and the particle look, within the constraints above.

## 10. Resolved questions (2026-11-26)
1. **ANTARA live demo:** no URL yet → the "Live demo" button stays hidden until one exists.
2. **Phone number:** not shown; email only.
3. **LinkedIn:** https://www.linkedin.com/in/nishant310806
4. **Resume PDF:** the download button stays hidden until the PDF is placed in `public/`.
5. **Hackathon:** "Odoo Hackathon" (confirmed).
6. **Domain:** `*.vercel.app` for now.
