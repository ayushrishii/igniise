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
