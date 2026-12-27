import { expect, test } from "@playwright/test";

test("the homepage introduces the active investigation", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/igniise/i);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "private capital",
  );
  await expect(
    page.getByText("Investigation 001", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Powering Intelligence" }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Research", exact: true }),
  ).toBeVisible();
});

test("mobile navigation opens, dismisses, and does not overflow", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const widths = await page.evaluate(() => ({
    page: document.documentElement.scrollWidth,
    viewport: window.innerWidth,
  }));
  expect(widths.page).toBe(widths.viewport);
  await page.getByRole("button", { name: "Menu" }).click();
  const menu = page.getByRole("navigation", { name: "Primary" });
  await expect(
    menu.getByRole("link", { name: "Research", exact: true }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    menu.getByRole("link", { name: "Research", exact: true }),
  ).toBeHidden();
});
