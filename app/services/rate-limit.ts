import { sql } from "drizzle-orm";
import type { WorkflowDatabase } from "./workflow-store";

export async function checkRateLimit(
  store: WorkflowDatabase,
  key: string,
  limit: number,
  windowMs: number,
  now = Date.now(),
) {
  const result = (await store.execute(sql`
    INSERT INTO rate_limits (key, window_started_at, count)
    VALUES (${key}, ${now}, 1)
    ON CONFLICT (key) DO UPDATE SET
      window_started_at = CASE
        WHEN ${now} - rate_limits.window_started_at >= ${windowMs}
          THEN ${now}
        ELSE rate_limits.window_started_at
      END,
      count = CASE
        WHEN ${now} - rate_limits.window_started_at >= ${windowMs}
          THEN 1
        WHEN rate_limits.count <= ${limit}
          THEN rate_limits.count + 1
        ELSE rate_limits.count
      END
    RETURNING (count <= ${limit}) AS allowed
  `)) as { rows: Array<{ allowed: boolean }> };
  return result.rows[0]?.allowed === true;
}
