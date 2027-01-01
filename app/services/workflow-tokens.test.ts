import { afterEach, describe, expect, it } from "vitest";
import {
  closeTestWorkflowStores,
  createTestWorkflowStore,
} from "~/test/workflow-store";
import type { WorkflowDatabase } from "./workflow-store";
import {
  createWorkflowToken,
  readWorkflowToken,
  consumeWorkflowToken,
} from "./workflow-tokens.server";

afterEach(closeTestWorkflowStores);

function setup(): Promise<WorkflowDatabase> {
  return createTestWorkflowStore();
}

describe("workflow tokens", () => {
  it("reads a valid token without consuming it", async () => {
    const store = await setup();
    const token = await createWorkflowToken(store, {
      purpose: "subscribe",
      email: "reader@example.com",
      payload: { preference: "research" },
      secret: "test-secret-at-least-32-characters",
      ttlMinutes: 10,
    });
    expect(
      (
        await readWorkflowToken(
          store,
          token,
          "subscribe",
          "test-secret-at-least-32-characters",
        )
      )?.email,
    ).toBe("reader@example.com");
    expect(
      await readWorkflowToken(
        store,
        token,
        "subscribe",
        "test-secret-at-least-32-characters",
      ),
    ).not.toBeNull();
  });

  it("consumes a token once and enforces its purpose", async () => {
    const store = await setup();
    const secret = "test-secret-at-least-32-characters";
    const token = await createWorkflowToken(store, {
      purpose: "subscribe",
      email: "reader@example.com",
      payload: {},
      secret,
      ttlMinutes: 10,
    });
    expect(
      await readWorkflowToken(store, token, "preferences", secret),
    ).toBeNull();
    expect(
      (await consumeWorkflowToken(store, token, "subscribe", secret))?.email,
    ).toBe("reader@example.com");
    expect(
      await consumeWorkflowToken(store, token, "subscribe", secret),
    ).toBeNull();
  });

  it("rejects expired tokens", async () => {
    const store = await setup();
    const secret = "test-secret-at-least-32-characters";
    const token = await createWorkflowToken(store, {
      purpose: "subscribe",
      email: "reader@example.com",
      payload: {},
      secret,
      ttlMinutes: -1,
    });
    expect(
      await readWorkflowToken(store, token, "subscribe", secret),
    ).toBeNull();
  });
});
