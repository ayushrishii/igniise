import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { PageHeader } from "./page-header";

export interface DocumentSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

export function StaticDocument({
  eyebrow,
  title,
  introduction,
  sections,
  action,
}: {
  eyebrow: string;
  title: string;
  introduction: string;
  sections: DocumentSection[];
  action?: { label: string; to: string };
}) {
  return (
    <main id="main-content">
      <PageHeader eyebrow={eyebrow} title={title} introduction={introduction} />
      <div className="reading-container static-document">
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets && (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        {action && (
          <Link
            to={action.to}
            className="split-action split-action-primary mt-8"
          >
            {action.label}
            <ArrowRight aria-hidden="true" />
          </Link>
        )}
      </div>
    </main>
  );
}
