import { expect, test } from "@playwright/test";

test("the application renders on the local server", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("New React Router App");
  await expect(page.locator("main")).toBeVisible();
});
