import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IconChevronLeft, IconVideo } from "@/components/icons";
import { SmartImage } from "@/components/SmartImage";
import { getArticle, listArticles } from "@/lib/data";
import { excerpt, formatLongDate, isSafeUrl } from "@/lib/format";
import { externalVideoEmbed } from "@/lib/video";
import { SITE_NAME, absoluteUrl, jsonLd, pageMetadata, requestSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const article = await getArticle(id);
  if (!article || (article.status || "published").trim().toLowerCase() !== "published") {
    return { title: "Artículo no encontrado", robots: { index: false, follow: true } };
  }
  return {
    ...pageMetadata({
      title: article.title,
      description: excerpt(article.summary || article.content, 160),
      path: `/articulos/${article.id}`,
      image: article.cover_url || "/fotos/esperanza.webp",
      type: "article",
    }),
    keywords: [article.category, article.author, SITE_NAME, "CBCOr", "Camagüey"].filter(Boolean),
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [article, latest, base] = await Promise.all([getArticle(id), listArticles(5), requestSiteUrl()]);
  // Only published articles are public. Pending, rejected and draft stay private.
  if (!article || (article.status || "published").trim().toLowerCase() !== "published") notFound();

  const others = latest.filter((item) => item.id !== article.id).slice(0, 4);
  const paragraphs = article.content.split(/\n\s*\n/).filter((p) => p.trim());
  const safeVideo = article.video_url && isSafeUrl(article.video_url) ? article.video_url.trim() : "";
  const video = safeVideo ? externalVideoEmbed(safeVideo) : null;
  const cover = article.cover_url && isSafeUrl(article.cover_url) ? article.cover_url : "/fotos/esperanza.webp";
  const pageUrl = absoluteUrl(`/articulos/${article.id}`, base);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: excerpt(article.summary || article.content, 200),
    image: [absoluteUrl(cover, base)],
    datePublished: article.published_date || undefined,
    dateModified: article.published_date || undefined,
    inLanguage: "es-CU",
    articleSection: article.category || undefined,
    author: { "@type": "Person", name: article.author || SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg", base) },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteUrl("/", base) },
      { "@type": "ListItem", position: 2, name: "Artículos", item: absoluteUrl("/articulos", base) },
      { "@type": "ListItem", position: 3, name: article.title, item: pageUrl },
    ],
  };

  return (
    <main>
      <section className="article-head">
        <div className="container article-head-inner">
          <Link href="/articulos" className="back-link">
            <IconChevronLeft size={16} /> Volver a artículos
          </Link>
          <span className="badge badge-soft">{article.category}</span>
          <h1>{article.title}</h1>
          <div className="article-meta">
            <span>{article.author}</span>
            <span className="meta-dot" />
            <time dateTime={article.published_date}>{formatLongDate(article.published_date)}</time>
          </div>
        </div>
      </section>

      <div className="container article-layout">
        <article className="article-main">
          <figure className="article-cover">
            <SmartImage src={cover} alt={article.title} loading="eager" fetchPriority="high" />
          </figure>

          <div className="prose">
            {article.summary && <p className="prose-lead">{article.summary}</p>}
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          {video && video.kind !== "direct" && (
            <div className="video-frame">
              <iframe
                src={video.src}
                title={article.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          {video && video.kind === "direct" && (
            // eslint-disable-next-line jsx-a11y/media-has-caption
            <video className="inline-video" src={video.src} poster={cover} controls preload="metadata" />
          )}
          {safeVideo && !video && (
            <a href={safeVideo} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <IconVideo size={16} /> Ver video del artículo
            </a>
          )}

          {article.gallery.length > 0 && (
            <section className="article-gallery">
              <h2>Galería de fotos</h2>
              <div className="photo-grid">
                {article.gallery
                  .filter((src) => isSafeUrl(src))
                  .map((src, index) => (
                    <figure key={`${src}-${index}`}>
                      <SmartImage src={src} alt={`${article.title} · foto ${index + 1}`} loading="lazy" />
                    </figure>
                  ))}
              </div>
            </section>
          )}
        </article>

        <aside className="article-aside">
          <div className="aside-card">
            <span className="author-avatar" aria-hidden="true">
              {article.author.slice(0, 1).toUpperCase()}
            </span>
            <h3>{article.author}</h3>
            <p>Artículo publicado en el portal de la Convención Bautista Camagüey (CBCOr).</p>
            <Link href="/autores" className="btn btn-outline btn-sm">
              Escribir un artículo
            </Link>
          </div>

          {others.length > 0 && (
            <div className="aside-card aside-card-soft">
              <h3>Más artículos</h3>
              <ul className="aside-links">
                {others.map((item) => (
                  <li key={item.id}>
                    <Link href={`/articulos/${item.id}`}>
                      <strong>{item.title}</strong>
                      <span>{item.category}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbLd) }} />
    </main>
  );
}
