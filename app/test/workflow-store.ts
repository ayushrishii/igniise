import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { createWorkflowStore, workflowSchema } from "~/services/workflow-store";

const clients: PGlite[] = [];

export async function createTestWorkflowStore() {
  const client = new PGlite();
  clients.push(client);
  return createWorkflowStore(drizzle(client, { schema: workflowSchema }));
}

export async function closeTestWorkflowStores() {
  await Promise.all(clients.splice(0).map((client) => client.close()));
}
