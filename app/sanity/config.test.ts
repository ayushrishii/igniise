import { describe, expect, it } from "vitest";
import { contentStoreFromEnvironment, safePreviewRedirect } from "./config";

describe("Sanity configuration", () => {
  it("uses the local editorial store until project configuration exists", () => {
    expect(contentStoreFromEnvironment({})).toBe("local");
    expect(
      contentStoreFromEnvironment({
        SANITY_PROJECT_ID: "project",
        SANITY_DATASET: "production",
      }),
    ).toBe("sanity");
  });

  it("accepts only same-origin preview redirects", () => {
    expect(
      safePreviewRedirect("/research/the-mandate", "http://localhost:5050"),
    ).toBe("/research/the-mandate");
    expect(
      safePreviewRedirect(
        "https://malicious.example/path",
        "http://localhost:5050",
      ),
    ).toBe("/");
    expect(
      safePreviewRedirect("//malicious.example/path", "http://localhost:5050"),
    ).toBe("/");
  });
});
