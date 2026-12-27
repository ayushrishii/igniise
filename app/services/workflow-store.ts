import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import {
  drizzle,
  type BetterSQLite3Database,
} from "drizzle-orm/better-sqlite3";
import type Database from "better-sqlite3";

export const workflowTokens = sqliteTable("workflow_tokens", {
  tokenHash: text("token_hash").primaryKey(),
  purpose: text("purpose").notNull(),
  email: text("email").notNull(),
  payload: text("payload").notNull(),
  expiresAt: integer("expires_at").notNull(),
  usedAt: integer("used_at"),
  createdAt: integer("created_at").notNull(),
});

export const rateLimits = sqliteTable("rate_limits", {
  key: text("key").primaryKey(),
  windowStartedAt: integer("window_started_at").notNull(),
  count: integer("count").notNull(),
});

export const submissionAudit = sqliteTable("submission_audit", {
  id: text("id").primaryKey(),
  category: text("category").notNull(),
  context: text("context").notNull(),
  deliveryId: text("delivery_id"),
  createdAt: integer("created_at").notNull(),
});

const schema = { workflowTokens, rateLimits, submissionAudit };
export type WorkflowDatabase = BetterSQLite3Database<typeof schema>;

export function createWorkflowStore(sqlite: Database.Database) {
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS workflow_tokens (
      token_hash TEXT PRIMARY KEY,
      purpose TEXT NOT NULL,
      email TEXT NOT NULL,
      payload TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      used_at INTEGER,
      created_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS workflow_tokens_email_idx ON workflow_tokens(email);
    CREATE INDEX IF NOT EXISTS workflow_tokens_expiry_idx ON workflow_tokens(expires_at);
    CREATE TABLE IF NOT EXISTS rate_limits (
      key TEXT PRIMARY KEY,
      window_started_at INTEGER NOT NULL,
      count INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS submission_audit (
      id TEXT PRIMARY KEY,
      category TEXT NOT NULL,
      context TEXT NOT NULL,
      delivery_id TEXT,
      created_at INTEGER NOT NULL
    );
  `);
  return drizzle(sqlite, { schema });
}
