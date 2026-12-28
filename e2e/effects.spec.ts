import { expect, test } from "@playwright/test";

test("the startup sequence plays once and is skipped on the next visit", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".preloader")).toBeVisible();
  await expect(page.locator(".preloader")).toBeHidden({ timeout: 8_000 });
  expect(
    await page.evaluate(() =>
      sessionStorage.getItem("igniise_preloader_shown"),
    ),
  ).toBe("1");
  await page.reload();
  await expect(page.locator(".preloader")).toHaveCount(0);
});

test("theme selection updates the document and persists across routes", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("dark");
  await page.goto("/research");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => localStorage.getItem("theme"))).toBeNull();
});

test("ambient motion pauses and resumes", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Pause ambient motion" }).click();
  await expect(page.locator(".hero-gradient")).toHaveAttribute(
    "data-paused",
    "true",
  );
  await page.getByRole("button", { name: "Play ambient motion" }).click();
  await expect(page.locator(".hero-gradient")).toHaveAttribute(
    "data-paused",
    "false",
  );
});

test("the final scroll space reveals a back-to-top igniise banner", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await expect(page.getByRole("link", { name: "Back to top" })).toBeVisible();
  await expect(page.locator(".footer-reveal")).toHaveCSS(
    "transform",
    "matrix(1, 0, 0, 1, 0, 0)",
  );
});

test("the footer and pull-up banner use inverted surfaces in both themes", async ({
  page,
}) => {
  await page.goto("/");
  const surfaces = async () =>
    page.evaluate(() => ({
      footer: getComputedStyle(document.querySelector("footer")!)
        .backgroundColor,
      reveal: getComputedStyle(document.querySelector(".footer-reveal")!)
        .backgroundColor,
    }));

  const light = await surfaces();
  expect(light.footer).not.toBe(light.reveal);
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  const dark = await surfaces();
  expect(dark.footer).not.toBe(dark.reveal);
});

test("the footer casts a soft shadow onto the pull-up banner", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("footer")).not.toHaveCSS("box-shadow", "none");
});
