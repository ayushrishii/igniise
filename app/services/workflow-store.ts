import { sql } from "drizzle-orm";
import {
  bigint,
  pgTable,
  text,
  type PgDatabase,
  type PgQueryResultHKT,
} from "drizzle-orm/pg-core";

export const workflowTokens = pgTable("workflow_tokens", {
  tokenHash: text("token_hash").primaryKey(),
  purpose: text("purpose").notNull(),
  email: text("email").notNull(),
  payload: text("payload").notNull(),
  expiresAt: bigint("expires_at", { mode: "number" }).notNull(),
  usedAt: bigint("used_at", { mode: "number" }),
  createdAt: bigint("created_at", { mode: "number" }).notNull(),
});

export const rateLimits = pgTable("rate_limits", {
  key: text("key").primaryKey(),
  windowStartedAt: bigint("window_started_at", { mode: "number" }).notNull(),
  count: bigint("count", { mode: "number" }).notNull(),
});

export const submissionAudit = pgTable("submission_audit", {
  id: text("id").primaryKey(),
  category: text("category").notNull(),
  context: text("context").notNull(),
  deliveryId: text("delivery_id"),
  createdAt: bigint("created_at", { mode: "number" }).notNull(),
});

export const workflowSchema = { workflowTokens, rateLimits, submissionAudit };
export type WorkflowDatabase = PgDatabase<
  PgQueryResultHKT,
  typeof workflowSchema
>;

export async function createWorkflowStore(database: WorkflowDatabase) {
  await database.execute(sql`
    CREATE TABLE IF NOT EXISTS workflow_tokens (
      token_hash TEXT PRIMARY KEY,
      purpose TEXT NOT NULL,
      email TEXT NOT NULL,
      payload TEXT NOT NULL,
      expires_at BIGINT NOT NULL,
      used_at BIGINT,
      created_at BIGINT NOT NULL
    )
  `);
  await database.execute(sql`
    CREATE INDEX IF NOT EXISTS workflow_tokens_email_idx ON workflow_tokens(email)
  `);
  await database.execute(sql`
    CREATE INDEX IF NOT EXISTS workflow_tokens_expiry_idx ON workflow_tokens(expires_at)
  `);
  await database.execute(sql`
    CREATE TABLE IF NOT EXISTS rate_limits (
      key TEXT PRIMARY KEY,
      window_started_at BIGINT NOT NULL,
      count BIGINT NOT NULL
    )
  `);
  await database.execute(sql`
    CREATE TABLE IF NOT EXISTS submission_audit (
      id TEXT PRIMARY KEY,
      category TEXT NOT NULL,
      context TEXT NOT NULL,
      delivery_id TEXT,
      created_at BIGINT NOT NULL
    )
  `);
  return database;
}
