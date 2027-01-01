import { lt } from "drizzle-orm";
import {
  rateLimits,
  workflowTokens,
  type WorkflowDatabase,
} from "./workflow-store";

export async function cleanupWorkflowStore(
  store: WorkflowDatabase,
  now = Date.now(),
) {
  await store
    .delete(workflowTokens)
    .where(lt(workflowTokens.expiresAt, now - 30 * 24 * 60 * 60 * 1000));
  await store
    .delete(rateLimits)
    .where(lt(rateLimits.windowStartedAt, now - 24 * 60 * 60 * 1000));
}
