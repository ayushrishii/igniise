import { render, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import * as analytics from "./analytics";

const originalEnvironment = { ...process.env };

describe("Vercel Analytics", () => {
  beforeEach(() => {
    document.head.innerHTML = "";
  });

  afterEach(() => {
    process.env = { ...originalEnvironment };
  });

  it("does not inject a Vercel-only script outside Vercel", () => {
    delete process.env.VERCEL;
    render(<analytics.WebAnalytics />);

    expect(document.head.querySelector("script")).toBeNull();
  });

  it("injects the page-view script on Vercel", async () => {
    process.env.VERCEL = "1";
    render(<analytics.WebAnalytics />);

    await waitFor(() =>
      expect(
        document.head.querySelector(
          'script[src="https://va.vercel-scripts.com/v1/script.debug.js"]',
        ),
      ).not.toBeNull(),
    );
    const script = document.head.querySelector<HTMLScriptElement>(
      'script[src="https://va.vercel-scripts.com/v1/script.debug.js"]',
    );
    expect(script?.defer).toBe(true);
    expect(script?.dataset.sdkn).toBe("@vercel/analytics/react");
  });
});
