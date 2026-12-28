import { expect, test } from "@playwright/test";
import { AxeBuilder } from "@axe-core/playwright";

const routes = [
  "/",
  "/research",
  "/research/the-mandate",
  "/investigations/powering-intelligence",
  "/sovereign-builder",
  "/subscribe",
  "/participate",
  "/about",
  "/editorial-policy",
  "/privacy",
];

for (const route of routes) {
  test(`WCAG AA audit: ${route}`, async ({ page }) => {
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test("dark theme passes WCAG AA on every route", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();

  for (const route of routes) {
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  }
});
