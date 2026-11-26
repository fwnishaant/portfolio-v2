import type { Page } from "@playwright/test";

export const EVENTS = [
  { type: "WatchEvent", created_at: "2026-11-20T10:00:00Z", repo: { name: "fwnishaant/Other" } },
  { type: "PushEvent", created_at: "2026-11-20T09:00:00Z", repo: { name: "fwnishaant/Antara" } },
];

/** Never hit the real GitHub API from tests: answer with fixed events (or an error). */
export async function mockGithub(page: Page, mode: "ok" | "error" = "ok") {
  await page.route("https://api.github.com/**", (route) =>
    mode === "ok"
      ? route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(EVENTS) })
      : route.fulfill({ status: 403, contentType: "application/json", body: JSON.stringify({ message: "API rate limit exceeded" }) }),
  );
}

/** Collects console errors and uncaught exceptions for the whole test. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  return errors;
}

export async function scrollThrough(page: Page) {
  for (const id of ["work", "services", "antara", "medflow", "about", "contact"]) {
    await page.evaluate((i) => document.getElementById(i)?.scrollIntoView({ behavior: "instant" }), id);
    await page.waitForTimeout(300);
  }
}

export async function scrollWorkTo(page: Page, fraction: number) {
  await page.evaluate((f) => {
    const s = document.getElementById("work")!;
    window.scrollTo({ top: s.offsetTop + f * (s.offsetHeight - window.innerHeight), behavior: "instant" });
  }, fraction);
}
