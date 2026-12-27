import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { Article } from "~/lib/editorial-types";

export function ArticleIndex({
  published,
  forthcoming,
}: {
  published: Article[];
  forthcoming: Article[];
}) {
  return (
    <div className="editorial-index">
      {published.map((article, index) => (
        <Link
          to={`/${article.section === "research" ? "research" : "sovereign-builder"}/${article.slug}`}
          className="editorial-index-row"
          key={article.slug}
        >
          <span className="index-number">
            /{String(index + 1).padStart(2, "0")}
          </span>
          <span>
            <span className="row-kicker">
              {article.publishedAt} · {article.readingMinutes} min read
            </span>
            <strong>{article.title}</strong>
            <span>{article.decisionQuestion}</span>
          </span>
          <ArrowRight aria-hidden="true" />
        </Link>
      ))}
      {published.length === 0 && (
        <p className="empty-state">
          No published essays yet. The planned editorial work is listed below.
        </p>
      )}
      {forthcoming.map((article) => (
        <div className="editorial-index-row is-forthcoming" key={article.slug}>
          <span className="index-number">/—</span>
          <span>
            <span className="row-kicker">Forthcoming · In preparation</span>
            <strong>{article.title}</strong>
            <span>{article.decisionQuestion}</span>
          </span>
          <span className="row-state">Not published</span>
        </div>
      ))}
    </div>
  );
}
