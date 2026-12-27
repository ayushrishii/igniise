import { escapeHtml } from "~/lib/html";
import { canonicalUrl } from "~/lib/seo";
import { fetchArticles } from "~/services/content.server";

export async function loader() {
  const origin = process.env.APP_ORIGIN || "http://localhost:5050";
  const [research, essays] = await Promise.all([
    fetchArticles("research"),
    fetchArticles("sovereign-builder"),
  ]);
  const items = [...research, ...essays].sort((a, b) =>
    (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""),
  );
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>igniise</title><link>${canonicalUrl("/", origin)}</link><description>Research and investigations into capital, infrastructure, and ownership.</description><language>en</language>${items
    .map((article) => {
      const url = canonicalUrl(`/${article.section}/${article.slug}`, origin);
      return `<item><title>${escapeHtml(article.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escapeHtml(article.excerpt)}</description>${article.publishedAt ? `<pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>` : ""}</item>`;
    })
    .join("")}</channel></rss>`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=900",
    },
  });
}
