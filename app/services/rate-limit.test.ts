import { afterEach, describe, expect, it } from "vitest";
import {
  closeTestWorkflowStores,
  createTestWorkflowStore,
} from "~/test/workflow-store";
import { checkRateLimit } from "./rate-limit";

afterEach(closeTestWorkflowStores);

describe("rate limiting", () => {
  it("bounds each key within a fixed window and resets after expiry", async () => {
    const store = await createTestWorkflowStore();
    const now = 1_000_000;
    expect(await checkRateLimit(store, "subscribe:local", 2, 60_000, now)).toBe(
      true,
    );
    expect(
      await checkRateLimit(store, "subscribe:local", 2, 60_000, now + 1),
    ).toBe(true);
    expect(
      await checkRateLimit(store, "subscribe:local", 2, 60_000, now + 2),
    ).toBe(false);
    expect(
      await checkRateLimit(store, "subscribe:local", 2, 60_000, now + 60_001),
    ).toBe(true);
  });

  it("does not require driver transactions", async () => {
    const store = await createTestWorkflowStore();
    Object.defineProperty(store, "transaction", {
      value: () => {
        throw new Error("No transactions support in neon-http driver");
      },
    });

    expect(await checkRateLimit(store, "subscribe:neon", 1, 60_000)).toBe(true);
  });
});
