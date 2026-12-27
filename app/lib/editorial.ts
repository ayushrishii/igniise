import { articles, investigations } from "./editorial-data";
import type { Article, EditorialSection } from "./editorial-types";

export function getArticlesBySection(section: EditorialSection) {
  return articles
    .filter(
      (article) =>
        article.section === section &&
        ["published", "revised"].includes(article.publicationStatus),
    )
    .sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
}

export function getForthcomingBySection(section: EditorialSection) {
  return articles.filter(
    (article) =>
      article.section === section &&
      article.publicationStatus === "forthcoming",
  );
}

export function getArticleBySlug(slug: string) {
  return (
    articles.find(
      (article) =>
        article.slug === slug &&
        ["published", "revised"].includes(article.publicationStatus),
    ) ?? null
  );
}

export function getInvestigations() {
  return investigations;
}

export function getInvestigationBySlug(slug: string) {
  return (
    investigations.find((investigation) => investigation.slug === slug) ?? null
  );
}

export function getPublicationIssues(article: Article) {
  const issues: string[] = [];
  if (!article.decisionQuestion.trim())
    issues.push("A decision question is required.");
  if (!article.currentAnswer.trim())
    issues.push("A current answer is required.");
  if (!article.countercase.trim())
    issues.push("A substantive countercase is required.");
  if (article.requiresSources && article.sources.length === 0)
    issues.push("At least one dated source is required.");
  if (
    article.sources.some((source) => !source.publicationDate || !source.url)
  ) {
    issues.push("Every source requires a publication date and URL.");
  }
  return issues;
}
