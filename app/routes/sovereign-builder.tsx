import { useLoaderData } from "react-router";
import { ArticleIndex } from "~/components/article-index";
import { PageHeader } from "~/components/page-header";
import { getPreviewState } from "~/sanity/session.server";
import { fetchArticles, fetchForthcoming } from "~/services/content.server";
import { withPreviewNoindex } from "~/lib/seo";
import type { Route } from "./+types/sovereign-builder";

export function meta({ matches }: Route.MetaArgs) {
  return withPreviewNoindex(matches, [
    { title: "The Sovereign Builder — igniise" },
    {
      name: "description",
      content:
        "Essays on career capital, trust, apprenticeship, origination, wealth creation, and ownership.",
    },
  ]);
}

export async function loader({ request }: Route.LoaderArgs) {
  const { preview } = await getPreviewState(request);
  const [published, forthcoming] = await Promise.all([
    fetchArticles("sovereign-builder", preview),
    fetchForthcoming("sovereign-builder", preview),
  ]);
  return { published, forthcoming };
}

export default function SovereignBuilder() {
  const { published, forthcoming } = useLoaderData<typeof loader>();
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Why build toward ownership"
        title="The Sovereign Builder"
        introduction="Personal but disciplined essays on career capital, trust, apprenticeship, origination, and building a consequential professional life. A practitioner-in-training developing a doctrine in public."
      />
      <section
        className="site-container section-space"
        aria-label="Sovereign Builder essays"
      >
        <ArticleIndex published={published} forthcoming={forthcoming} />
      </section>
    </main>
  );
}
