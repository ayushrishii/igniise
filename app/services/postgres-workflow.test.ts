import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { describe, expect, it } from "vitest";
import { checkRateLimit } from "./rate-limit";
import {
  createWorkflowStore,
  workflowSchema,
  workflowTokens,
} from "./workflow-store";
import {
  consumeWorkflowToken,
  createWorkflowToken,
} from "./workflow-tokens.server";

async function setup() {
  const client = new PGlite();
  const store = await createWorkflowStore(
    drizzle(client, { schema: workflowSchema }),
  );
  return { client, store };
}

describe("managed Postgres workflows", () => {
  it("initializes schema and allows exactly one concurrent token consume", async () => {
    const { client, store } = await setup();
    const secret = "test-secret-at-least-32-characters";
    const token = await createWorkflowToken(store, {
      purpose: "subscribe",
      email: "reader@example.com",
      payload: { preference: "research" },
      secret,
      ttlMinutes: 10,
    });
    const results = await Promise.all([
      consumeWorkflowToken(store, token, "subscribe", secret),
      consumeWorkflowToken(store, token, "subscribe", secret),
    ]);
    expect(results.filter(Boolean)).toHaveLength(1);
    expect(await store.select().from(workflowTokens)).toHaveLength(1);
    await client.close();
  });

  it("never exceeds the rate limit under concurrent requests", async () => {
    const { client, store } = await setup();
    const now = 1_000_000;
    const results = await Promise.all(
      Array.from({ length: 8 }, () =>
        checkRateLimit(store, "subscribe:local", 2, 60_000, now),
      ),
    );
    expect(results.filter(Boolean)).toHaveLength(2);
    await client.close();
  });
});
