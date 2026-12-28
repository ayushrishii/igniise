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
