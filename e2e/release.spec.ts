import { expect, test } from "@playwright/test";

test("hydration has no application warnings or mismatches", async ({
  page,
}) => {
  const warnings: string[] = [];
  page.on("console", (message) => {
    if (
      ["warning", "error"].includes(message.type()) &&
      !message.text().includes("GL Driver Message")
    )
      warnings.push(message.text());
  });
  page.on("pageerror", (error) => warnings.push(error.message));
  await page.goto("/");
  await expect(page.locator(".logo-orb-hero")).toHaveAttribute(
    "data-ready",
    "true",
  );
  expect(warnings).toEqual([]);
});

test("the application exposes a health endpoint", async ({ page }) => {
  const response = await page.request.get("/healthz");
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ status: "ok" });
});

test("homepage and articles expose an absolute branded social image", async ({
  page,
}) => {
  for (const path of ["/", "/research/the-mandate"]) {
    await page.goto(path);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      "http://localhost:5050/assets/brand/og-image.png",
    );
    const image = await page.request.get(
      "http://localhost:5050/assets/brand/og-image.png",
    );
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toContain("image/png");
  }
});
