import { useLoaderData } from "react-router";
import { ArticleIndex } from "~/components/article-index";
import { PageHeader } from "~/components/page-header";
import { getPreviewState } from "~/sanity/session.server";
import { fetchArticles, fetchForthcoming } from "~/services/content.server";
import { withPreviewNoindex } from "~/lib/seo";
import type { Route } from "./+types/research";

export function meta({ matches }: Route.MetaArgs) {
  return withPreviewNoindex(matches, [
    { title: "Research — igniise" },
    {
      name: "description",
      content:
        "Investment research, financing cases, transaction teardowns, and sector analysis organized around decision questions.",
    },
  ]);
}

export async function loader({ request }: Route.LoaderArgs) {
  const { preview } = await getPreviewState(request);
  const [published, forthcoming] = await Promise.all([
    fetchArticles("research", preview),
    fetchForthcoming("research", preview),
  ]);
  return { published, forthcoming };
}

export default function Research() {
  const { published, forthcoming } = useLoaderData<typeof loader>();
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Capital & Infrastructure"
        title="Research"
        introduction="A permanent library of investment analysis. Every piece begins with a decision question and ends with open evidence—not a dead archive."
      />
      <section
        className="site-container section-space"
        aria-label="Research library"
      >
        <ArticleIndex published={published} forthcoming={forthcoming} />
      </section>
    </main>
  );
}
