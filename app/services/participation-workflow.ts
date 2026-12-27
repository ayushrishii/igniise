import { escapeHtml } from "~/lib/html";
import { submissionAudit, type WorkflowDatabase } from "./workflow-store";
import type { EmailMessage } from "./subscription-workflow";

export interface ParticipationInput {
  category:
    "challenge" | "variable" | "compare" | "discuss" | "correction" | "privacy";
  name: string;
  email: string;
  message: string;
  context: string;
}

export async function submitParticipation(
  input: ParticipationInput,
  dependencies: {
    store: WorkflowDatabase;
    send: (message: EmailMessage) => Promise<{ id: string }>;
    recipient: string;
    id: string;
  },
) {
  const categoryLabels = {
    challenge: "Challenge an assumption",
    variable: "Add a missing variable",
    compare: "Compare notes",
    discuss: "Discuss the work",
    correction: "Correction request",
    privacy: "Privacy request",
  };
  const safe = Object.fromEntries(
    Object.entries(input).map(([key, value]) => [key, escapeHtml(value)]),
  );
  const delivery = await dependencies.send({
    to: dependencies.recipient,
    subject: `igniise · ${categoryLabels[input.category]}${input.context ? ` · ${input.context}` : ""}`,
    html: `<!doctype html><html lang="en"><body style="font-family:Arial,sans-serif;line-height:1.6"><h1>${categoryLabels[input.category]}</h1><p><strong>From:</strong> ${safe.name} (${safe.email})</p><p><strong>Context:</strong> ${safe.context || "General"}</p><hr><p>${safe.message.replace(/\n/g, "<br>")}</p></body></html>`,
    idempotencyKey: `participation-${dependencies.id}`,
  });
  dependencies.store
    .insert(submissionAudit)
    .values({
      id: dependencies.id,
      category: input.category,
      context: input.context,
      deliveryId: delivery.id,
      createdAt: Date.now(),
    })
    .run();
  return { deliveryId: delivery.id };
}
