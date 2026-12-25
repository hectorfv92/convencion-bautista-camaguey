import { listArticles } from "@/lib/data";
import { excerpt } from "@/lib/format";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, absoluteUrl, requestSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function rfc822(value: string): string {
  const raw = String(value || "").trim();
  if (!raw) return new Date().toUTCString();
  const text = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? `${raw}T09:00:00Z` : raw;
  const date = new Date(text);
  return Number.isNaN(date.getTime()) ? new Date().toUTCString() : date.toUTCString();
}

// RSS 2.0 feed with the latest published articles.
export async function GET() {
  const base = await requestSiteUrl();
  let articles: Awaited<ReturnType<typeof listArticles>> = [];
  try {
    articles = await listArticles(50);
  } catch {
    articles = [];
  }

  const now = new Date().toUTCString();
  const items = articles
    .map((article) => {
      const link = absoluteUrl(`/articulos/${article.id}`, base);
      const description = excerpt(article.summary || article.content, 300);
      const cover = article.cover_url ? absoluteUrl(article.cover_url, base) : "";
      const pubDate = rfc822(article.published_date || article.created_at);
      const categories = [article.category, article.author]
        .filter(Boolean)
        .map((name) => `      <category>${escapeXml(name)}</category>`)
        .join("\n");
      return [
        "    <item>",
        `      <title>${escapeXml(article.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <pubDate>${pubDate}</pubDate>`,
        `      <description>${escapeXml(description)}</description>`,
        categories,
        cover ? `      <enclosure url="${escapeXml(cover)}" type="image/jpeg" length="0" />` : "",
        "    </item>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${escapeXml(absoluteUrl("/articulos", base))}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>
    <language>es-cu</language>
    <lastBuildDate>${now}</lastBuildDate>
    <atom:link href="${escapeXml(absoluteUrl("/feed.xml", base))}" rel="self" type="application/rss+xml" />
    <copyright>${escapeXml(SITE_NAME)}</copyright>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=300",
    },
  });
}
