import Link from "next/link";
import { ActivityCard } from "@/components/ActivityCard";
import { CATEGORIES, getStats, listActivities } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [activities, stats] = await Promise.all([listActivities(), getStats()]);
  const latest = activities.slice(0, 6);
  const heroImage = activities[0]?.cover_url || "/fotos/culto.jpg";

  return (
    <main>
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="container hero-content">
          <span className="eyebrow">Red de iglesias bautistas · Noticias y galería</span>
          <h1>La vida de nuestras iglesias, en fotos y palabras.</h1>
          <p className="hero-sub">
            Cultos, bautismos, campamentos y servicio a la comunidad. Un solo lugar para compartir lo que Dios
            está haciendo entre nosotros.
          </p>
          <div className="hero-actions">
            <Link href="/galeria" className="btn btn-primary">
              Ver la galería
            </Link>
            <Link href="/publicar" className="btn btn-ghost">
              Publicar una actividad
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>{stats.activities}</strong>
              <span>Actividades publicadas</span>
            </div>
            <div className="hero-stat">
              <strong>{stats.photos}</strong>
              <span>Fotos compartidas</span>
            </div>
            <div className="hero-stat">
              <strong>{stats.churches}</strong>
              <span>Iglesias y redes</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="filter-row">
            {CATEGORIES.map((category) => (
              <Link key={category} href={`/galeria?cat=${encodeURIComponent(category)}`} className="pill">
                {category}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Últimas actividades</span>
              <h2>Lo que compartimos esta temporada</h2>
              <p>Noticias breves con las fotos de cada encuentro. Toca una actividad para ver la historia completa.</p>
            </div>
            <Link href="/galeria" className="text-link">
              Ver toda la galería →
            </Link>
          </div>

          {latest.length === 0 ? (
            <div className="empty">
              <strong>Aún no hay actividades</strong>
              <p>Sé el primero en compartir una foto de tu iglesia.</p>
            </div>
          ) : (
            <div className="cards">
              {latest.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-band">
            <div>
              <h2>¿Tienes fotos de tu iglesia?</h2>
              <p>
                Entra con tu cuenta, sube las fotos de la actividad y comparte la noticia con todos. Publicar toma
                menos de dos minutos.
              </p>
            </div>
            <Link href="/publicar" className="btn btn-primary">
              Publicar ahora
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
