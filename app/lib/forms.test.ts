import { describe, expect, it } from "vitest";
import {
  parseParticipation,
  parseSubscription,
  topicsForPreference,
} from "./forms";
import { isSameOriginMutation } from "./security";

describe("subscription input", () => {
  it("normalizes email and maps Everything to both editorial topics", () => {
    const result = parseSubscription({
      email: " Reader@Example.COM ",
      preference: "everything",
    });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.email).toBe("reader@example.com");
    expect(topicsForPreference("everything")).toEqual([
      "research",
      "sovereign",
    ]);
    expect(topicsForPreference("research")).toEqual(["research"]);
  });

  it("rejects invalid email and unknown preferences", () => {
    expect(
      parseSubscription({ email: "not-an-email", preference: "everything" })
        .success,
    ).toBe(false);
    expect(
      parseSubscription({ email: "reader@example.com", preference: "paid" })
        .success,
    ).toBe(false);
  });
});

describe("participation input", () => {
  it("accepts a bounded structured challenge", () => {
    const result = parseParticipation({
      category: "challenge",
      name: "Reader",
      email: "reader@example.com",
      message: "The power-delivery claim needs project evidence.",
      context: "powering-intelligence",
    });
    expect(result.success).toBe(true);
  });

  it("rejects short messages and unknown categories", () => {
    expect(
      parseParticipation({
        category: "challenge",
        name: "Reader",
        email: "reader@example.com",
        message: "Short",
        context: "",
      }).success,
    ).toBe(false);
    expect(
      parseParticipation({
        category: "other",
        name: "Reader",
        email: "reader@example.com",
        message: "This is a sufficiently long message.",
        context: "",
      }).success,
    ).toBe(false);
  });
});

describe("mutation security", () => {
  it("accepts a matching Origin and rejects cross-origin requests", () => {
    expect(
      isSameOriginMutation(
        new Request("http://localhost:5050/subscribe", {
          method: "POST",
          headers: { Origin: "http://localhost:5050" },
        }),
      ),
    ).toBe(true);
    expect(
      isSameOriginMutation(
        new Request("http://localhost:5050/subscribe", {
          method: "POST",
          headers: { Origin: "https://evil.example" },
        }),
      ),
    ).toBe(false);
  });
});
