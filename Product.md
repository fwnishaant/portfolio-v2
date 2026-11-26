# Product — Nishant Tubnani 3D Portfolio

## What it is
A single-page, scroll-driven 3D portfolio built from Nishant's resume and his two GitHub projects. Theme: **Agent Constellation** (Option A): a dark, cinematic world of glowing agent nodes and signal pulses. It presents Nishant as an AI engineer who builds multi-agent systems.

## Why it exists
Nishant's current resume is a plain PDF. He wants a portfolio that:
1. **Wins freelance work.** Clients see at once that he builds modern, ambitious AI products, and can contact him within seconds.
2. **Supports applications for AI Engineer roles.** Technical reviewers find real depth (agent orchestration, tool calling, explainability) and can click through to the code.

## Audiences
| Audience | What they need in about 10 seconds | What they do next |
|---|---|---|
| Freelance clients (founders, small businesses) | "This person can build my AI feature or app" | Click **Hire me** / email |
| Hiring teams (AI Engineer roles) | Proof of agentic-AI depth, clean code, the real stack | Open GitHub, download the resume, contact |

## Goals
- An impressive first impression: a 3D hero that is clearly original, not a template.
- ANTARA is the centerpiece, told visually (5 agents, payment-failure recovery flow).
- Contact is never more than one click away (persistent button).
- All resume content is present and accurate.
- Works on phones and mid-range laptops. Loads fast, with a graceful fallback when 3D isn't available.

## Non-goals (for v1)
- No blog, CMS, or admin panel.
- No backend or database. A static site only.
- No contact-form service (we use email links; this may be added later).
- No multi-page site. One page with chapters.

## Anti-goals (failure even if it "works")
- Looks like a copy of igloo.inc or any other site. We borrow techniques, never the look.
- Content buried behind effects, so a client can't find the work or the contact.
- Slow or janky on a phone. A blank screen while 3D loads.
- Any invented content: fake metrics, clients, testimonials, or links.

## Content inventory (source of truth = resume + repos)
**Identity:** Nishant Tubnani · AI Developer | Full-Stack Development · Vadodara, India · nishanttubnani@gmail.com · GitHub `fwnishaant` · LinkedIn https://www.linkedin.com/in/nishant310806

**Projects**
1. **ANTARA — Autonomous AI Growth & Agentic Commerce Platform (2026)**, built for the Razorpay AI Builder Internship 2026, Track 1. Repo: https://github.com/fwnishaant/Antara
   - 5 agents: Intent Intelligence, Commerce Recommendation, Revenue Growth, Revenue Recovery, Autonomous Growth Analyst
   - Orchestrator routes about 20 business-intent categories, with confidence and reasoning
   - Tool calling: searchProducts, getCustomerHistory, calculateCartValue, calculateDiscount, calculateConversionProbability, recommendBundle, createPaymentLink, triggerRecoveryAction, calculateExpectedRevenue
   - Razorpay orders, HMAC-SHA256 signature and webhook verification, payment-link recovery
   - Merchant dashboard, revenue attribution, explainability drawer
   - Guided demos: 7-step growth flow and 5-step failed-payment → recovery flow
   - Demo mode with zero config, plus optional Gemini/OpenAI live mode
   - Stack: Next.js, React, TypeScript, Node.js, Tailwind, Docker, GitHub Actions CI
2. **MedFlow HMS (2026)**, a hospital management dashboard plus a Software Engineering lab portal (Parul University course). Repo: https://github.com/fwnishaant/Medflow
   - 8 HMS modules: dashboard, patients, doctors, appointments, medical records, billing, pharmacy, reports
   - 11 SE practicals: SRS, SDLC models, SPMP/PERT/CPM, COCOMO calculator, DFDs (React Flow), UML, testing, security
   - Viva flashcard mode, global search
   - Stack: Next.js 16, TypeScript, Tailwind 4, React Flow, Recharts

**Skills:** Python, Java, JavaScript, TypeScript, C++ · Next.js, React, Node.js, HTML/CSS, Tailwind, Django, Flask · Generative AI, LLM apps, Gemini/OpenAI APIs, tool calling, agentic workflows, Scikit-learn · Pandas, NumPy, Plotly, Streamlit · MySQL · Git, GitHub, VS Code, Vercel, Docker · DSA, OOP, DBMS, REST APIs, Software Engineering

**Education:** B.Tech CSE, Parul University, Vadodara (2024–2028), CGPA 7.55 · Class XII, Diamond Academy: 80% · Class X, Mahaveer Public School: 90%

**Achievements:** 200+ DSA problems solved · Odoo Hackathon participant

**Certifications:** Cloud Fundamentals (AWS) · JavaScript Basics (Certiport) · Python Fundamentals (IBM)

## Services offered to clients (proposal, derived from the resume and projects)
- AI agents and chatbots (tool-calling, multi-agent workflows)
- LLM integrations into existing products (Gemini / OpenAI)
- Full-stack web apps and dashboards (Next.js, React, Node)
- Payment and automation workflows (Razorpay, webhooks)

## Success looks like
- Lighthouse on mobile: Performance ≥ 80, Accessibility ≥ 95, SEO ≥ 95.
- First meaningful content (name + headline) visible in under 2.5 s, even before the 3D finishes.
- 60 fps on a mid-range laptop and ≥ 30 fps on a mid-range phone.
- A non-technical visitor can find "what he builds" and "how to contact" without scrolling past the hero.
