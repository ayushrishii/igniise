import { describe, expect, it, vi } from "vitest";
import { track } from "@vercel/analytics/react";
import { trackEvent } from "./analytics";

vi.mock("@vercel/analytics/react", () => ({
  Analytics: () => null,
  track: vi.fn(),
}));

describe("privacy-conscious analytics", () => {
  it("sends only a named event through Vercel Analytics", () => {
    trackEvent("Subscription Confirmed");
    expect(track).toHaveBeenCalledWith("Subscription Confirmed");
  });

  it("does not require analytics configuration", () => {
    expect(() => trackEvent("Executive Brief Download")).not.toThrow();
  });
});
