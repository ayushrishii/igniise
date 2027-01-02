import { describe, expect, it } from "vitest";
import * as root from "./root";
import { headers as studioHeaders } from "./routes/studio";

describe("framing security headers", () => {
  it("overrides Studio framing with a Sanity Dashboard allowlist", () => {
    const headers = studioHeaders();

    expect(headers["X-Frame-Options"]).toBe("");
    expect(headers["Content-Security-Policy"]).toBe(
      "frame-ancestors 'self' https://*.sanity.io",
    );
    expect(headers).toMatchObject({
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Cross-Origin-Opener-Policy": "same-origin-allow-popups",
      "Cache-Control": "public, max-age=0, must-revalidate",
      Vary: "Cookie",
    });
  });

  it("retains same-origin framing protection outside Studio", () => {
    const headers = root.headers();

    expect(headers["X-Frame-Options"]).toBe("SAMEORIGIN");
    expect(headers).not.toHaveProperty("Content-Security-Policy");
  });
});
