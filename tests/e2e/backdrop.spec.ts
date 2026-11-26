import { expect, test } from "@playwright/test";
import { mockGithub, watchErrors } from "./helpers";

test.beforeEach(async ({ page }) => {
  await mockGithub(page);
});

test("mouse: the background reacts to the cursor without errors", async ({ page, isMobile }) => {
  test.skip(isMobile, "touch devices keep the plain dots");
  const errors = watchErrors(page);
  await page.goto("/");
  const gl = await page.evaluate(() => !!document.createElement("canvas").getContext("webgl"));
  test.skip(!gl, "no WebGL here");
  await expect(page.locator("html")).toHaveClass(/bgfx/);
  const canvas = page.locator("canvas.backdrop");
  await expect(canvas).toBeVisible();
  // The CSS dots are replaced, not doubled.
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundImage)).toBe("none");
  // Sweep the cursor; the canvas must render something different from the resting grid.
  const before = await canvas.screenshot();
  for (let i = 0; i <= 12; i++) await page.mouse.move(300 + i * 40, 300 + i * 15);
  await page.waitForTimeout(80);
  const during = await canvas.screenshot();
  expect(Buffer.compare(before, during)).not.toBe(0);
  // Content above it stays clickable.
  await page.getByRole("button", { name: /command menu/i }).click();
  await expect(page.locator("dialog.cmd")).toBeVisible();
  expect(errors).toEqual([]);
});

test("touch screens keep the plain CSS dots", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile project only");
  await page.goto("/");
  await page.waitForTimeout(500);
  await expect(page.locator("html")).not.toHaveClass(/bgfx/);
  await expect(page.locator("canvas.backdrop")).toBeHidden();
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundImage)).toContain("radial-gradient");
});

test("reduced motion keeps the plain CSS dots", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForTimeout(500);
  await expect(page.locator("html")).not.toHaveClass(/bgfx/);
  await expect(page.locator("canvas.backdrop")).toBeHidden();
});
