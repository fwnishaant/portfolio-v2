import { expect, test } from "@playwright/test";
import { mockGithub } from "./helpers";

const ASSETS = ["/cursor/hand.png", "/cursor/hand@2x.png"];

test("hand cursor assets are served as PNGs", async ({ request }) => {
  for (const path of ASSETS) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"], path).toMatch(/image\/png/);
  }
});

test("mouse users get the pixel hand everywhere, including clickable things", async ({ page, isMobile }) => {
  test.skip(isMobile, "touch screens keep the system cursor");
  await mockGithub(page);
  await page.goto("/");
  for (const sel of ["body", ".btn", ".pill a", ".box"]) {
    const cursor = await page.locator(sel).first().evaluate((el) => getComputedStyle(el).cursor);
    expect(cursor, sel).toMatch(/hand\.png/);
  }
});

test("touch screens keep the system cursor", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile project only");
  await mockGithub(page);
  await page.goto("/");
  expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).not.toMatch(/hand\.png/);
});
