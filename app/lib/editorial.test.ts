import { describe, expect, it } from "vitest";
import {
  getArticleBySlug,
  getArticlesBySection,
  getInvestigationBySlug,
  getInvestigations,
  getPublicationIssues,
} from "./editorial";

describe("editorial content", () => {
  it("returns only published articles for a public section", () => {
    const articles = getArticlesBySection("sovereign-builder");
    expect(
      articles.every((article) => article.publicationStatus === "published"),
    ).toBe(true);
    expect(
      articles.some((article) => article.slug === "judgment-gets-you-trusted"),
    ).toBe(false);
  });

  it("does not expose unpublished articles by direct slug", () => {
    expect(getArticleBySlug("the-mandate")?.title).toBe("The Mandate");
    expect(getArticleBySlug("judgment-gets-you-trusted")).toBeNull();
  });

  it("connects the active investigation to its ledger and assumptions", () => {
    const investigation = getInvestigationBySlug("powering-intelligence");
    expect(investigation?.claims.length).toBeGreaterThanOrEqual(4);
    expect(
      investigation?.assumptions.every(
        (assumption) => assumption.classification,
      ),
    ).toBe(true);
    expect(investigation?.relatedArticleSlugs).toContain("the-mandate");
  });

  it("lists the available investigations for discovery and feeds", () => {
    expect(
      getInvestigations().map((investigation) => investigation.slug),
    ).toContain("powering-intelligence");
  });

  it("flags missing countercases and source requirements before publication", () => {
    const article = getArticleBySlug("the-mandate");
    expect(article).not.toBeNull();
    expect(getPublicationIssues({ ...article!, countercase: "" })).toContain(
      "A substantive countercase is required.",
    );
    expect(
      getPublicationIssues({ ...article!, sources: [], requiresSources: true }),
    ).toContain("At least one dated source is required.");
    expect(
      getPublicationIssues({
        ...article!,
        sources: null,
        requiresSources: true,
      }),
    ).toContain("At least one dated source is required.");
  });
});
