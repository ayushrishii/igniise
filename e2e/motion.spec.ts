import { expect, test } from "@playwright/test";

test("the crab follows pointer movement without intercepting controls", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/lenis-enabled/);
  const crab = page.locator(".cursor-crab");
  await expect(crab).toHaveAttribute("data-visible", "false");
  await page.mouse.move(500, 350);
  await expect(crab).toHaveAttribute("data-visible", "true");
  await expect(crab).toHaveCSS("pointer-events", "none");
  await page.mouse.move(700, 420, { steps: 8 });
  await expect(page.locator(".hero-line").first()).toBeVisible();
});

test("reduced motion disables the crab, inertial scrolling, and masked entrances", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).not.toHaveClass(/lenis-enabled/);
  await expect(page.locator(".hero-line > span").first()).toHaveCSS(
    "animation-name",
    "none",
  );
  await page.mouse.move(500, 350);
  await expect(page.locator(".cursor-crab")).toHaveAttribute(
    "data-visible",
    "false",
  );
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
