import Link from "next/link";
import { notFound } from "next/navigation";
import { getActivity } from "@/lib/data";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function ActivityPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await getActivity(id);
  if (!data) notFound();

  const { activity, photos } = data;
  const paragraphs = activity.body.split(/\n\s*\n/).filter((p) => p.trim());
  const galleryPhotos = photos.filter((p, i) => !(i === 0 && p.url === activity.cover_url));

  return (
    <main>
      <section className="detail-hero">
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${activity.cover_url || "/fotos/culto.jpg"})` }}
        />
        <div className="container detail-hero-content">
          <Link href="/galeria" className="back-link">
            ← Volver a la galería
          </Link>
          <span className="eyebrow">{activity.category}</span>
          <h1>{activity.title}</h1>
          <div className="detail-meta">
            <span>{activity.church}</span>
            <span className="dot">•</span>
            <span>{formatDate(activity.event_date)}</span>
            <span className="dot">•</span>
            <span>
              {photos.length} {photos.length === 1 ? "foto" : "fotos"}
            </span>
          </div>
        </div>
      </section>

      <section className="container detail-layout">
        <article className="article-body">
          {activity.summary && <p className="article-lead">{activity.summary}</p>}
          {paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </article>

        <aside className="aside-card">
          <h3>Datos de la actividad</h3>
          <dl>
            <div>
              <dt>Iglesia</dt>
              <dd>{activity.church}</dd>
            </div>
            <div>
              <dt>Fecha</dt>
              <dd>{formatDate(activity.event_date)}</dd>
            </div>
            <div>
              <dt>Categoría</dt>
              <dd>{activity.category}</dd>
            </div>
            <div>
              <dt>Publicó</dt>
              <dd>{activity.author_name || "Miembro"}</dd>
            </div>
          </dl>
          <div style={{ marginTop: 22 }}>
            <Link href="/publicar" className="btn btn-ghost btn-small" style={{ width: "100%" }}>
              Publicar otra actividad
            </Link>
          </div>
        </aside>
      </section>

      {galleryPhotos.length > 0 && (
        <section className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Fotos</span>
              <h2>Momentos de la actividad</h2>
            </div>
          </div>
          <div className="photo-grid">
            {galleryPhotos.map((photo) => (
              <figure key={photo.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url} alt={photo.caption || activity.title} loading="lazy" />
                {photo.caption && <figcaption>{photo.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
