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
  });

  it("retains same-origin framing protection outside Studio", () => {
    const headers = root.headers();

    expect(headers["X-Frame-Options"]).toBe("SAMEORIGIN");
    expect(headers).not.toHaveProperty("Content-Security-Policy");
  });
});
