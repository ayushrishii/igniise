import { afterEach, describe, expect, it, vi } from "vitest";
import {
  closeTestWorkflowStores,
  createTestWorkflowStore,
} from "~/test/workflow-store";
import {
  confirmSubscription,
  requestSubscription,
  type SubscriptionGateway,
} from "./subscription-workflow";
import { createWorkflowToken } from "./workflow-tokens.server";
import {
  unsubscribeSubscription,
  updateSubscriptionPreferences,
} from "./subscription-workflow";

afterEach(closeTestWorkflowStores);

async function setup() {
  const store = await createTestWorkflowStore();
  const gateway: SubscriptionGateway = {
    upsert: vi.fn().mockResolvedValue({ id: "contact-1" }),
    updateTopics: vi.fn().mockResolvedValue({ id: "contact-1" }),
    unsubscribeAll: vi.fn().mockResolvedValue({ id: "contact-1" }),
    listTopics: vi.fn().mockResolvedValue(["research", "sovereign"]),
  };
  const send = vi.fn().mockResolvedValue({ id: "email-1" });
  return {
    store,
    gateway,
    send,
    origin: "http://localhost:5050",
    secret: "test-secret-at-least-32-characters",
  };
}

describe("subscription workflow", () => {
  it("sends confirmation without creating a contact before consent is confirmed", async () => {
    const dependencies = await setup();
    const result = await requestSubscription(
      { email: "reader@example.com", preference: "everything" },
      dependencies,
    );
    expect(result.status).toBe("pending");
    expect(dependencies.gateway.upsert).not.toHaveBeenCalled();
    expect(dependencies.send).toHaveBeenCalledOnce();
    expect(dependencies.send.mock.calls[0][0].html).toContain(
      "/subscribe/confirm?token=",
    );
  });

  it("confirms both topics and prevents replay", async () => {
    const dependencies = await setup();
    const pending = await requestSubscription(
      { email: "reader@example.com", preference: "everything" },
      dependencies,
    );
    const confirmed = await confirmSubscription(pending.token, dependencies);
    expect(confirmed.email).toBe("reader@example.com");
    expect(dependencies.gateway.upsert).toHaveBeenCalledWith(
      "reader@example.com",
      ["research", "sovereign"],
    );
    expect(dependencies.send).toHaveBeenCalledTimes(2);
    expect(dependencies.send.mock.calls[1][0].html).toContain(
      "/subscribe/unsubscribe?token=",
    );
    await expect(
      confirmSubscription(pending.token, dependencies),
    ).rejects.toThrow("Invalid or expired link");
  });

  it("updates selected topics once and prevents preference-token replay", async () => {
    const dependencies = await setup();
    const token = await createWorkflowToken(dependencies.store, {
      purpose: "preferences",
      email: "reader@example.com",
      payload: {},
      secret: dependencies.secret,
      ttlMinutes: 10,
    });
    await updateSubscriptionPreferences(token, ["research"], dependencies);
    expect(dependencies.gateway.updateTopics).toHaveBeenCalledWith(
      "reader@example.com",
      ["research"],
    );
    await expect(
      updateSubscriptionPreferences(token, ["research"], dependencies),
    ).rejects.toThrow("Invalid or expired link");
  });

  it("globally unsubscribes a contact once", async () => {
    const dependencies = await setup();
    const token = await createWorkflowToken(dependencies.store, {
      purpose: "unsubscribe",
      email: "reader@example.com",
      payload: {},
      secret: dependencies.secret,
      ttlMinutes: 10,
    });
    await unsubscribeSubscription(token, dependencies);
    expect(dependencies.gateway.unsubscribeAll).toHaveBeenCalledWith(
      "reader@example.com",
    );
    await expect(unsubscribeSubscription(token, dependencies)).rejects.toThrow(
      "Invalid or expired link",
    );
  });
});
