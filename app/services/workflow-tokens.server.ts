import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { and, eq, gt, isNull } from "drizzle-orm";
import { workflowTokens, type WorkflowDatabase } from "./workflow-store";

export type WorkflowPurpose =
  "subscribe" | "preferences" | "unsubscribe" | "manage";

function digest(token: string, secret: string) {
  return createHmac("sha256", secret).update(token).digest();
}

function matches(left: Buffer, right: Buffer) {
  return left.length === right.length && timingSafeEqual(left, right);
}

async function readValidRow(
  store: WorkflowDatabase,
  token: string,
  purpose: WorkflowPurpose,
  secret: string,
) {
  const rows = await store
    .select()
    .from(workflowTokens)
    .where(eq(workflowTokens.tokenHash, digest(token, secret).toString("hex")))
    .limit(1);
  const row = rows[0];
  if (
    !row ||
    row.purpose !== purpose ||
    row.usedAt !== null ||
    row.expiresAt <= Date.now()
  )
    return null;
  const expected = digest(token, secret);
  if (!matches(Buffer.from(row.tokenHash, "hex"), expected)) return null;
  return row;
}

export async function createWorkflowToken(
  store: WorkflowDatabase,
  options: {
    purpose: WorkflowPurpose;
    email: string;
    payload: Record<string, unknown>;
    secret: string;
    ttlMinutes: number;
  },
) {
  const token = randomBytes(32).toString("base64url");
  await store.insert(workflowTokens).values({
    tokenHash: digest(token, options.secret).toString("hex"),
    purpose: options.purpose,
    email: options.email,
    payload: JSON.stringify(options.payload),
    expiresAt: Date.now() + options.ttlMinutes * 60_000,
    createdAt: Date.now(),
  });
  return token;
}

export async function readWorkflowToken(
  store: WorkflowDatabase,
  token: string,
  purpose: WorkflowPurpose,
  secret: string,
) {
  const row = await readValidRow(store, token, purpose, secret);
  return row
    ? { ...row, payload: JSON.parse(row.payload) as Record<string, unknown> }
    : null;
}

export async function consumeWorkflowToken(
  store: WorkflowDatabase,
  token: string,
  purpose: WorkflowPurpose,
  secret: string,
) {
  const rows = await store
    .update(workflowTokens)
    .set({ usedAt: Date.now() })
    .where(
      and(
        eq(workflowTokens.tokenHash, digest(token, secret).toString("hex")),
        eq(workflowTokens.purpose, purpose),
        isNull(workflowTokens.usedAt),
        gt(workflowTokens.expiresAt, Date.now()),
      ),
    )
    .returning();
  const row = rows[0];
  if (
    !row ||
    !matches(Buffer.from(row.tokenHash, "hex"), digest(token, secret))
  )
    return null;
  return {
    ...row,
    payload: JSON.parse(row.payload) as Record<string, unknown>,
  };
}
