import { expect, test } from "@playwright/test";

test("Studio allows Dashboard framing without weakening other routes", async ({
  request,
}) => {
  const studio = await request.get("/studio");
  expect(studio.headers()["x-frame-options"]).toBe("");
  expect(studio.headers()["content-security-policy"]).toBe(
    "frame-ancestors 'self' https://*.sanity.io",
  );
  expect(studio.headers()["x-content-type-options"]).toBe("nosniff");
  expect(studio.headers()["cross-origin-opener-policy"]).toBe(
    "same-origin-allow-popups",
  );

  const home = await request.get("/");
  expect(home.headers()["x-frame-options"]).toBe("SAMEORIGIN");
  expect(home.headers()["content-security-policy"]).toBeUndefined();
});

test("Studio reports missing configuration without crashing", async ({
  page,
}) => {
  await page.goto("/studio");
  await expect(
    page.getByRole("heading", { name: "Editorial office not configured" }),
  ).toBeVisible();
  await expect(
    page.getByText("SANITY_PROJECT_ID", { exact: true }),
  ).toBeVisible();
});
