import Database from "better-sqlite3";
import { eq } from "drizzle-orm";
import { describe, expect, it, vi } from "vitest";
import { submitParticipation } from "./participation-workflow";
import { createWorkflowStore, submissionAudit } from "./workflow-store";

describe("participation workflow", () => {
  it("delivers an escaped structured message and stores only audit metadata", async () => {
    const store = createWorkflowStore(new Database(":memory:"));
    const send = vi.fn().mockResolvedValue({ id: "delivery-1" });
    const result = await submitParticipation(
      {
        category: "challenge",
        name: "Reader",
        email: "reader@example.com",
        message: "Challenge <script>alert(1)</script> with enough detail.",
        context: "C-001",
      },
      { store, send, recipient: "ayush@example.com", id: "submission-1" },
    );
    expect(result.deliveryId).toBe("delivery-1");
    expect(send.mock.calls[0][0].html).toContain("&lt;script&gt;");
    expect(send.mock.calls[0][0].html).not.toContain("<script>");
    const audit = store
      .select()
      .from(submissionAudit)
      .where(eq(submissionAudit.id, "submission-1"))
      .all();
    expect(audit).toHaveLength(1);
    expect(audit[0].deliveryId).toBe("delivery-1");
  });
});
