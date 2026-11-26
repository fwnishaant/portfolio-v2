import { expect, test } from "@playwright/test";
import { site } from "../../src/content/site";
import { mockGithub, scrollWorkTo, watchErrors } from "./helpers";

test.beforeEach(async ({ page }) => {
  await mockGithub(page);
});

test("scrolling turns the wheel through every project", async ({ page }) => {
  await page.goto("/");
  const count = page.locator(".count");
  const title = page.locator(".title .roll");
  await expect(count).toHaveText("N°01 / 03");
  await expect(title).toHaveAttribute("data-title", site.work[0].title);

  await scrollWorkTo(page, 0.5);
  await expect(count).toHaveText("N°02 / 03");
  await expect(title).toHaveAttribute("data-title", site.work[1].title);
  await expect(page.getByRole("link", { name: site.ui.viewProject })).toHaveAttribute("href", "#medflow");

  await scrollWorkTo(page, 1);
  await expect(count).toHaveText("N°03 / 03");
  const view = page.getByRole("link", { name: site.ui.viewProject });
  await expect(view).toHaveAttribute("href", site.work[2].href);
  await expect(view).toHaveAttribute("target", "_blank");
});

test("prev / next buttons move one project and stop at the ends", async ({ page }) => {
  await page.goto("/");
  const prev = page.getByRole("button", { name: site.ui.prev });
  const next = page.getByRole("button", { name: site.ui.next });
  await expect(prev).toBeDisabled();
  await next.click();
  await expect(page.locator(".count")).toHaveText("N°02 / 03");
  await next.click();
  await expect(page.locator(".count")).toHaveText("N°03 / 03");
  await expect(next).toBeDisabled();
});

test("WebGL wheel starts when the browser supports it", async ({ page, browserName }) => {
  const errors = watchErrors(page);
  await page.goto("/");
  const gl = await page.evaluate(() => !!document.createElement("canvas").getContext("webgl"));
  test.skip(!gl, `${browserName} has no WebGL in this environment; the fallback test covers it`);
  await expect(page.locator("canvas.wheel")).toBeVisible();
  await expect(page.locator("html")).not.toHaveClass(/no-webgl/);
  expect(errors).toEqual([]);
});

test("without WebGL, the drawn cover is shown instead", async ({ page }) => {
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    // Pretend WebGL doesn't exist; keep 2D working for the covers.
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...rest: unknown[]) {
      if (type.startsWith("webgl")) return null;
      return (orig as (...a: unknown[]) => unknown).call(this, type, ...rest);
    } as typeof HTMLCanvasElement.prototype.getContext;
  });
  const errors = watchErrors(page);
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/no-webgl/);
  const cover = page.getByRole("img", { name: site.work[0].coverAlt });
  await expect(cover).toBeVisible();
  await expect(page.locator("canvas.wheel")).toBeHidden();
  expect(errors).toEqual([]);
});

test("reduced motion: content is visible without animation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.getElementById("services")?.scrollIntoView({ behavior: "instant" }));
  const opacity = await page.locator("#services .svc li").first().evaluate((el) => getComputedStyle(el).opacity);
  expect(opacity).toBe("1");
});
