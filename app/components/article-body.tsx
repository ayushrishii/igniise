import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { Article } from "~/lib/editorial-types";

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2>{children}</h2>,
    h3: ({ children }) => <h3>{children}</h3>,
    normal: ({ children }) => <p>{children}</p>,
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} rel="noopener noreferrer" target="_blank">
        {children}
      </a>
    ),
  },
};

export function ArticleBody({ article }: { article: Article }) {
  if (article.body.length === 0) return null;
  const first = article.body[0];

  return (
    <div className="article-prose">
      {"_type" in first ? (
        <PortableText value={article.body} components={components} />
      ) : (
        (article.body as Extract<Article["body"], { heading: string }[]>).map(
          (section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ),
        )
      )}
    </div>
  );
}
