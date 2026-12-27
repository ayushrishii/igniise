import { describe, expect, it, vi } from "vitest";
import { trackEvent } from "./analytics";

describe("privacy-conscious analytics", () => {
  it("sends only a named event when Plausible is available", () => {
    window.plausible = vi.fn();
    trackEvent("Subscription Confirmed");
    expect(window.plausible).toHaveBeenCalledWith("Subscription Confirmed");
  });

  it("does nothing when analytics is not configured", () => {
    delete window.plausible;
    expect(() => trackEvent("Executive Brief Download")).not.toThrow();
  });
});
