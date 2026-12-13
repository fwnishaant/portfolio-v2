import type { SiteContent } from "./types";

/**
 * Single source of truth for every visible word on the site.
 * Facts come only from Nishant's resume and the ANTARA / MedFlow repositories.
 */
export const site: SiteContent = {
  covers: {
    antara: {
      labels: ["shopper", "intent", "recommend", "growth", "razorpay", "recovery", "analyst"],
      run: "RUN::FAILED-PAYMENT RECOVERY",
      sub: "createPaymentLink() → payment captured",
    },
    medflow: {
      brand: "MedFlow",
      modules: ["Dashboard", "Patients", "Doctors", "Appointments", "Medical records", "Billing", "Pharmacy", "Reports"],
      boxes: ["Patient", "Appointment", "Doctor", "Medical record", "Billing", "Pharmacy"],
      line1: "COCOMO  E = a · (KLOC)^b   ·   11 practicals",
      line2: "SRS · SDLC · PERT/CPM · UML · testing · security",
    },
    folio: { mark: "NT", top: "NEXT.JS · THREE.JS · WEBGL", num: "N°03" },
  },

  person: {
    name: "Nishant Tubnani",
    role: "AI Engineer",
    headline: "AI Engineer building agents that take action",
    summary:
      "Multi-agent systems, tool-calling workflows and full-stack web apps. Computer Science Engineering student at Parul University.",
    availability: "Open to freelance projects & AI Engineer roles",
    location: "Vadodara, India",
    email: "nishanttubnani@gmail.com",
    github: "https://github.com/fwnishaant",
    linkedin: "https://www.linkedin.com/in/nishant310806",
    resumeUrl: "/Nishant-Tubnani-Resume.pdf",
    repoUrl: "https://github.com/fwnishaant/portfolio-v2",
  },

  meta: {
    title: "Nishant Tubnani — AI Engineer",
    description:
      "AI Engineer building agents that take real actions inside products: multi-agent systems, tool-calling workflows and full-stack web apps. Open to freelance projects & AI Engineer roles.",
  },

  hud: { time: "IST", fps: "FPS", lcp: "LCP", status: "Status", statusValue: "Open", loc: "Loc", locValue: "Vadodara" },

  nav: [
    { id: "work", label: "Work" },
    { id: "antara", label: "ANTARA" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ],

  ui: {
    skip: "Skip to content",
    hire: "Hire me",
    viewProject: "View project",
    prev: "Previous project",
    next: "Next project",
    scroll: "Scroll",
    viewCode: "View code on GitHub",
    viewLive: "View live demo",
    downloadResume: "Download resume",
    resume: "Resume",
    emailMe: "Email me",
    copyEmail: "Copy email address",
    copied: "Copied",
    linkedin: "LinkedIn",
    github: "GitHub",
    themeLight: "Light theme",
    themeDark: "Dark theme",
    themeGroup: "Theme",
    cmdOpen: "Open command menu",
    cmdPlaceholder: "Type a command",
    cmdSearch: "Search commands",
    cmdMove: "move",
    cmdRun: "open",
    cmdClose: "close",
    cmdToggleTheme: "Toggle light / dark",
    cmdCopyEmail: "Copy email address",
    cmdOpenGithub: "Open GitHub",
    cmdOpenLinkedin: "Open LinkedIn",
    tabResume: "File::Resume",
    tabGithub: "File::GitHub",
    activityLabel: "Latest GitHub activity",
    activityPushed: "Pushed to",
    activityCreated: "Created",
    activityPr: "Pull request on",
    builtWith: "Built with Next.js & Three.js",
    counterPrefix: "N°",
    activitySource: "github",
    problem: "Problem",
    solution: "Solution",
    workLabel: "Selected work",
    filesLabel: "Files",
    navLabel: "Primary",
    homeLabel: "Nishant Tubnani, home",
  },

  work: [
    {
      id: "antara",
      title: "ANTARA",
      chips: ["W/Razorpay AI Builder", "2026"],
      blurb: "Five AI shopping agents, tested against a holdout that never sees them",
      href: "#antara",
      coverAlt: "Halftone drawing of ANTARA's agent pipeline, with the failed payment highlighted",
    },
    {
      id: "medflow",
      title: "MedFlow HMS",
      chips: ["W/Parul University", "2026"],
      blurb: "Hospital management system with eleven interactive SE practicals",
      href: "#medflow",
      coverAlt: "Sketch of the MedFlow dashboard: module list and data-flow diagram",
    },
    {
      id: "folio",
      title: "This portfolio",
      chips: ["W/Next.js + Three.js", "2026"],
      blurb: "The site you're on: a scroll-driven WebGL wheel and a live agent graph",
      href: "https://github.com/fwnishaant/portfolio-v2",
      coverAlt: "The letters NT printed as halftone dots",
    },
  ],

  sections: {
    services: {
      index: "01",
      label: "Services",
      title: "What I build for you",
      lead: "From a single AI feature to a full product, designed, built and shipped end to end.",
    },
    antara: { index: "02", label: "Featured project", title: "ANTARA", lead: "Find out if your AI actually sells, or just talks" },
    medflow: { index: "03", label: "Full-stack project", title: "MedFlow HMS", lead: "Hospital management system & software engineering lab portal" },
    about: { index: "04", label: "About", title: "Education, skills & proof", lead: null },
    contact: { index: "05", label: "Contact", title: "Got a workflow an agent should run?", lead: null },
  },

  services: [
    {
      title: "AI agents & chatbots",
      body: "Tool-calling assistants and multi-agent workflows that take real actions inside your product, not just answer questions.",
    },
    {
      title: "LLM integrations",
      body: "Gemini or OpenAI added to your existing product: smart search, recommendations, summaries and automation.",
    },
    {
      title: "Full-stack web apps & dashboards",
      body: "Next.js, React and Node.js applications with clean, fast dashboards your team will actually use.",
    },
    {
      title: "Payments & automation",
      body: "Razorpay checkouts, signed webhooks and recovery flows wired into your backend.",
    },
  ],

  antara: {
    tagline: "AI shopping agents, measured against a live A/B holdout",
    context: "Built for the Razorpay AI Builder Internship 2026, Track 1: AI Growth & Agentic Commerce",
    liveUrl: "https://antara-nu-coral.vercel.app",
    video: {
      src: "/antara/antara-demo.mp4",
      poster: "/antara/antara-demo-poster.jpg",
      label: "Demo::walkthrough · 1:51",
      title: "ANTARA demo walkthrough",
      caption:
        "The store, the AI assistant, checkout, the merchant dashboard, the holdout experiment and a failed payment being recovered. Recorded on a local copy with simulated shoppers, labelled as such on screen.",
    },
    problem:
      "Stores are adding AI assistants, upsells and recovery flows, but few can say whether the AI actually raises conversion or just talks. Dashboards credit the AI with sales that would have happened anyway.",
    solution:
      "Five AI agents work the store: they decode intent, recommend bundles, weigh upsells and recover failed payments with Razorpay links. A holdout group of shoppers never sees any AI, and the dashboard reports the lift with an always-valid 95% interval, so the answer stays honest however often you check it.",
    agents: [
      {
        id: "intent",
        name: "Intent Intelligence Agent",
        purpose: "Decodes search queries and browsing behaviour into structured intent: budget, preferences, urgency and confidence.",
        tools: ["searchProducts()", "getProductDetails()", "getCustomerHistory()"],
      },
      {
        id: "recommend",
        name: "Commerce Recommendation Agent",
        purpose: "Selects the best products and complementary accessories, with a human-readable rationale for each pick.",
        tools: ["searchProducts()", "recommendBundle()"],
      },
      {
        id: "growth",
        name: "Revenue Growth Agent",
        purpose: "Weighs purchase probability against upsell likelihood to offer timely bundles and personalised cross-sells.",
        tools: ["calculateCartValue()", "calculateDiscount()", "calculateConversionProbability()", "recommendBundle()"],
      },
      {
        id: "recovery",
        name: "Revenue Recovery Agent",
        purpose: "Detects failed payments and abandoned carts, then creates a Razorpay Payment Link for the merchant to send, for AI-group shoppers only.",
        tools: ["createPaymentLink()", "createRecoveryLink()", "logAgentAction()"],
      },
      {
        id: "analyst",
        name: "Autonomous Growth Analyst",
        purpose: "Reads orders, segments and agent actions, then names the best sellers and proposes growth campaigns.",
        tools: ["analyzeMerchantPerformance()", "repo.getAnalytics()", "repo.getOrders()"],
      },
    ],
    highlights: [
      "A/B holdout: 20% of shoppers never see AI, enforced on the server, with a sample-ratio check that flags a broken split",
      "Lift reported with an always-valid 95% confidence interval, so reading the report daily doesn't inflate false positives",
      "Gemini answers in a fixed JSON shape within a time limit; a rules fallback takes over and the UI says which answered",
      "Razorpay test-mode orders, Checkout and Payment Links, confirmed by signature check and signed webhooks",
      "Supabase Postgres with row level security, merchant and viewer roles, and a live dashboard over server-sent events",
      "Zero-keys mode: clone and run with an in-memory store, a payment simulator and rules instead of the model",
    ],
    stack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Supabase", "Gemini", "Razorpay API", "Webhooks", "Vercel", "Vitest", "GitHub Actions"],
    repoUrl: "https://github.com/fwnishaant/Antara",
    pipeline: {
      hudRunKey: "Run::",
      hudRun: "failed-payment recovery",
      hudModeKey: "Mode::",
      hudMode: "guided demo",
      srDescription:
        "Animated diagram of ANTARA: a shopper's request passes through the intent, recommendation and growth agents to a Razorpay checkout. The payment fails, the recovery agent sends a payment link, and the analyst attributes the recovered revenue.",
      nodes: [
        { label: "shopper", step: "shopper arrives", fn: "searchProducts()", p: [-3.3, 0.15, 0.9] },
        { label: "intent agent", step: "intent decoded", fn: "getCustomerHistory()", p: [-2.2, 0.95, -0.7] },
        { label: "recommendation agent", step: "bundle recommended", fn: "recommendBundle()", p: [-0.9, 0.25, 0.6] },
        { label: "growth agent", step: "cross-sell weighed", fn: "calculateConversionProbability()", p: [0.35, 1.05, -0.8] },
        { label: "razorpay checkout", step: "order created · HMAC verified", fn: "razorpay.orders.create()", p: [1.5, 0.1, 0.7], fail: true },
        { label: "recovery agent", step: "payment link sent", fn: "createPaymentLink()", p: [2.6, 1.0, -0.5] },
        { label: "growth analyst", step: "AI revenue attributed", fn: "analyzeMerchantPerformance()", p: [3.4, 0.2, 0.8] },
      ],
      failed: "payment failed · webhook received",
      failedFn: "handlePaymentFailed()",
      done: "revenue recovered",
      doneFn: "handlePaymentLinkPaid()",
    },
    receipt: {
      title: "ANTARA",
      subtitle: "failed-payment recovery · guided demo",
      rows: [
        { k: "01 intent decoded", v: "ok" },
        { k: "02 bundle recommended", v: "ok" },
        { k: "03 razorpay order", v: "ok" },
        { k: "   hmac-sha256", v: "verified", tone: "muted" },
        { k: "04 payment failed", v: "webhook", tone: "bad" },
        { k: "05 recovery agent", v: "link sent" },
        { k: "   createPaymentLink()", tone: "muted" },
        { k: "06 payment captured", v: "ok", tone: "good" },
      ],
      totals: [
        { k: "agents involved", v: "5" },
        { k: "revenue attributed to", v: "AI" },
      ],
      stamp: "Recovered",
      footer: "github.com/fwnishaant/Antara",
      caption: "The recovery flow, as the merchant sees it",
      ariaLabel: "Receipt of an ANTARA failed-payment recovery run: order created, payment failed, payment link sent, payment captured.",
    },
  },

  medflow: {
    tagline: "Hospital Management System & Software Engineering Lab Portal",
    summary:
      "A centralised hospital dashboard paired with eleven interactive practicals that connect software-engineering theory to a working product.",
    context: "Software Engineering Lab project, Parul University",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "React Flow", "Recharts", "Vercel"],
    repoUrl: "https://github.com/fwnishaant/Medflow",
    spec: [
      { label: "8 modules", tags: ["Dashboard", "Patients", "Doctors", "Appointments", "Medical records", "Billing", "Pharmacy", "Reports"] },
      { label: "11 practicals", text: "SRS, SDLC models, SPMP / PERT / CPM, UML, testing, security and quality" },
      { label: "Estimation", text: "Real-time COCOMO cost-estimation calculator" },
      { label: "Diagrams", text: "Interactive data-flow diagrams built with React Flow" },
      { label: "Study", text: "Viva mode flashcards and global search across every module" },
    ],
  },

  about: {
    postcard: {
      eyebrow: "Hello from",
      title: "I build AI agents and the web apps around them",
      body: "Computer Science Engineering student building LLM-powered products: multi-agent systems, tool-calling workflows and full-stack web apps. Open to freelance projects and AI Engineer roles.",
      route: "Vadodara, IN",
      stampName: "N. Tubnani",
      stampValue: "₹ 2026",
      postmark: "VADODARA · GUJARAT · INDIA ·",
      postmarkYear: "2026",
    },
    telemetry: {
      title: "Telemetry::live",
      rows: [
        { k: "Local::", v: "IST", live: true },
        { k: "Pos::", v: "N 22°18′ / E 73°11′" },
        { k: "DSA::", v: "200+ problems solved" },
        { k: "CGPA::", v: "7.55 / 10 · B.Tech CSE" },
        { k: "Certs::", v: "AWS · IBM · Certiport" },
      ],
      matrixLabel: "Skills matrix, one cell per skill",
      hint: "Hover a cell",
    },
    index: [
      {
        heading: "Education",
        rows: [
          { k: "Parul University · B.Tech CSE", v: "2024–28" },
          { k: "CGPA", v: "7.55 / 10" },
          { k: "Diamond Academy · Class XII", v: "80%" },
          { k: "Mahaveer Public School · Class X", v: "90%" },
        ],
      },
      {
        heading: "Achievements",
        rows: [
          { k: "Odoo Hackathon", v: "team build" },
          { k: "DSA practice", v: "200+" },
          { k: "Cloud Fundamentals", v: "AWS" },
          { k: "Python Fundamentals", v: "IBM" },
          { k: "JavaScript Basics", v: "Certiport" },
        ],
      },
    ],
  },

  skills: [
    { group: "AI & LLMs", items: ["Generative AI", "LLM applications", "Gemini / OpenAI APIs", "Tool calling", "Agentic workflows", "Scikit-learn"] },
    { group: "Web", items: ["Next.js", "React", "Node.js", "Tailwind CSS", "HTML & CSS", "Django", "Flask", "REST APIs"] },
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "C++"] },
    { group: "Data", items: ["Pandas", "NumPy", "Plotly", "Streamlit", "MySQL"] },
    { group: "Tools", items: ["Git", "GitHub", "Docker", "Vercel", "VS Code"] },
    { group: "Foundations", items: ["Data structures & algorithms", "OOP", "DBMS", "Software engineering"] },
  ],

  contact: {
    heading: "Got a workflow an agent should run?",
    body: "Have an AI feature, an agent or a web app in mind? Tell me what you're building and I'll get back to you.",
  },
};
