import Database from "better-sqlite3";
import { describe, expect, it } from "vitest";
import { createWorkflowStore, type WorkflowDatabase } from "./workflow-store";
import {
  createWorkflowToken,
  readWorkflowToken,
  consumeWorkflowToken,
} from "./workflow-tokens.server";

function setup(): WorkflowDatabase {
  const sqlite = new Database(":memory:");
  return createWorkflowStore(sqlite);
}

describe("workflow tokens", () => {
  it("reads a valid token without consuming it", () => {
    const store = setup();
    const token = createWorkflowToken(store, {
      purpose: "subscribe",
      email: "reader@example.com",
      payload: { preference: "research" },
      secret: "test-secret-at-least-32-characters",
      ttlMinutes: 10,
    });
    expect(
      readWorkflowToken(
        store,
        token,
        "subscribe",
        "test-secret-at-least-32-characters",
      )?.email,
    ).toBe("reader@example.com");
    expect(
      readWorkflowToken(
        store,
        token,
        "subscribe",
        "test-secret-at-least-32-characters",
      ),
    ).not.toBeNull();
  });

  it("consumes a token once and enforces its purpose", () => {
    const store = setup();
    const secret = "test-secret-at-least-32-characters";
    const token = createWorkflowToken(store, {
      purpose: "subscribe",
      email: "reader@example.com",
      payload: {},
      secret,
      ttlMinutes: 10,
    });
    expect(readWorkflowToken(store, token, "preferences", secret)).toBeNull();
    expect(consumeWorkflowToken(store, token, "subscribe", secret)?.email).toBe(
      "reader@example.com",
    );
    expect(consumeWorkflowToken(store, token, "subscribe", secret)).toBeNull();
  });

  it("rejects expired tokens", () => {
    const store = setup();
    const secret = "test-secret-at-least-32-characters";
    const token = createWorkflowToken(store, {
      purpose: "subscribe",
      email: "reader@example.com",
      payload: {},
      secret,
      ttlMinutes: -1,
    });
    expect(readWorkflowToken(store, token, "subscribe", secret)).toBeNull();
  });
});
