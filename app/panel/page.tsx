import { listArticles, listEvents } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Panel de contenido",
  description: "Panel de contenido de la Convención Bautista Camagüey (CBCOr).",
  path: "/panel",
  noIndex: true,
});

export default async function PanelPage() {
  const [articles, events] = await Promise.all([listArticles(), listEvents()]);
  return (
    <main>
      <section className="container section-list">
        <div className="admin-head">
          <div>
            <span className="eyebrow">PANEL DE CONTENIDO</span>
            <h1>Artículos publicados y eventos</h1>
            <p>Vista general del contenido visible en el portal.</p>
          </div>
          <div className="panel-actions">
            <Link href="/panel/ajustes" className="btn btn-primary btn-sm">
              Ajustes del sitio
            </Link>
            <Link href="/autores" className="btn btn-outline btn-sm">
              Área de autores
            </Link>
          </div>
        </div>

        <div className="admin-card" style={{ marginBottom: "2rem" }}>
          <h2>Artículos publicados ({articles.length})</h2>
          {articles.length === 0 ? (
            <p className="mis-empty">No hay artículos publicados todavía.</p>
          ) : (
            <ul className="mis-list">
              {articles.map((a) => (
                <li key={a.id}>
                  <div className="mis-top">
                    <span className="badge badge-soft">{a.category}</span>
                    <span className="mis-date">{a.published_date}</span>
                  </div>
                  <h3>{a.title}</h3>
                  <p className="mis-author">{a.author}</p>
                  <div className="mis-actions">
                    <Link href={`/articulos/${a.id}`} className="btn btn-ghost btn-xs" target="_blank">
                      Ver
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="admin-card">
          <h2>Eventos ({events.length})</h2>
          {events.length === 0 ? (
            <p className="mis-empty">No hay eventos registrados.</p>
          ) : (
            <ul className="mis-list">
              {events.map((e) => (
                <li key={e.id}>
                  <div className="mis-top">
                    <span className="badge badge-soft">EVENTO</span>
                    <span className="mis-date">{e.date}</span>
                  </div>
                  <h3>{e.title}</h3>
                  <p className="mis-author">{e.location} · {e.time}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
