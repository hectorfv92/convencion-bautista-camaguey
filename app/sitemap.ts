import type { MetadataRoute } from "next";
import { listArticles, listSermons } from "@/lib/data";
import { absoluteUrl, requestSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = await requestSiteUrl();
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/", base), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl("/articulos", base), lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/predicaciones", base), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/eventos", base), lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/galeria", base), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: absoluteUrl("/nosotros", base), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];

  try {
    const [articles, sermons] = await Promise.all([listArticles(), listSermons()]);
    const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => {
      const date = new Date(`${article.published_date || article.created_at || now.toISOString()}`.slice(0, 10));
      return {
        url: absoluteUrl(`/articulos/${article.id}`, base),
        lastModified: Number.isNaN(date.getTime()) ? now : date,
        changeFrequency: "monthly",
        priority: 0.9,
      };
    });
    const sermonRoutes: MetadataRoute.Sitemap = sermons.map((sermon) => {
      const date = new Date(`${sermon.date}`.slice(0, 10));
      return {
        url: absoluteUrl(`/predicaciones/${sermon.id}`, base),
        lastModified: Number.isNaN(date.getTime()) ? now : date,
        changeFrequency: "monthly",
        priority: 0.7,
      };
    });
    return [...staticRoutes, ...articleRoutes, ...sermonRoutes];
  } catch {
    return staticRoutes;
  }
}
