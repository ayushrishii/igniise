import { useLoaderData } from "react-router";
import { getPreviewState } from "~/sanity/session.server";
import { fetchArticle } from "~/services/content.server";
import { ArticleView } from "./research.$slug";
import type { Route } from "./+types/sovereign-builder.$slug";

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.article)
    return [
      { title: "Essay not found — igniise" },
      { name: "robots", content: "noindex" },
    ];
  return [
    { title: `${loaderData.article.title} — The Sovereign Builder — igniise` },
    { name: "description", content: loaderData.article.excerpt },
    ...(loaderData.preview
      ? [{ name: "robots", content: "noindex, nofollow" }]
      : []),
  ];
}

export async function loader({ request, params }: Route.LoaderArgs) {
  const { preview } = await getPreviewState(request);
  const article = await fetchArticle(params.slug, preview);
  if (!article || article.section !== "sovereign-builder")
    throw new Response("Essay not found", { status: 404 });
  return { article, preview };
}

export default function SovereignBuilderArticle() {
  const { article, preview } = useLoaderData<typeof loader>();
  return <ArticleView article={article} preview={preview} />;
}
