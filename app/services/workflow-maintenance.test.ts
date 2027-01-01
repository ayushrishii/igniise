import { afterEach, expect, it } from "vitest";
import {
  closeTestWorkflowStores,
  createTestWorkflowStore,
} from "~/test/workflow-store";
import { cleanupWorkflowStore } from "./workflow-maintenance";
import { workflowTokens } from "./workflow-store";
import { createWorkflowToken } from "./workflow-tokens.server";

afterEach(closeTestWorkflowStores);

it("removes expired workflow tokens after their retention window", async () => {
  const store = await createTestWorkflowStore();
  await createWorkflowToken(store, {
    purpose: "subscribe",
    email: "reader@example.com",
    payload: {},
    secret: "test-secret-at-least-32-characters",
    ttlMinutes: -60 * 24 * 31,
  });
  expect(await store.select().from(workflowTokens)).toHaveLength(1);
  await cleanupWorkflowStore(store);
  expect(await store.select().from(workflowTokens)).toHaveLength(0);
});
