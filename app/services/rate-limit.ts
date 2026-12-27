import { eq } from "drizzle-orm";
import { rateLimits, type WorkflowDatabase } from "./workflow-store";

export function checkRateLimit(
  store: WorkflowDatabase,
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
) {
  return store.transaction((transaction) => {
    const rows = transaction
      .select()
      .from(rateLimits)
      .where(eq(rateLimits.key, key))
      .limit(1)
      .all();
    const current = rows.find((row) => row.key === key);
    if (!current || now - current.windowStartedAt >= windowMs) {
      transaction
        .insert(rateLimits)
        .values({ key, windowStartedAt: now, count: 1 })
        .onConflictDoUpdate({
          target: rateLimits.key,
          set: { windowStartedAt: now, count: 1 },
        })
        .run();
      return true;
    }
    if (current.count >= limit) return false;
    transaction
      .update(rateLimits)
      .set({ count: current.count + 1 })
      .where(eq(rateLimits.key, key))
      .run();
    return true;
  });
}
