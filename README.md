# Nishant Tubnani — portfolio v2

Personal site of Nishant Tubnani, AI Engineer. Next.js 16 static export with plain three.js.

- **Work wheel**: curved WebGL project cards that turn as you scroll, with covers drawn in code.
- **ANTARA pipeline**: the real five-agent flow as a dot-matrix print. A signal runs from shopper to Razorpay, the payment fails, and the recovery agent saves it.
- **Desk-style About**: a postcard, a live telemetry card with a skills matrix, and an education index card.
- **Cursor**: a small pixel hand, with a wisp of grey smoke rising from it that follows the cursor, and a subtle ripple in the halftone dots.
- **Small things**: ⌘K / Ctrl K command menu, light/dark theme, a live instrument strip (IST, FPS, LCP) and the latest public GitHub activity.

All visible text lives in `src/content/site.ts`. The 3D code is in `src/scene/` and loads only when it is needed. Without WebGL, the drawn covers are shown instead, and reduced motion is respected.

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run verify       # typecheck + lint + unit tests + build + JS budget
npm run serve        # serve the static build on http://localhost:3100
npm run e2e          # Playwright: desktop, mobile, Firefox (needs `npm run serve` or starts it)
```

## Deploy

Import the repo in Vercel; no settings are needed. The site URL used for SEO comes from `NEXT_PUBLIC_SITE_URL` if set, otherwise from Vercel's production URL.
