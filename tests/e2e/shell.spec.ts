import { expect, test } from "@playwright/test";
import { site } from "../../src/content/site";
import { mockGithub, scrollThrough, watchErrors } from "./helpers";

test.beforeEach(async ({ page }) => {
  await mockGithub(page);
});

test("no console errors and no sideways scroll anywhere on the page", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto("/");
  await scrollThrough(page);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("primary nav jumps to each section", async ({ page, isMobile }) => {
  test.skip(isMobile, "the pill nav is collapsed on phones; the command menu covers it");
  await page.goto("/");
  for (const n of site.nav) {
    await page.locator(".pill a", { hasText: n.label }).click();
    await expect(page.locator(`#${n.id}`)).toBeInViewport({ ratio: 0.05, timeout: 10_000 }); // smooth scroll can be slow while three browsers run in parallel
  }
});

test("theme toggle switches and survives a reload", async ({ page, isMobile }) => {
  test.skip(isMobile, "toggle is hidden on phones; the command menu covers it");
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: site.ui.themeLight }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: site.ui.themeLight })).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("command menu: keyboard shortcut, filtering, run and close", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const dialog = page.locator("dialog.cmd");
  await expect(dialog).toBeVisible();
  await page.keyboard.type("contact");
  await expect(dialog.getByRole("option")).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect(dialog).toBeHidden();
  await expect(page.locator("#contact")).toBeInViewport({ ratio: 0.05, timeout: 10_000 }); // smooth scroll can be slow while three browsers run in parallel

  await page.getByRole("button", { name: site.ui.cmdOpen }).click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("command menu can toggle the theme (works on phones too)", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: site.ui.cmdOpen }).click();
  await page.keyboard.type("toggle");
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("skip link moves focus to the main content", async ({ page, isMobile }) => {
  test.skip(isMobile, "keyboard flow");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: site.ui.skip })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});
