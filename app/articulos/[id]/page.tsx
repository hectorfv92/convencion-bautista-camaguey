import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IconChevronLeft, IconVideo } from "@/components/icons";
import { getArticle, listArticles } from "@/lib/data";
import { excerpt, formatLongDate, isSafeUrl } from "@/lib/format";
import { isDirectVideo, youtubeEmbed } from "@/lib/video";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const article = await getArticle(id);
  return { title: article?.title ?? "Artículo", description: article ? excerpt(article.summary, 160) : undefined };
}

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getArticle(id);
  if (!article) notFound();

  const others = (await listArticles(5)).filter((item) => item.id !== article.id).slice(0, 4);
  const paragraphs = article.content.split(/\n\s*\n/).filter((p) => p.trim());
  const safeVideo = article.video_url && isSafeUrl(article.video_url) ? article.video_url.trim() : "";
  const embed = safeVideo ? youtubeEmbed(safeVideo) : null;
  const direct = safeVideo && !embed && isDirectVideo(safeVideo) ? safeVideo : "";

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
            <span>{formatLongDate(article.published_date)}</span>
          </div>
        </div>
      </section>

      <div className="container article-layout">
        <article className="article-main">
          <figure className="article-cover">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={article.cover_url || "/fotos/esperanza.webp"} alt={article.title} />
          </figure>

          <div className="prose">
            {article.summary && <p className="prose-lead">{article.summary}</p>}
            {paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          {embed && (
            <div className="video-frame">
              <iframe
                src={embed}
                title={article.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          )}
          {direct && (
            // eslint-disable-next-line jsx-a11y/media-has-caption
            <video className="inline-video" src={direct} controls preload="metadata" />
          )}
          {safeVideo && !embed && !direct && (
            <a href={safeVideo} target="_blank" rel="noreferrer" className="btn btn-outline">
              <IconVideo size={16} /> Ver video del artículo
            </a>
          )}

          {article.gallery.length > 0 && (
            <section className="article-gallery">
              <h2>Galería de fotos</h2>
              <div className="photo-grid">
                {article.gallery.map((src, index) => (
                  <figure key={`${src}-${index}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={`${article.title} · foto ${index + 1}`} loading="lazy" />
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
            <p>Artículo publicado en el portal del Distrito Bautista Camagüey.</p>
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
    </main>
  );
}
