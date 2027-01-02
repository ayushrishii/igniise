import { ExternalLink } from "lucide-react";
import type { Source } from "~/lib/editorial-types";

export function SourceList({ sources }: { sources: Source[] | null }) {
  if (!sources || sources.length === 0) {
    return (
      <p className="empty-state">
        No external sources are cited in this mandate. Its working assumptions
        are explicitly illustrative and require evidence before a formal
        conclusion.
      </p>
    );
  }

  return (
    <ol className="source-list">
      {sources.map((source) => (
        <li key={source.id}>
          <span className="font-mono text-xs">
            {source.id} · {source.classification}
          </span>
          <a href={source.url} target="_blank" rel="noopener noreferrer">
            {source.title}
            <ExternalLink aria-hidden="true" />
          </a>
          <p>
            {source.publisher} · Published{" "}
            <time dateTime={source.publicationDate}>
              {source.publicationDate}
            </time>{" "}
            · Accessed{" "}
            <time dateTime={source.accessedAt}>{source.accessedAt}</time>
          </p>
          {source.limitations && <p>Limitations: {source.limitations}</p>}
        </li>
      ))}
    </ol>
  );
}
