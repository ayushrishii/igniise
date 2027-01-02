import { describe, expect, it } from "vitest";
import {
  canonicalUrl,
  createArticleStructuredData,
  serializeJsonLd,
  socialMeta,
} from "./seo";
import { getArticleBySlug } from "./editorial";
import * as seoHelpers from "./seo";

describe("search and social metadata", () => {
  it("builds canonical URLs from the public origin", () => {
    expect(canonicalUrl("/research/the-mandate", "http://localhost:5050")).toBe(
      "http://localhost:5050/research/the-mandate",
    );
  });

  it("creates Open Graph and Twitter metadata", () => {
    const tags = socialMeta({
      title: "The Mandate",
      description: "Decision research",
      path: "/research/the-mandate",
      origin: "http://localhost:5050",
    });
    expect(tags).toContainEqual({
      property: "og:title",
      content: "The Mandate",
    });
    expect(tags).toContainEqual({
      property: "og:url",
      content: "http://localhost:5050/research/the-mandate",
    });
    expect(tags).toContainEqual({
      name: "twitter:card",
      content: "summary_large_image",
    });
  });

  it("adds one noindex directive to child routes in preview mode", () => {
    expect(seoHelpers.withPreviewNoindex).toBeTypeOf("function");
    const matches = [
      { id: "root", loaderData: { preview: true } },
      { id: "routes/home", loaderData: {} },
    ];
    const tags = seoHelpers.withPreviewNoindex(matches, [
      { title: "Preview" },
      { name: "robots", content: "index, follow" },
    ]);

    expect(tags).toContainEqual({ title: "Preview" });
    expect(tags).toContainEqual({
      name: "robots",
      content: "noindex, nofollow",
    });
    expect(tags).toHaveLength(2);
  });

  it("describes a research article with structured data", () => {
    const article = getArticleBySlug("the-mandate")!;
    const data = createArticleStructuredData(article, "http://localhost:5050");
    expect(data["@type"]).toBe("Article");
    expect(data.headline).toBe(article.title);
    expect(data.author).toEqual({ "@type": "Person", name: "Ayush Rishi" });
    expect(data.mainEntityOfPage).toBe(
      "http://localhost:5050/research/the-mandate",
    );
    expect(
      serializeJsonLd({ unsafe: "</script><script>alert(1)</script>" }),
    ).not.toContain("</script>");
  });
});
