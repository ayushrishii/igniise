import { eq } from "drizzle-orm";
import { rateLimits, type WorkflowDatabase } from "./workflow-store";

export async function checkRateLimit(
  store: WorkflowDatabase,
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
) {
  return store.transaction(async (transaction) => {
    const rows = await transaction
      .select()
      .from(rateLimits)
      .where(eq(rateLimits.key, key))
      .limit(1)
      .for("update");
    const current = rows[0];
    if (!current || now - current.windowStartedAt >= windowMs) {
      await transaction
        .insert(rateLimits)
        .values({ key, windowStartedAt: now, count: 1 })
        .onConflictDoUpdate({
          target: rateLimits.key,
          set: { windowStartedAt: now, count: 1 },
        });
      return true;
    }
    if (current.count >= limit) return false;
    await transaction
      .update(rateLimits)
      .set({ count: current.count + 1 })
      .where(eq(rateLimits.key, key));
    return true;
  });
}
