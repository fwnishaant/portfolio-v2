import { expect, test } from "@playwright/test";
import { mockGithub } from "./helpers";

const ASSETS = ["/cursor/glove.png", "/cursor/glove@2x.png", "/cursor/glove-tap.png", "/cursor/glove-tap@2x.png"];

test("glove cursor assets are served as PNGs", async ({ request }) => {
  for (const path of ASSETS) {
    const res = await request.get(path);
    expect(res.status(), path).toBe(200);
    expect(res.headers()["content-type"], path).toMatch(/image\/png/);
  }
});

test("mouse users get the glove, with the tap glove on clickable things", async ({ page, isMobile }) => {
  test.skip(isMobile, "touch screens keep the system cursor");
  await mockGithub(page);
  await page.goto("/");
  const cursorOf = (sel: string) => page.locator(sel).first().evaluate((el) => getComputedStyle(el).cursor);
  expect(await cursorOf("body")).toMatch(/glove\.png.*9 7.*auto|glove\.png/);
  expect(await cursorOf(".btn")).toMatch(/glove-tap/);
  expect(await cursorOf(".pill a")).toMatch(/glove-tap/);
  expect(await cursorOf(".box")).toMatch(/glove-tap/);
});

test("touch screens keep the system cursor", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile project only");
  await mockGithub(page);
  await page.goto("/");
  expect(await page.evaluate(() => getComputedStyle(document.body).cursor)).not.toMatch(/glove/);
});
