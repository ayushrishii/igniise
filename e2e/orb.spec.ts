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
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(warnings).toEqual([]);
});

test("the full-bleed orb shares ambient pause and follows the site theme", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".logo-orb-hero")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await expect(page.locator(".preloader")).toHaveCount(0, { timeout: 10_000 });
  const hero = await page.locator(".hero-grid").boundingBox();
  const canvas = await page.locator("canvas.logo-orb-canvas").boundingBox();
  expect(
    Math.abs((canvas?.width ?? 0) - (hero?.width ?? 0)),
  ).toBeLessThanOrEqual(1);
  expect(
    Math.abs((canvas?.height ?? 0) - (hero?.height ?? 0)),
  ).toBeLessThanOrEqual(1);
  await expect(page.locator("h1")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Inspect the investigation" }),
  ).toBeVisible();
  await expect(page.locator(".research-schematic")).toHaveCount(0);

  await page.getByRole("button", { name: "Pause ambient motion" }).click();
  await expect(page.locator(".hero-gradient")).toHaveAttribute(
    "data-paused",
    "true",
  );
  await expect(page.locator(".logo-orb-hero")).toHaveAttribute(
    "data-paused",
    "true",
  );
  const lightBackground = await page
    .locator(".logo-orb-hero")
    .evaluate((node) =>
      getComputedStyle(node).getPropertyValue("--orb-background"),
    );
  await page.getByRole("button", { name: "Switch to dark mode" }).click();
  const darkBackground = await page
    .locator(".logo-orb-hero")
    .evaluate((node) =>
      getComputedStyle(node).getPropertyValue("--orb-background"),
    );
  expect(darkBackground).not.toBe(lightBackground);
});

test("reduced motion renders a static orb with keyboard-safe fallbacks", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".logo-orb-hero")).toHaveAttribute(
    "data-ready",
    "true",
  );
  const canvas = page.locator("canvas.logo-orb-canvas");
  const pixelHash = () =>
    canvas.evaluate((node) => {
      const element = node as HTMLCanvasElement;
      const gl = element.getContext("webgl")!;
      const pixels = new Uint8Array(element.width * element.height * 4);
      gl.readPixels(
        0,
        0,
        element.width,
        element.height,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        pixels,
      );
      let hash = 2166136261;
      for (const pixel of pixels) hash = Math.imul(hash ^ pixel, 16777619);
      return hash;
    });
  const first = await pixelHash();
  await page.waitForTimeout(300);
  const second = await pixelHash();
  expect(second).toBe(first);
  await canvas.focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Space");
  await page.waitForTimeout(200);
  expect(await pixelHash()).toBe(second);
});

test("a missing WebGL context shows the static monogram", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      if (type === "webgl") return null;
      return original.call(this, type, ...args);
    } as typeof original;
  });
  await page.goto("/");
  await expect(page.locator(".logo-orb-fallback")).toBeVisible();
  await expect(page.locator("canvas.logo-orb-canvas")).toHaveCount(0);
});

test("offscreen and hidden states stop WebGL draw calls", async ({ page }) => {
  await page.addInitScript(`
    window.__orbDrawCalls = 0;
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      const context = original.call(this, type, ...args);
      if (type === "webgl" && context && !context.__orbInstrumented) {
        context.__orbInstrumented = true;
        const draw = context.drawArrays;
        context.drawArrays = function (...drawArgs) {
          window.__orbDrawCalls += 1;
          return draw.apply(this, drawArgs);
        };
      }
      return context;
    };
  `);
  await page.goto("/");
  await expect(page.locator(".logo-orb-hero")).toHaveAttribute(
    "data-ready",
    "true",
  );
  await expect(page.locator(".preloader")).toHaveCount(0, { timeout: 10_000 });
  await page.waitForTimeout(250);
  const running = await page.evaluate(
    () => (window as unknown as { __orbDrawCalls: number }).__orbDrawCalls,
  );
  expect(running).toBeGreaterThan(0);
  await page.evaluate(() =>
    window.scrollTo(0, document.documentElement.scrollHeight),
  );
  await page.waitForTimeout(200);
  const offscreen = await page.evaluate(
    () => (window as unknown as { __orbDrawCalls: number }).__orbDrawCalls,
  );
  await page.waitForTimeout(250);
  expect(
    await page.evaluate(
      () => (window as unknown as { __orbDrawCalls: number }).__orbDrawCalls,
    ),
  ).toBe(offscreen);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      get: () => true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await page.goto("/research");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("/");
  await expect(page.locator(".logo-orb-hero")).toHaveAttribute(
    "data-ready",
    "true",
  );
});
