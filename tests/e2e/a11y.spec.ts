import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { mockGithub, scrollThrough } from "./helpers";

for (const theme of ["dark", "light"] as const) {
  test(`no WCAG 2 A/AA violations (${theme} theme)`, async ({ page }) => {
    await mockGithub(page);
    await page.addInitScript((t) => localStorage.setItem("nt-theme", t), theme);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await scrollThrough(page);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const summary = results.violations.map((v) => `${v.id}: ${v.nodes.length} — ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`);
    expect(summary).toEqual([]);
  });
}

test("keyboard focus is always visible", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard flow");
  await mockGithub(page);
  await page.goto("/");
  for (let i = 0; i < 30; i++) {
    await page.keyboard.press("Tab");
    const info = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      return { name: el.getAttribute("aria-label") ?? el.textContent?.trim().slice(0, 30), ring: cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0 };
    });
    if (info) expect(info.ring, `focus ring on "${info.name}"`).toBe(true);
  }
});
