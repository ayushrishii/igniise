import Database from "better-sqlite3";
import { describe, expect, it } from "vitest";
import { checkRateLimit } from "./rate-limit";
import { createWorkflowStore } from "./workflow-store";

describe("rate limiting", () => {
  it("bounds each key within a fixed window and resets after expiry", () => {
    const store = createWorkflowStore(new Database(":memory:"));
    const now = 1_000_000;
    expect(checkRateLimit(store, "subscribe:local", 2, 60_000, now)).toBe(true);
    expect(checkRateLimit(store, "subscribe:local", 2, 60_000, now + 1)).toBe(
      true,
    );
    expect(checkRateLimit(store, "subscribe:local", 2, 60_000, now + 2)).toBe(
      false,
    );
    expect(
      checkRateLimit(store, "subscribe:local", 2, 60_000, now + 60_001),
    ).toBe(true);
  });
});
