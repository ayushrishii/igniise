import { expect, test } from "@playwright/test";

const expectedOrigin = process.env.PLAYWRIGHT_BASE_URL
  ? new URL(process.env.PLAYWRIGHT_BASE_URL).origin
  : process.env.APP_ORIGIN || "http://localhost:5050";

test("articles expose canonical, social, and Article structured metadata", async ({
  page,
}) => {
  await page.goto("/research/the-mandate");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    `${expectedOrigin}/research/the-mandate`,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    "content",
    "The Mandate — igniise",
  );
  const structured = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  expect(JSON.parse(structured || "{}")["@type"]).toBe("Article");
});

test("RSS, sitemap, and robots resolve to real XML/text responses", async ({
  page,
}) => {
  const feed = await page.request.get("/feed.xml");
  expect(feed.status()).toBe(200);
  expect(await feed.text()).toContain("The Mandate");
  const sitemap = await page.request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain(
    "/investigations/powering-intelligence",
  );
  const robots = await page.request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap:");
});

test("responses include privacy and security headers", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.headers()["x-content-type-options"]).toBe("nosniff");
  expect(response?.headers()["referrer-policy"]).toBe(
    "strict-origin-when-cross-origin",
  );
  expect(response?.headers()["permissions-policy"]).toContain("camera=()");
  expect(response?.headers()["vary"]).toContain("Cookie");
});

test("a reader can copy an article link without a social tracking SDK", async ({
  page,
}) => {
  await page.goto("/research/the-mandate");
  await page.waitForLoadState("networkidle");
  await page.getByRole("button", { name: "Copy article link" }).click();
  await expect(page.locator(".share-feedback")).toContainText(
    /Copied|Copy failed/,
  );
  await expect(
    page.getByRole("link", { name: "Share on LinkedIn" }),
  ).toHaveAttribute("href", /linkedin\.com\/sharing\/share-offsite/);
});
