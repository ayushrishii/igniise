import type { EvidenceClassification } from "~/lib/editorial-types";

export function EvidenceBadge({
  value,
}: {
  value: EvidenceClassification | "Hypothetical";
}) {
  return (
    <span className={`evidence-badge evidence-${value.toLowerCase()}`}>
      {value}
    </span>
  );
}
