import { ArrowRight } from "lucide-react";
import { Link, useLoaderData } from "react-router";
import { ArticleBody } from "~/components/article-body";
import { SourceList } from "~/components/source-list";
import { ShareActions } from "~/components/share-actions";
import { DownloadLink } from "~/components/download-link";
import { stegaClean } from "@sanity/client/stega";
import { getPreviewState } from "~/sanity/session.server";
import { fetchArticle } from "~/services/content.server";
import type { Article } from "~/lib/editorial-types";
import {
  canonicalUrl,
  createArticleStructuredData,
  serializeJsonLd,
  socialMeta,
} from "~/lib/seo";
import type { Route } from "./+types/research.$slug";

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.article)
    return [
      { title: "Research not found — igniise" },
      { name: "robots", content: "noindex" },
    ];
  const title = `${loaderData.article.title} — igniise`;
  return [
    { title },
    { name: "description", content: loaderData.article.excerpt },
    ...socialMeta({
      title,
      description: loaderData.article.excerpt,
      path: `/research/${loaderData.article.slug}`,
      origin: process.env.APP_ORIGIN || "http://localhost:5050",
    }),
    ...(loaderData.preview
      ? [{ name: "robots", content: "noindex, nofollow" }]
      : []),
  ];
}

export async function loader({ request, params }: Route.LoaderArgs) {
  const { preview } = await getPreviewState(request);
  const article = await fetchArticle(params.slug, preview);
  if (!article || stegaClean(article.section) !== "research")
    throw new Response("Article not found", { status: 404 });
  return { article, preview };
}

export function ArticleView({
  article,
  preview,
}: {
  article: Article;
  preview: boolean;
}) {
  return (
    <main id="main-content">
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              createArticleStructuredData(
                article,
                process.env.APP_ORIGIN || "http://localhost:5050",
              ),
            ),
          }}
        />
        <header className="article-hero">
          <div className="reading-container">
            <p className="eyebrow">
              {article.section === "research"
                ? "Capital & Infrastructure"
                : "The Sovereign Builder"}{" "}
              · {article.publishedAt}
            </p>
            <h1>{article.title}</h1>
            <p className="article-question">{article.decisionQuestion}</p>
            {article.illustrative && (
              <p className="illustrative-note">
                Illustrative working content · Editorial claims remain under
                review.
              </p>
            )}
            {preview && (
              <p className="preview-note">Draft preview · Not indexed</p>
            )}
          </div>
        </header>
        <div className="reading-container article-layout">
          <aside className="article-rail">
            {article.investigationSlug && (
              <Link
                to={`/investigations/${article.investigationSlug}`}
                className="text-link"
              >
                Open parent investigation <ArrowRight aria-hidden="true" />
              </Link>
            )}
            <Link
              to={`/corrections?article=${article.slug}`}
              className="text-link"
            >
              Request a correction <ArrowRight aria-hidden="true" />
            </Link>
            <ShareActions
              url={canonicalUrl(
                `/${article.section}/${article.slug}`,
                process.env.APP_ORIGIN || "http://localhost:5050",
              )}
            />
            {article.executiveBrief && (
              <DownloadLink file={article.executiveBrief} />
            )}
          </aside>
          <div className="article-content">
            <section
              className="decision-brief"
              aria-labelledby="decision-brief-title"
            >
              <p className="eyebrow" id="decision-brief-title">
                Decision brief
              </p>
              <h2>Current answer</h2>
              <p className="current-answer">{article.currentAnswer}</p>
              {article.supportingArguments.length > 0 && (
                <>
                  <h3>Principal supporting arguments</h3>
                  <ul>
                    {article.supportingArguments.map((argument) => (
                      <li key={argument}>{argument}</li>
                    ))}
                  </ul>
                </>
              )}
              <h3>Most important unresolved risk</h3>
              <p>{article.unresolvedRisk}</p>
            </section>
            <ArticleBody article={article} />
            <section className="countercase">
              <p className="eyebrow">The other side</p>
              <h2>Why might this conclusion be wrong?</h2>
              <p>{article.countercase}</p>
            </section>
            <section className="article-prose">
              <h2>Decision and open items</h2>
              <p>{article.currentAnswer}</p>
              {article.openItems.length > 0 && (
                <ul>
                  {article.openItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <h3>Next research action</h3>
              <p>{article.nextAction}</p>
            </section>
            <section className="article-prose" aria-labelledby="sources-title">
              <h2 id="sources-title">Sources and limitations</h2>
              <SourceList sources={article.sources} />
            </section>
            <Link
              to={`/participate?type=challenge&article=${article.slug}`}
              className="split-action split-action-primary mt-8"
            >
              Challenge an assumption <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}

export default function ResearchArticle() {
  const { article, preview } = useLoaderData<typeof loader>();
  return <ArticleView article={article} preview={preview} />;
}
