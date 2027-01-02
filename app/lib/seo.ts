import type { MetaDescriptor } from "react-router";
import type { Article } from "./editorial-types";

export function withPreviewNoindex(
  matches: ReadonlyArray<{
    id: string;
    loaderData?: unknown;
  }>,
  descriptors: MetaDescriptor[],
) {
  const preview = matches.some((match) => {
    if (
      match.id !== "root" ||
      typeof match.loaderData !== "object" ||
      match.loaderData === null ||
      !("preview" in match.loaderData)
    )
      return false;
    return match.loaderData.preview === true;
  });
  if (!preview) return descriptors;
  return [
    ...descriptors.filter(
      (descriptor) => !("name" in descriptor && descriptor.name === "robots"),
    ),
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export function canonicalUrl(path: string, origin: string) {
  return new URL(path, origin).toString();
}

export function socialMeta({
  title,
  description,
  path,
  origin,
  image,
}: {
  title: string;
  description: string;
  path: string;
  origin: string;
  image?: string;
}) {
  const url = canonicalUrl(path, origin);
  const socialImage = canonicalUrl(
    image || "/assets/brand/og-image.png",
    origin,
  );
  return [
    {
      property: "og:type",
      content:
        path.includes("/research/") || path.includes("/sovereign-builder/")
          ? "article"
          : "website",
    },
    { property: "og:site_name", content: "igniise" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...(socialImage
      ? [
          { property: "og:image", content: socialImage },
          { name: "twitter:image", content: socialImage },
        ]
      : []),
    { tagName: "link", rel: "canonical", href: url },
  ];
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function createArticleStructuredData(article: Article, origin: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: { "@type": "Person", name: "Ayush Rishi" },
    publisher: { "@type": "Person", name: "Ayush Rishi" },
    mainEntityOfPage: canonicalUrl(
      `/${article.section}/${article.slug}`,
      origin,
    ),
  };
}
