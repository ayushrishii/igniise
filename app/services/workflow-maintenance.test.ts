import Database from "better-sqlite3";
import { expect, it } from "vitest";
import { cleanupWorkflowStore } from "./workflow-maintenance";
import { createWorkflowStore, workflowTokens } from "./workflow-store";
import { createWorkflowToken } from "./workflow-tokens.server";

it("removes expired workflow tokens after their retention window", () => {
  const store = createWorkflowStore(new Database(":memory:"));
  createWorkflowToken(store, {
    purpose: "subscribe",
    email: "reader@example.com",
    payload: {},
    secret: "test-secret-at-least-32-characters",
    ttlMinutes: -60 * 24 * 31,
  });
  expect(store.select().from(workflowTokens).all()).toHaveLength(1);
  cleanupWorkflowStore(store);
  expect(store.select().from(workflowTokens).all()).toHaveLength(0);
});
