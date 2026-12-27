import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/research",
  "/research/the-mandate",
  "/investigations/powering-intelligence",
  "/subscribe",
  "/participate",
];

for (const width of [375, 768, 1024, 1440]) {
  test(`key routes reflow without page overflow at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      await page.goto(route);
      const dimensions = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
      }));
      expect(
        dimensions.content,
        `${route} overflows at ${width}px`,
      ).toBeLessThanOrEqual(dimensions.viewport);
    }
  });
}
