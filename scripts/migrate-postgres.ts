import { getWorkflowStore } from "../app/services/providers.server";

await getWorkflowStore();
console.log("Workflow Postgres schema is ready.");
