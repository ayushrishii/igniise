import { expect, test } from "@playwright/test";

test("the homepage uses the native cursor without decorative followers", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/lenis-enabled/);
  await page.mouse.move(500, 350);
  await expect(
    page.locator(".cursor-root, .cursor-glass, .cursor-crab"),
  ).toHaveCount(0);
  await expect(page.locator(".hero-line").first()).toBeVisible();
});

test("reduced motion disables inertial scrolling and masked entrances", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/lenis-enabled/);
  await expect(page.locator(".hero-line > span").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.locator(".cursor-crab")).toHaveCount(0);
});

test("module anchors complete with focus on the destination heading", async ({
  page,
}) => {
  await page.goto("/investigations/powering-intelligence");
  await page.getByRole("link", { name: "/0.2 Thesis ledger" }).click();
  await expect(page.locator("#ledger-title")).toBeFocused();
  await expect(
    page.getByRole("link", { name: "/0.2 Thesis ledger" }),
  ).toHaveAttribute("aria-current", "location");
});
