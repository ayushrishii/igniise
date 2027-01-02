import { StaticDocument } from "~/components/static-document";
import { withPreviewNoindex } from "~/lib/seo";
import type { Route } from "./+types/editorial-policy";

export function meta({ matches }: Route.MetaArgs) {
  return withPreviewNoindex(matches, [{ title: "Editorial policy — igniise" }]);
}

export default function EditorialPolicy() {
  return (
    <StaticDocument
      eyebrow="Trust framework"
      title="Editorial policy"
      introduction="The credibility of igniise depends on visible evidence, explicit uncertainty, and an inspectable history of change."
      sections={[
        {
          title: "The five publication rules",
          bullets: [
            "No claim without a receipt: material factual claims require a dated source or explicit assumption label.",
            "No thesis without a countercase: substantive research addresses disconfirming evidence.",
            "No model without a breakpoint: scenario analysis identifies failure conditions.",
            "No revision hidden from the reader: corrections and material changes remain visible.",
            "No expertise claimed beyond the evidence: the publication does not imply institutional status.",
          ],
        },
        {
          title: "Evidence classifications",
          bullets: [
            "Observed: directly supported by a cited source.",
            "Reported: attributed to a third party but not independently verified.",
            "Estimated: calculated from cited inputs.",
            "Assumed: explicitly chosen for analysis.",
            "Disputed: materially contested or uncertain.",
          ],
        },
        {
          title: "Research boundaries",
          paragraphs: [
            "Only public information is used in transaction analysis. Speculative mechanics are identified as analysis, not confirmed fact. Hypothetical inputs never represent actual project data.",
            "AI may assist implementation or drafting, but research and claims are not published without human review. Automated article publishing and unreviewed AI research are excluded.",
          ],
        },
        {
          title: "Corrections and conflicts",
          paragraphs: [
            "Material corrections identify what changed, when, and its effect on the conclusion. Relevant financial interests, professional relationships, and paid promotion must be disclosed. Undisclosed paid promotion is prohibited.",
          ],
        },
      ]}
      action={{ label: "Request a correction", to: "/corrections" }}
    />
  );
}
