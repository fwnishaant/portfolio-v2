export type SectionId = "work" | "services" | "antara" | "medflow" | "about" | "contact";

export interface Agent {
  id: "intent" | "recommend" | "growth" | "recovery" | "analyst";
  name: string;
  purpose: string;
  tools: string[];
}

export interface WorkItem {
  id: "antara" | "medflow" | "folio";
  title: string;
  chips: string[];
  blurb: string;
  href: string;
  /** Accessible description of the code-drawn cover. */
  coverAlt: string;
}

export interface PipelineNode {
  label: string;
  step: string;
  fn: string;
  /** Position in the 3D scene. */
  p: [number, number, number];
  fail?: boolean;
}

export interface ReceiptRow {
  k: string;
  v?: string;
  tone?: "muted" | "bad" | "good";
}

export interface SkillGroup {
  group: string;
  items: string[];
}

/** Words drawn inside the code-made project covers. */
export interface CoverCopy {
  antara: { labels: string[]; run: string; sub: string };
  medflow: { brand: string; modules: string[]; boxes: string[]; line1: string; line2: string };
  folio: { mark: string; top: string; num: string };
}

export interface SiteContent {
  covers: CoverCopy;
  person: {
    name: string;
    role: string;
    headline: string;
    summary: string;
    availability: string;
    location: string;
    email: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
    repoUrl: string;
  };
  meta: { title: string; description: string };
  hud: { time: string; fps: string; lcp: string; status: string; statusValue: string; loc: string; locValue: string };
  nav: { id: Exclude<SectionId, "services" | "medflow">; label: string }[];
  ui: {
    skip: string;
    hire: string;
    viewProject: string;
    prev: string;
    next: string;
    scroll: string;
    viewCode: string;
    viewLive: string;
    downloadResume: string;
    resume: string;
    emailMe: string;
    copyEmail: string;
    copied: string;
    linkedin: string;
    github: string;
    themeLight: string;
    themeDark: string;
    themeGroup: string;
    cmdOpen: string;
    cmdPlaceholder: string;
    cmdSearch: string;
    cmdMove: string;
    cmdRun: string;
    cmdClose: string;
    cmdToggleTheme: string;
    cmdCopyEmail: string;
    cmdOpenGithub: string;
    cmdOpenLinkedin: string;
    tabResume: string;
    tabGithub: string;
    activityLabel: string;
    activityPushed: string;
    activityCreated: string;
    activityPr: string;
    builtWith: string;
    counterPrefix: string;
    activitySource: string;
    problem: string;
    solution: string;
    workLabel: string;
    filesLabel: string;
    navLabel: string;
    homeLabel: string;
  };
  work: WorkItem[];
  sections: Record<Exclude<SectionId, "work">, { index: string; label: string; title: string; lead: string | null }>;
  services: { title: string; body: string }[];
  antara: {
    tagline: string;
    context: string;
    liveUrl: string;
    video: { src: string; poster: string; label: string; title: string; caption: string };
    problem: string;
    solution: string;
    agents: Agent[];
    highlights: string[];
    stack: string[];
    repoUrl: string;
    pipeline: {
      hudRunKey: string;
      hudRun: string;
      hudModeKey: string;
      hudMode: string;
      srDescription: string;
      nodes: PipelineNode[];
      failed: string;
      failedFn: string;
      done: string;
      doneFn: string;
    };
    receipt: { title: string; subtitle: string; rows: ReceiptRow[]; totals: ReceiptRow[]; stamp: string; footer: string; caption: string; ariaLabel: string };
  };
  medflow: {
    tagline: string;
    summary: string;
    context: string;
    stack: string[];
    repoUrl: string;
    spec: { label: string; tags?: string[]; text?: string }[];
  };
  about: {
    postcard: { eyebrow: string; title: string; body: string; route: string; stampName: string; stampValue: string; postmark: string; postmarkYear: string };
    telemetry: { title: string; rows: { k: string; v: string; live?: boolean }[]; matrixLabel: string; hint: string };
    index: { heading: string; rows: { k: string; v: string }[] }[];
  };
  skills: SkillGroup[];
  contact: { heading: string; body: string };
}
