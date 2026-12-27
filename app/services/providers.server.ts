import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import Database from "better-sqlite3";
import { Resend } from "resend";
import { createWorkflowStore, type WorkflowDatabase } from "./workflow-store";
import { cleanupWorkflowStore } from "./workflow-maintenance";
import type {
  SubscriptionGateway,
  TopicSlug,
  WorkflowDependencies,
  EmailMessage,
} from "./subscription-workflow";

let store: WorkflowDatabase | undefined;

export function getWorkflowStore() {
  if (store) return store;
  const path = process.env.DATABASE_PATH || "./data/igniise.sqlite";
  mkdirSync(dirname(path), { recursive: true });
  store = createWorkflowStore(new Database(path));
  cleanupWorkflowStore(store);
  return store;
}

export function isResendConfigured() {
  return Boolean(
    process.env.RESEND_API_KEY &&
    process.env.RESEND_FROM_EMAIL &&
    process.env.RESEND_RESEARCH_TOPIC_ID &&
    process.env.RESEND_SOVEREIGN_TOPIC_ID &&
    process.env.TOKEN_SECRET &&
    process.env.TOKEN_SECRET.length >= 32,
  );
}

function getResend() {
  if (!process.env.RESEND_API_KEY) throw new Error("Resend is not configured.");
  return new Resend(process.env.RESEND_API_KEY);
}

function topicId(topic: TopicSlug) {
  const id =
    topic === "research"
      ? process.env.RESEND_RESEARCH_TOPIC_ID
      : process.env.RESEND_SOVEREIGN_TOPIC_ID;
  if (!id) throw new Error(`Resend ${topic} topic is not configured.`);
  return id;
}

async function sendEmail(message: EmailMessage) {
  const from = process.env.RESEND_FROM_EMAIL;
  if (!from) throw new Error("Resend sender is not configured.");
  const { data, error } = await getResend().emails.send(
    { from, to: message.to, subject: message.subject, html: message.html },
    {
      signal: AbortSignal.timeout(10_000),
      ...(message.idempotencyKey
        ? { idempotencyKey: message.idempotencyKey }
        : {}),
    },
  );
  if (error) throw new Error(error.message);
  return { id: data.id };
}

function getGateway(): SubscriptionGateway {
  return {
    async upsert(email, topics) {
      const resend = getResend();
      const existing = await resend.contacts.get(
        { email },
        { signal: AbortSignal.timeout(10_000) },
      );
      let id: string;
      if (existing.data) {
        const { data, error } = await resend.contacts.update(
          {
            email,
            unsubscribed: false,
          },
          { signal: AbortSignal.timeout(10_000) },
        );
        if (error) throw new Error(error.message);
        id = data.id;
      } else {
        const { data, error } = await resend.contacts.create(
          {
            email,
            unsubscribed: false,
          },
          { signal: AbortSignal.timeout(10_000) },
        );
        if (error) throw new Error(error.message);
        id = data.id;
      }
      await getGateway().updateTopics(email, topics);
      return { id };
    },
    async updateTopics(email, topics) {
      const selections: TopicSlug[] = ["research", "sovereign"];
      const { data, error } = await getResend().contacts.topics.update(
        {
          email,
          topics: selections.map((topic) => ({
            id: topicId(topic),
            subscription: topics.includes(topic) ? "opt_in" : "opt_out",
          })),
        },
        { signal: AbortSignal.timeout(10_000) },
      );
      if (error) throw new Error(error.message);
      const reactivated = await getResend().contacts.update(
        {
          email,
          unsubscribed: false,
        },
        { signal: AbortSignal.timeout(10_000) },
      );
      if (reactivated.error) throw new Error(reactivated.error.message);
      return { id: data.id };
    },
    async unsubscribeAll(email) {
      const { data, error } = await getResend().contacts.update(
        {
          email,
          unsubscribed: true,
        },
        { signal: AbortSignal.timeout(10_000) },
      );
      if (error) throw new Error(error.message);
      return { id: data.id };
    },
    async listTopics(email) {
      const { data, error } = await getResend().contacts.topics.list(
        { email },
        { signal: AbortSignal.timeout(10_000) },
      );
      if (error) throw new Error(error.message);
      const researchId = topicId("research");
      const sovereignId = topicId("sovereign");
      return data.data.flatMap((topic): TopicSlug[] => {
        if (topic.subscription !== "opt_in") return [];
        if (topic.id === researchId) return ["research"];
        if (topic.id === sovereignId) return ["sovereign"];
        return [];
      });
    },
  };
}

export function getSubscriptionDependencies(): WorkflowDependencies {
  if (!isResendConfigured())
    throw new Error("Email subscriptions are not configured.");
  return {
    store: getWorkflowStore(),
    gateway: getGateway(),
    send: sendEmail,
    origin: process.env.APP_ORIGIN || "http://localhost:5050",
    secret: process.env.TOKEN_SECRET!,
  };
}

export function isParticipationConfigured() {
  return Boolean(
    process.env.RESEND_API_KEY &&
    process.env.RESEND_FROM_EMAIL &&
    process.env.PARTICIPATION_RECIPIENT_EMAIL,
  );
}

export function getParticipationDependencies() {
  const recipient = process.env.PARTICIPATION_RECIPIENT_EMAIL;
  if (
    !process.env.RESEND_API_KEY ||
    !process.env.RESEND_FROM_EMAIL ||
    !recipient
  ) {
    throw new Error("Participation delivery is not configured.");
  }
  return { store: getWorkflowStore(), send: sendEmail, recipient };
}
