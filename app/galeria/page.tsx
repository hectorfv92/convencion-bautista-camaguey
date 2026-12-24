import { MediaGallery } from "@/components/MediaGallery";
import { listMedia, type MediaType } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Galería",
  description:
    "Fotos, videos y audios de la vida de las iglesias de la Convención Bautista Camagüey (CBCOr): cultos, bautismos, campamentos y misiones.",
  path: "/galeria",
});

type Filter = "todos" | MediaType;

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ tipo?: string; ver?: string }>;
}) {
  const params = await searchParams;
  const tipo: Filter =
    params.tipo === "foto" || params.tipo === "video" || params.tipo === "audio" ? params.tipo : "todos";
  const items = await listMedia();
  const focusId = typeof params.ver === "string" ? params.ver.slice(0, 80) : undefined;

  return (
    <main>
      <section className="page-head page-head-center">
        <div className="container">
          <span className="eyebrow">ARCHIVO MULTIMEDIA</span>
          <h1>Fotos, videos y audios de la vida de la iglesia.</h1>
          <p>
            Filtra por tipo de medio para encontrar lo que buscas. Toca una foto o un video para verlo en grande.
          </p>
        </div>
      </section>

      <section className="container section-list">
        <MediaGallery items={items} initialType={tipo} focusId={focusId} />
      </section>
    </main>
  );
}
