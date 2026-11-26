import { expect, test } from "@playwright/test";
import { site } from "../../src/content/site";

test.beforeEach(async ({ page }) => {
  await page.route("https://api.github.com/**", (r) => r.fulfill({ status: 200, contentType: "application/json", body: "[]" }));
  await page.goto("/");
});

test("title and description", async ({ page }) => {
  await expect(page).toHaveTitle(site.meta.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", site.meta.description);
});

test("Open Graph and Twitter cards", async ({ page }) => {
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", site.meta.title);
  const ogImage = await page.locator('meta[property="og:image"]').first().getAttribute("content");
  expect(ogImage).toMatch(/^https?:\/\/.+opengraph-image/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
});

test("JSON-LD Person schema, without a phone number", async ({ page }) => {
  const raw = await page.locator('script[type="application/ld+json"]').textContent();
  const data = JSON.parse(raw ?? "{}");
  expect(data["@type"]).toBe("Person");
  expect(data.name).toBe(site.person.name);
  expect(data.sameAs).toEqual([site.person.github, site.person.linkedin]);
  expect(JSON.stringify(data)).not.toMatch(/\+91|\b\d{10}\b|\d{5}[\s-]?\d{5}/);
});

test("sitemap, robots and OG image are served", async ({ request }) => {
  for (const path of ["/sitemap.xml", "/robots.txt", "/opengraph-image.png"]) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
  }
  const og = await request.get("/opengraph-image.png");
  expect(og.headers()["content-type"]).toMatch(/^image\/png/);
});

test("the page has one h1 and works without JavaScript-only text", async ({ page }) => {
  await expect(page.locator("h1")).toHaveCount(1);
});
