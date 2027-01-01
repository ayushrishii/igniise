import { topicsForPreference } from "~/lib/forms";
import type { WorkflowDatabase } from "./workflow-store";
import {
  consumeWorkflowToken,
  createWorkflowToken,
  readWorkflowToken,
} from "./workflow-tokens.server";

export type TopicSlug = "research" | "sovereign";
export type SubscriptionPreference = "research" | "sovereign" | "everything";

export interface SubscriptionGateway {
  upsert(email: string, topics: readonly TopicSlug[]): Promise<{ id: string }>;
  updateTopics(
    email: string,
    topics: readonly TopicSlug[],
  ): Promise<{ id: string }>;
  unsubscribeAll(email: string): Promise<{ id: string }>;
  listTopics(email: string): Promise<TopicSlug[]>;
}

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  idempotencyKey?: string;
}

export interface WorkflowDependencies {
  store: WorkflowDatabase;
  gateway: SubscriptionGateway;
  send: (message: EmailMessage) => Promise<{ id: string }>;
  origin: string;
  secret: string;
}

const emailShell = (
  title: string,
  body: string,
  action: { url: string; label: string },
  secondary?: { url: string; label: string },
) =>
  `<!doctype html><html lang="en"><body style="margin:0;background:#f5f5f1;color:#17191d;font-family:Arial,sans-serif"><main style="max-width:600px;margin:auto;padding:48px 24px"><p style="font-size:13px;letter-spacing:1px;text-transform:uppercase">igniise.</p><h1 style="font-size:36px;line-height:1.1">${title}</h1><p style="font-size:17px;line-height:1.6">${body}</p><p><a href="${action.url}" style="display:inline-block;background:#2944f0;color:#f5f5f1;padding:16px 22px;text-decoration:none">${action.label}</a></p><p style="font-size:13px;color:#555b63">If the button does not work, copy this URL: ${action.url}</p>${secondary ? `<p style="font-size:13px"><a href="${secondary.url}">${secondary.label}</a></p>` : ""}</main></body></html>`;

export async function requestSubscription(
  input: { email: string; preference: SubscriptionPreference },
  dependencies: WorkflowDependencies,
) {
  const token = await createWorkflowToken(dependencies.store, {
    purpose: "subscribe",
    email: input.email,
    payload: { preference: input.preference },
    secret: dependencies.secret,
    ttlMinutes: 60,
  });
  const url = `${dependencies.origin}/subscribe/confirm?token=${token}`;
  await dependencies.send({
    to: input.email,
    subject: "Confirm your igniise subscription",
    html: emailShell(
      "Confirm your subscription",
      "Confirm your email to receive the selected igniise research updates. This link expires in 60 minutes.",
      { url, label: "Confirm subscription" },
    ),
    idempotencyKey: `subscribe-${token}`,
  });
  return { status: "pending" as const, token };
}

export async function confirmSubscription(
  token: string,
  dependencies: WorkflowDependencies,
) {
  const pending = await readWorkflowToken(
    dependencies.store,
    token,
    "subscribe",
    dependencies.secret,
  );
  if (
    !pending ||
    !["research", "sovereign", "everything"].includes(
      String(pending.payload.preference),
    )
  ) {
    throw new Error("Invalid or expired link");
  }
  const preference = pending.payload.preference as SubscriptionPreference;
  const topics = topicsForPreference(preference);
  await dependencies.gateway.upsert(pending.email, topics);

  const manageToken = await createWorkflowToken(dependencies.store, {
    purpose: "preferences",
    email: pending.email,
    payload: {},
    secret: dependencies.secret,
    ttlMinutes: 60 * 24 * 7,
  });
  const manageUrl = `${dependencies.origin}/subscribe/preferences?token=${manageToken}`;
  const unsubscribeToken = await createWorkflowToken(dependencies.store, {
    purpose: "unsubscribe",
    email: pending.email,
    payload: {},
    secret: dependencies.secret,
    ttlMinutes: 60 * 24 * 30,
  });
  const unsubscribeUrl = `${dependencies.origin}/subscribe/unsubscribe?token=${unsubscribeToken}`;
  await dependencies.send({
    to: pending.email,
    subject: "Welcome to igniise",
    html: emailShell(
      "You’re subscribed",
      "You will receive the selected updates about active research, revised assumptions, and new verdicts. No daily market noise.",
      { url: manageUrl, label: "Manage preferences" },
      { url: unsubscribeUrl, label: "Unsubscribe from everything" },
    ),
    idempotencyKey: `welcome-${token}`,
  });

  if (
    !(await consumeWorkflowToken(
      dependencies.store,
      token,
      "subscribe",
      dependencies.secret,
    ))
  ) {
    throw new Error("Invalid or expired link");
  }
  return { email: pending.email, preference, manageToken };
}

export async function updateSubscriptionPreferences(
  token: string,
  topics: readonly TopicSlug[],
  dependencies: WorkflowDependencies,
) {
  const pending = await readWorkflowToken(
    dependencies.store,
    token,
    "preferences",
    dependencies.secret,
  );
  if (!pending) throw new Error("Invalid or expired link");
  await dependencies.gateway.updateTopics(pending.email, topics);
  if (
    !(await consumeWorkflowToken(
      dependencies.store,
      token,
      "preferences",
      dependencies.secret,
    ))
  )
    throw new Error("Invalid or expired link");
  return { email: pending.email, topics };
}

export async function unsubscribeSubscription(
  token: string,
  dependencies: WorkflowDependencies,
) {
  const pending = await readWorkflowToken(
    dependencies.store,
    token,
    "unsubscribe",
    dependencies.secret,
  );
  if (!pending) throw new Error("Invalid or expired link");
  await dependencies.gateway.unsubscribeAll(pending.email);
  if (
    !(await consumeWorkflowToken(
      dependencies.store,
      token,
      "unsubscribe",
      dependencies.secret,
    ))
  )
    throw new Error("Invalid or expired link");
  return { email: pending.email };
}
