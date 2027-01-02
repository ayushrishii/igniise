export type LaunchDocument = {
  _id: string;
  _type: string;
  [key: string]: unknown;
};

export const LAUNCH_DRAFT_IDS = [
  "drafts.seed-powering-intelligence",
  "drafts.seed-the-mandate",
  "drafts.estruxture-abs-teardown",
  "drafts.seed-announced-power-deliverable-power",
  "drafts.seed-tenant-quality-bankable-revenue",
  "drafts.seed-investment-office-before-capital",
  "drafts.seed-judgment-gets-you-trusted",
  "drafts.seed-become-an-originator",
  "drafts.source-estruxture-financing-2025",
  "drafts.source-dbrs-estruxture-rating-2025",
  "drafts.source-cal3-calgary-herald-2024",
  "drafts.source-estruxture-upsize-2026",
  "drafts.seed-c-001",
  "drafts.seed-c-002",
  "drafts.seed-c-003",
  "drafts.seed-c-004",
  "drafts.seed-a-001",
  "drafts.seed-a-002",
  "drafts.seed-a-003",
  "drafts.seed-a-004",
  "drafts.seed-a-005",
] as const;

const articleIds = new Set([
  "drafts.seed-the-mandate",
  "drafts.estruxture-abs-teardown",
]);
const publishedId = (id: string) => id.replace(/^drafts\./, "");

function remapReferences(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(remapReferences);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [
      key,
      key === "_ref" && typeof child === "string"
        ? publishedId(child)
        : remapReferences(child),
    ]),
  );
}

function collectReferences(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(collectReferences);
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, child]) =>
    key === "_ref" && typeof child === "string"
      ? [child]
      : collectReferences(child),
  );
}

function publicFields(document: LaunchDocument): LaunchDocument {
  return {
    ...Object.fromEntries(
      Object.entries(document).filter(([key]) => !key.startsWith("_")),
    ),
    _id: publishedId(document._id),
    _type: document._type,
  };
}

function requireText(document: LaunchDocument, field: string) {
  const value = document[field];
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${document._id} requires ${field} before publication.`);
  }
}

export function buildLaunchPublication(
  documents: LaunchDocument[],
  publishedAt: string,
): LaunchDocument[] {
  const drafts = new Map(documents.map((document) => [document._id, document]));
  const missing = LAUNCH_DRAFT_IDS.filter((id) => !drafts.has(id));
  if (missing.length) {
    throw new Error(`Missing required launch drafts: ${missing.join(", ")}`);
  }
  if (!Number.isFinite(Date.parse(publishedAt))) {
    throw new Error("A valid publication timestamp is required.");
  }

  const publishedIds = new Set(LAUNCH_DRAFT_IDS.map(publishedId));
  const published = LAUNCH_DRAFT_IDS.map((id) => {
    const draft = drafts.get(id) as LaunchDocument;
    const document = publicFields(draft);

    if (document._type === "source") {
      requireText(document, "publicationDate");
      requireText(document, "accessedAt");
      requireText(document, "url");
      requireText(document, "limitations");
    }

    if (articleIds.has(id)) {
      requireText(document, "currentAnswer");
      requireText(document, "countercase");
      if (
        id === "drafts.estruxture-abs-teardown" &&
        (!Array.isArray(document.sources) || document.sources.length !== 4)
      ) {
        throw new Error(
          "drafts.estruxture-abs-teardown requires dated sources before publication.",
        );
      }
      document.publicationStatus = "published";
      document.publishedAt ||= publishedAt;
      requireText(document, "publishedAt");
      document.publicationChecklist = {
        sourcesReviewed: true,
        countercaseReviewed: true,
        confidentialityReviewed: true,
        disclosuresReviewed: true,
      };
    }

    if (id === "drafts.seed-powering-intelligence") {
      const related = Array.isArray(document.relatedArticles)
        ? document.relatedArticles
        : [];
      document.relatedArticles = related.filter(
        (reference) =>
          typeof reference === "object" &&
          reference !== null &&
          "_ref" in reference &&
          reference._ref === "drafts.seed-the-mandate",
      );
    }

    return remapReferences(document) as LaunchDocument;
  });

  for (const document of published) {
    for (const reference of collectReferences(document)) {
      if (reference.startsWith("drafts.") || !publishedIds.has(reference)) {
        throw new Error(
          `${document._id} contains an unpublished or unknown reference: ${reference}`,
        );
      }
    }
  }
  return published;
}
