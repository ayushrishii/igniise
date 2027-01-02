import { StaticDocument } from "~/components/static-document";
import { withPreviewNoindex } from "~/lib/seo";
import type { Route } from "./+types/privacy";

export function meta({ matches }: Route.MetaArgs) {
  return withPreviewNoindex(matches, [{ title: "Privacy — igniise" }]);
}

export default function Privacy() {
  return (
    <StaticDocument
      eyebrow="Minimal data collection"
      title="Privacy"
      introduction="igniise collects only the information needed for subscriptions, participation, security, and privacy-conscious aggregate measurement."
      sections={[
        {
          title: "Subscriptions",
          paragraphs: [
            "An email address and selected editorial preferences are used to confirm and deliver updates. Resend processes contact and delivery data. You can change topics or unsubscribe through the links in every email. Subscriber data remains exportable for migration.",
          ],
        },
        {
          title: "Participation",
          paragraphs: [
            "A name, email address, category, and message are requested only when you choose to contribute. Messages are delivered to the author through Resend. Do not submit confidential, client, non-public transaction, or sensitive personal information.",
          ],
        },
        {
          title: "Security and analytics",
          paragraphs: [
            "Short-lived technical records may be used for confirmation tokens, abuse prevention, and rate limiting. Vercel Analytics is configured for privacy-conscious aggregate analytics without invasive profiling. Standard event labels do not include email addresses or message contents.",
          ],
        },
        {
          title: "Your choices",
          paragraphs: [
            "You may unsubscribe from one editorial topic or all email. You may request access, correction, export, or deletion of your participation information through the participation route. Operational retention is limited to the workflow’s needs and applicable obligations.",
          ],
        },
      ]}
      action={{
        label: "Contact about privacy",
        to: "/participate?type=privacy",
      }}
    />
  );
}
