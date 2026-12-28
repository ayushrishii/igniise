import { expect, test } from "@playwright/test";

test("renders one WebGL canvas without particle DOM nodes or warnings", async ({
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
  await page.goto("/");
  await expect(page.locator(".preloader")).toHaveCount(0, { timeout: 10_000 });
  await expect(page.locator(".logo-orb-hero")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const canvas = page.locator("canvas.logo-orb-canvas");
  await expect(canvas).toBeVisible();
  expect(
    await canvas.evaluate((node) => {
      const gl = (node as HTMLCanvasElement).getContext("webgl");
      return gl?.getParameter(gl.MAX_VERTEX_ATTRIBS);
    }),
  ).toBeGreaterThanOrEqual(4);
  await expect(page.locator(".logo-orb-particle")).toHaveCount(0);
  expect(warnings).toEqual([]);
});

test("hover, drag, and click animate the orb without application warnings", async ({
  page,
}) => {
  const warnings: string[] = [];
  page.on("console", (message) => {
    if (
      ["warning", "error"].includes(message.type()) &&
      !message.text().includes("GL Driver Message") &&
      !message.text().includes("Reduced Motion enabled")
    )
      warnings.push(message.text());
  });
  page.on("pageerror", (error) => warnings.push(error.message));
  await page.goto("/");
  await expect(page.locator(".logo-orb-hero")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await expect(page.locator(".preloader")).toHaveCount(0, { timeout: 10_000 });
  const canvas = page.locator("canvas.logo-orb-canvas");
  const bounds = await canvas.boundingBox();
  if (!bounds) throw new Error("Orb canvas has no bounds");
  const x = bounds.x + bounds.width * 0.53;
  const y = bounds.y + bounds.height * 0.47;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 120, y + 30, { steps: 12 });
  await page.mouse.up();
  await page.mouse.click(x - 40, y + 20);
  await page.waitForTimeout(600);
  await expect(canvas).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
  ).toBe(true);
  expect(warnings).toEqual([]);
});
