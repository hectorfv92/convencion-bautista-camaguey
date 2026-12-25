import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { IconChevronLeft, IconClock, IconPlay, IconUser } from "@/components/icons";
import { SmartImage } from "@/components/SmartImage";
import { getSermon } from "@/lib/data";
import { formatLongDate, isSafeUrl } from "@/lib/format";
import { externalVideoEmbed } from "@/lib/video";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const sermon = await getSermon(id);
  if (!sermon) return { title: "Predicación no encontrada", robots: { index: false, follow: true } };
  return pageMetadata({
    title: sermon.title,
    description: sermon.description,
    path: `/predicaciones/${sermon.id}`,
    image: sermon.thumb_url || "/fotos/esperanza.webp",
    type: "article",
  });
}

export default async function SermonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sermon = await getSermon(id);
  if (!sermon) notFound();

  const safeVideo = sermon.video_url && isSafeUrl(sermon.video_url) ? sermon.video_url.trim() : "";
  const video = safeVideo ? externalVideoEmbed(safeVideo) : null;

  return (
    <main>
      <section className="sermon-detail-head">
        <div className="container">
          <Link href="/predicaciones" className="back-link">
            <IconChevronLeft size={16} /> Volver a predicaciones
          </Link>
          <span className="badge badge-soft">SERIE: {sermon.series}</span>
          <h1>{sermon.title}</h1>
          <div className="article-meta">
            <span>
              <IconUser size={15} /> {sermon.author}
            </span>
            <span className="meta-dot" />
            <span>{formatLongDate(sermon.date)}</span>
          </div>
        </div>
      </section>

      <section className="container sermon-layout">
        <div className="sermon-player">
          {video && video.kind !== "direct" ? (
            <div className="video-frame">
              <iframe
                src={video.src}
                title={sermon.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : video && video.kind === "direct" ? (
            // eslint-disable-next-line jsx-a11y/media-has-caption
            <video
              className="inline-video"
              src={video.src}
              poster={sermon.thumb_url || undefined}
              controls
              preload="metadata"
            />
          ) : (
            <div className="video-placeholder">
              <SmartImage src={sermon.thumb_url || "/fotos/esperanza.webp"} alt={sermon.title} loading="eager" />
              <div className="video-placeholder-overlay">
                <span className="play-btn">
                  <IconPlay size={24} />
                </span>
                <p>La grabación de este mensaje se publicará pronto.</p>
              </div>
            </div>
          )}
        </div>

        <aside className="aside-card">
          <span className="eyebrow">SOBRE ESTE MENSAJE</span>
          <h3>{sermon.title}</h3>
          <p>{sermon.description}</p>
          <dl className="sermon-facts">
            <div>
              <dt>Serie</dt>
              <dd>{sermon.series}</dd>
            </div>
            <div>
              <dt>Autor</dt>
              <dd>{sermon.author}</dd>
            </div>
            <div>
              <dt>Fecha</dt>
              <dd>{formatLongDate(sermon.date)}</dd>
            </div>
            <div>
              <dt>
                <IconClock size={14} /> Estado
              </dt>
              <dd>{video ? "Disponible para ver" : "Próximamente"}</dd>
            </div>
          </dl>
          <Link href="/predicaciones" className="btn btn-outline btn-sm" style={{ width: "100%" }}>
            Ver todas las predicaciones
          </Link>
        </aside>
      </section>
    </main>
  );
}
