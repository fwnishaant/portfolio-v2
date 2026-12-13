import { expect, test } from "@playwright/test";
import { site } from "../../src/content/site";
import { mockGithub, scrollThrough } from "./helpers";

test("every section heading is present", async ({ page }) => {
  await mockGithub(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(site.person.name);
  for (const key of ["services", "antara", "medflow", "about", "contact"] as const) {
    await expect(page.getByRole("heading", { level: 2, name: site.sections[key].title })).toBeAttached();
  }
});

test("ANTARA: pipeline, five agents and the receipt", async ({ page }) => {
  await mockGithub(page);
  await page.goto("/");
  await page.evaluate(() => document.getElementById("antara")?.scrollIntoView({ behavior: "instant" }));
  await expect(page.locator(".pipe")).toBeVisible();
  await expect(page.locator(".pipe .sr")).toHaveText(site.antara.pipeline.srDescription);
  await expect(page.locator(".agents li")).toHaveCount(5);
  await expect(page.getByRole("img", { name: site.antara.receipt.ariaLabel })).toBeAttached();
  await expect(page.getByRole("link", { name: site.ui.viewCode }).first()).toHaveAttribute("href", site.antara.repoUrl);
  await expect(page.getByRole("link", { name: site.ui.viewLive })).toHaveAttribute("href", site.antara.liveUrl);
  const video = page.locator("video.demo-video");
  await expect(video).toHaveAttribute("src", site.antara.video.src);
  await expect(video).toHaveAttribute("preload", "none");
  await expect(video).toHaveAttribute("poster", site.antara.video.poster);
});

test("about desk shows telemetry, skills and education", async ({ page }) => {
  await mockGithub(page);
  await page.goto("/");
  await page.evaluate(() => document.getElementById("about")?.scrollIntoView({ behavior: "instant" }));
  await expect(page.locator(".matrix .c.on")).toHaveCount(site.skills.reduce((n, g) => n + g.items.length, 0));
  await expect(page.locator(".toolkit li")).toHaveCount(site.skills.reduce((n, g) => n + g.items.length, 0));
  await expect(page.locator(".index")).toContainText("CGPA");
  await expect(page.locator(".tele dd").first()).toHaveText(/^\d{2}:\d{2} IST$/);
});

test("every external link opens safely in a new tab", async ({ page }) => {
  await mockGithub(page);
  await page.goto("/");
  await scrollThrough(page);
  const bad = await page.$$eval('a[href^="http"]', (as) =>
    as.filter((a) => a.getAttribute("target") !== "_blank" || !/noopener/.test(a.getAttribute("rel") ?? "")).map((a) => a.getAttribute("href")),
  );
  expect(bad).toEqual([]);
});

test("resume link serves the PDF", async ({ request }) => {
  const res = await request.get(site.person.resumeUrl);
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toMatch(/pdf/);
});

test("GitHub activity: shows the latest push, hides on API errors", async ({ page, isMobile }) => {
  test.skip(isMobile, "the widget is desktop-only");
  await mockGithub(page, "ok");
  await page.goto("/");
  const widget = page.locator("a.activity");
  await expect(widget).toContainText("Pushed to Antara");
  await expect(widget).toHaveAttribute("href", "https://github.com/fwnishaant/Antara");

  await page.unrouteAll({ behavior: "ignoreErrors" });
  await mockGithub(page, "error");
  await page.reload();
  await expect(page.locator("a.activity")).toHaveCount(0);
});
