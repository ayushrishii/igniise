import { expect, test } from "@playwright/test";

test("a reader moves from research to a sourced decision-brief article and parent investigation", async ({
  page,
}) => {
  await page.goto("/research");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Research");
  await page.getByRole("link", { name: /The Mandate/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The Mandate",
  );
  await expect(page.getByText("Decision brief", { exact: true })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Why might this conclusion be wrong?" }),
  ).toBeVisible();
  await page.getByRole("link", { name: /Open parent investigation/ }).click();
  await expect(page).toHaveURL(/\/investigations\/powering-intelligence$/);
});

test("the investigation room exposes all six modules", async ({ page }) => {
  await page.goto("/investigations/powering-intelligence");
  for (const name of [
    "Mandate",
    "Thesis ledger",
    "Assumption log",
    "Capital stack",
    "Breakpoint exhibit",
    "Verdict",
  ]) {
    await expect(
      page.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
  }
  await expect(page.getByText("C-001", { exact: true })).toBeVisible();
  await expect(
    page.getByText("Hypothetical", { exact: true }).first(),
  ).toBeVisible();
});

test("Sovereign Builder marks unavailable essays as forthcoming without dead links", async ({
  page,
}) => {
  await page.goto("/sovereign-builder");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "The Sovereign Builder",
  );
  await expect(
    page.getByText(
      "Credentials Get You Considered. Judgment Gets You Trusted.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Judgment Gets You Trusted/ }),
  ).toHaveCount(0);
});

test("trust and identity pages are reachable", async ({ page }) => {
  for (const [path, heading] of [
    ["/about", "About Ayush"],
    ["/editorial-policy", "Editorial policy"],
    ["/corrections", "Corrections"],
    ["/privacy", "Privacy"],
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
  }
});

test("unpublished and unknown articles return a real 404", async ({ page }) => {
  const response = await page.goto("/research/judgment-gets-you-trusted");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: /Page not found/ }),
  ).toBeVisible();
});
