import Link from "next/link";
import { CATEGORIES, listPhotos } from "@/lib/data";
import { formatDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const params = await searchParams;
  const active = CATEGORIES.includes((params.cat ?? "") as (typeof CATEGORIES)[number]) ? params.cat! : "";
  const photos = await listPhotos(active || undefined);

  const filters: { label: string; value: string }[] = [
    { label: "Todas", value: "" },
    ...CATEGORIES.map((c) => ({ label: c, value: c })),
  ];

  return (
    <main>
      <section className="page-head">
        <div className="container">
          <span className="eyebrow">Galería</span>
          <h1>Todo lo que hemos vivido</h1>
          <p>
            Un mosaico de fotos de nuestras iglesias. Filtra por tipo de actividad y toca una foto para leer la
            noticia completa.
          </p>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 64 }}>
        <div className="filter-row" style={{ marginBottom: 30 }}>
          {filters.map((f) => (
            <Link
              key={f.value || "todas"}
              href={f.value ? `/galeria?cat=${encodeURIComponent(f.value)}` : "/galeria"}
              className={`pill${active === f.value ? " active" : ""}`}
            >
              {f.label}
            </Link>
          ))}
        </div>

        {photos.length === 0 ? (
          <div className="empty">
            <strong>No hay fotos en esta categoría</strong>
            <p>Prueba con otra categoría o vuelve a ver todas las fotos.</p>
          </div>
        ) : (
          <div className="masonry">
            {photos.map((photo) => (
              <Link key={photo.id} href={`/actividades/${photo.activity_id}`} className="tile">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo.url} alt={photo.caption || photo.title || "Foto de actividad"} loading="lazy" />
                <span className="tile-caption">
                  <strong>{photo.title}</strong>
                  <span>
                    {photo.category} · {photo.church} · {formatDate(photo.event_date ?? "")}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
