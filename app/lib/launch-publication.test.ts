import { describe, expect, it } from "vitest";
import { buildLaunchPublication, LAUNCH_DRAFT_IDS } from "./launch-publication";

const sourceIds = [
  "estruxture-financing-2025",
  "dbrs-estruxture-rating-2025",
  "cal3-calgary-herald-2024",
  "estruxture-upsize-2026",
];
const forthcomingSlugs = [
  "announced-power-deliverable-power",
  "tenant-quality-bankable-revenue",
  "investment-office-before-capital",
  "judgment-gets-you-trusted",
  "become-an-originator",
];

function drafts() {
  const sources = sourceIds.map((id) => ({
    _id: `drafts.source-${id}`,
    _type: "source",
    _rev: "draft-revision",
    sourceId: id,
    title: id,
    publisher: "Publisher",
    publicationDate: "2025-07-30",
    accessedAt: "2027-01-01",
    url: "https://example.com/source",
    sourceType: "Report",
    classification: "Reported",
    limitations: "Public-source limitation.",
  }));
  const claims = Array.from({ length: 4 }, (_, index) => ({
    _id: `drafts.seed-c-00${index + 1}`,
    _type: "claim",
    claimId: `C-00${index + 1}`,
    text: "Working claim",
  }));
  const assumptions = Array.from({ length: 5 }, (_, index) => ({
    _id: `drafts.seed-a-00${index + 1}`,
    _type: "assumption",
    assumptionId: `A-00${index + 1}`,
    currentValue: "Unvalidated",
  }));
  const forthcoming = forthcomingSlugs.map((slug) => ({
    _id: `drafts.seed-${slug}`,
    _type: "article",
    title: slug,
    publicationStatus: "forthcoming",
    decisionQuestion: "A planned research question.",
    excerpt: "A genuine forthcoming editorial plan.",
    currentAnswer: "Research forthcoming.",
    illustrative: true,
  }));
  const mandate = {
    _id: "drafts.seed-the-mandate",
    _type: "article",
    title: "The Mandate",
    publicationStatus: "draft",
    publishedAt: "2026-12-27T00:00:00.000Z",
    currentAnswer: "Unallocated.",
    countercase: "A credible delivery solution could weaken the constraint.",
    requiresSources: false,
    illustrative: true,
    investigation: {
      _type: "reference",
      _ref: "drafts.seed-powering-intelligence",
    },
  };
  const teardown = {
    _id: "drafts.estruxture-abs-teardown",
    _type: "article",
    title: "Financing teardown",
    publicationStatus: "draft",
    currentAnswer: "Debt capacity does not remove refinancing risk.",
    countercase: "Contract durability and security protections are credible.",
    body: [{ _type: "block", children: [] }],
    requiresSources: true,
    illustrative: false,
    sources: sourceIds.map((id, index) => ({
      _type: "reference",
      _key: `source-${index}`,
      _ref: `drafts.source-${id}`,
    })),
  };
  const investigation = {
    _id: "drafts.seed-powering-intelligence",
    _type: "investigation",
    title: "Powering Intelligence",
    claims: claims.map((claim) => ({
      _type: "reference",
      _ref: claim._id,
    })),
    assumptions: assumptions.map((assumption) => ({
      _type: "reference",
      _ref: assumption._id,
    })),
    relatedArticles: [
      { _type: "reference", _ref: mandate._id },
      {
        _type: "reference",
        _ref: "drafts.seed-announced-power-deliverable-power",
      },
      {
        _type: "reference",
        _ref: "drafts.seed-tenant-quality-bankable-revenue",
      },
    ],
  };
  return [
    ...sources,
    ...claims,
    ...assumptions,
    mandate,
    teardown,
    investigation,
    ...forthcoming,
  ];
}

function references(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(references);
  if (!value || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, child]) =>
    key === "_ref" && typeof child === "string" ? [child] : references(child),
  );
}

describe("buildLaunchPublication", () => {
  it("publishes the approved launch set and forthcoming placeholders", () => {
    const published = buildLaunchPublication(
      drafts(),
      "2027-01-01T12:00:00.000Z",
    );

    expect(published).toHaveLength(21);
    expect(new Set(published.map((document) => document._id)).size).toBe(21);
    expect(
      published.every((document) => !document._id.startsWith("drafts.")),
    ).toBe(true);
    expect(published.every((document) => !("_rev" in document))).toBe(true);

    const articles = published.filter(
      (document) => document._type === "article",
    );
    const launchArticles = articles.filter(
      (article) => article.publicationStatus === "published",
    );
    const forthcoming = articles.filter(
      (article) => article.publicationStatus === "forthcoming",
    );
    expect(launchArticles).toHaveLength(2);
    expect(forthcoming).toHaveLength(5);
    for (const article of launchArticles) {
      expect(article.publishedAt).toBeTruthy();
      expect(article.publicationChecklist).toEqual({
        sourcesReviewed: true,
        countercaseReviewed: true,
        confidentialityReviewed: true,
        disclosuresReviewed: true,
      });
    }
  });

  it("remaps references and omits forthcoming investigation article links", () => {
    const published = buildLaunchPublication(
      drafts(),
      "2027-01-01T12:00:00.000Z",
    );
    const publishedIds = new Set(published.map((document) => document._id));

    for (const reference of published.flatMap(references)) {
      expect(reference.startsWith("drafts.")).toBe(false);
      expect(publishedIds.has(reference)).toBe(true);
    }

    const investigation = published.find(
      (document) => document._type === "investigation",
    );
    expect(investigation?.relatedArticles).toEqual([
      { _type: "reference", _ref: "seed-the-mandate" },
    ]);
    const mandate = published.find(
      (document) => document._id === "seed-the-mandate",
    );
    expect(mandate?.investigation).toEqual({
      _type: "reference",
      _ref: "seed-powering-intelligence",
    });
  });

  it("uses the approved draft identifiers", () => {
    expect([...LAUNCH_DRAFT_IDS].sort()).toEqual(
      drafts()
        .map((document) => document._id)
        .sort(),
    );
  });

  it("rejects a missing launch document", () => {
    const incomplete = drafts().filter(
      (document) => document._id !== "drafts.seed-c-001",
    );
    expect(() =>
      buildLaunchPublication(incomplete, "2027-01-01T12:00:00.000Z"),
    ).toThrow("Missing required launch drafts: drafts.seed-c-001");
  });

  it("rejects a source-required teardown without resolved source documents", () => {
    const incomplete = drafts().map((document) =>
      document._id === "drafts.estruxture-abs-teardown"
        ? { ...document, sources: [] }
        : document,
    );
    expect(() =>
      buildLaunchPublication(incomplete, "2027-01-01T12:00:00.000Z"),
    ).toThrow("estruxture-abs-teardown requires dated sources");
  });
});
