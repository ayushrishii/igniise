import { StaticDocument } from "~/components/static-document";
import { withPreviewNoindex } from "~/lib/seo";
import type { Route } from "./+types/corrections";

export function meta({ matches }: Route.MetaArgs) {
  return withPreviewNoindex(matches, [{ title: "Corrections — igniise" }]);
}

export default function Corrections() {
  return (
    <StaticDocument
      eyebrow="Visible revision history"
      title="Corrections"
      introduction="A correction should improve the public record, not erase it. Material changes remain attached to the affected work."
      sections={[
        {
          title: "What to report",
          paragraphs: [
            "Report a factual error, broken or misrepresented source, calculation problem, missing disclosure, or materially misleading conclusion. Include the article or claim identifier and evidence that supports the correction.",
          ],
        },
        {
          title: "How corrections are handled",
          paragraphs: [
            "The claim is reviewed against the cited evidence. Material changes receive a dated correction or revision note describing the previous position, revised position, supporting evidence, and effect on the investment case.",
            "Minor typographical fixes may not receive a public note. A rejected correction request does not remove the possibility of reopening it with stronger evidence.",
          ],
        },
        {
          title: "Current correction record",
          paragraphs: [
            "No external corrections have been recorded for the illustrative launch working copy. Published articles will expose their correction history directly.",
          ],
        },
      ]}
      action={{
        label: "Submit correction evidence",
        to: "/participate?type=correction",
      }}
    />
  );
}
