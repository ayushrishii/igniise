import {
  getArticleBySlug,
  getArticlesBySection,
  getForthcomingBySection,
  getInvestigationBySlug,
  getInvestigations,
} from "~/lib/editorial";
import type {
  Article,
  EditorialSection,
  Investigation,
} from "~/lib/editorial-types";
import { getSanityClient } from "~/sanity/client.server";
import { contentStoreFromEnvironment } from "~/sanity/config";

const articleSelection = `{
  "slug": slug.current,
  title,
  section,
  publicationStatus,
  decisionQuestion,
  currentAnswer,
  excerpt,
  publishedAt,
  updatedAt,
  readingMinutes,
  supportingArguments,
  unresolvedRisk,
  body,
  countercase,
  openItems,
  nextAction,
  requiresSources,
  illustrative,
  "sources": sources[]->{ "id": sourceId, title, publisher, publicationDate, accessedAt, url, sourceType, supportedClaimIds, classification, limitations },
  "investigationSlug": investigation->slug.current,
  "executiveBrief": executiveBrief{ "url": asset->url, "originalFilename": asset->originalFilename, "size": asset->size }
}`;

const investigationSelection = `{
  "slug": slug.current,
  number,
  title,
  decisionQuestion,
  status,
  workingConviction,
  currentVerdict,
  nextUnresolvedQuestion,
  analystPerspective,
  decisionAudience,
  scope,
  informationBoundaries,
  deliverables,
  "claims": claims[]->{ "id": claimId, text, status, evidenceStandard, supportingEvidence, contradictingEvidence, lastReviewed, "relatedArticleSlug": relatedArticle->slug.current },
  "assumptions": assumptions[]->{ "id": assumptionId, label, classification, currentValue, rationale, revisions },
  capitalStack,
  breakpointConsiderations,
  "verdicts": verdicts[]{ "id": verdictId, decision, rationale, conditions, failedBeliefs, remainingUnknowns, reopeningEvidence, date },
  "relatedArticleSlugs": relatedArticles[]->slug.current,
  forthcomingInstallments,
  "executiveBrief": executiveBrief{ "url": asset->url, "originalFilename": asset->originalFilename, "size": asset->size }
}`;

function isSanityEnabled() {
  return contentStoreFromEnvironment(process.env) === "sanity";
}

export async function fetchArticles(
  section: EditorialSection,
  preview = false,
): Promise<Article[]> {
  if (!isSanityEnabled()) return getArticlesBySection(section);
  return getSanityClient(preview).fetch(
    `*[_type == "article" && section == $section && publicationStatus in ["published", "revised"]] | order(publishedAt desc) ${articleSelection}`,
    { section },
  );
}

export async function fetchForthcoming(
  section: EditorialSection,
  preview = false,
): Promise<Article[]> {
  if (!isSanityEnabled()) return getForthcomingBySection(section);
  return getSanityClient(preview).fetch(
    `*[_type == "article" && section == $section && publicationStatus == "forthcoming"] | order(title asc) ${articleSelection}`,
    { section },
  );
}

export async function fetchArticle(
  slug: string,
  preview = false,
): Promise<Article | null> {
  if (!isSanityEnabled()) return getArticleBySlug(slug);
  const client = getSanityClient(preview);
  const article = await client.fetch(
    `*[_type == "article" && slug.current == $slug && (publicationStatus in ["published", "revised"] || $preview)][0] ${articleSelection}`,
    { slug, preview },
  );
  console.log("Sanity article lookup", {
    projectId: client.config().projectId,
    dataset: client.config().dataset,
    perspective: client.config().perspective,
    slug,
    preview,
    found: Boolean(article),
    section: article?.section,
  });
  return article;
}

export async function fetchInvestigations(
  preview = false,
): Promise<Investigation[]> {
  if (!isSanityEnabled()) return getInvestigations();
  return getSanityClient(preview).fetch(
    `*[_type == "investigation"] | order(number asc) ${investigationSelection}`,
  );
}

export async function fetchInvestigation(
  slug: string,
  preview = false,
): Promise<Investigation | null> {
  if (!isSanityEnabled()) return getInvestigationBySlug(slug);
  return getSanityClient(preview).fetch(
    `*[_type == "investigation" && slug.current == $slug][0] ${investigationSelection}`,
    { slug },
  );
}
