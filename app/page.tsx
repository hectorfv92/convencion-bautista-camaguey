import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { EventCard } from "@/components/EventCard";
import { SermonCard } from "@/components/SermonCard";
import {
  IconArrowRight,
  IconCalendar,
  IconHeadphones,
  IconMail,
  IconMapPin,
  IconPhone,
  IconPlay,
  IconUsers,
} from "@/components/icons";
import { SmartImage } from "@/components/SmartImage";
import { formatShortDate } from "@/lib/format";
import { listArticles, listEvents, listMedia, listSermons } from "@/lib/data";
import { videoPreview } from "@/lib/media";
import { getSiteSettings, telHref } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [articles, sermons, events, media, settings] = await Promise.all([
    listArticles(3),
    listSermons(),
    listEvents(3),
    listMedia(),
    getSiteSettings(),
  ]);

  const pickMedia = (id: string) => media.find((item) => item.id === id) ?? null;
  const preview = [
    pickMedia("bautismos-en-el-rio"),
    pickMedia("conferencia-distrital-2026"),
    pickMedia("himno-grande-es-tu-fidelidad"),
    pickMedia("culto-de-adoracion-dominical-foto"),
  ].filter((item): item is NonNullable<typeof item> => item !== null);

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Convención Bautista Camagüey · CBCOr</span>
            <h1>
              {settings.heroTitleBefore} <span className="accent">{settings.heroTitleAccent}</span> {settings.heroTitleAfter}
            </h1>
            <p className="hero-lead">{settings.heroLead}</p>
            <blockquote className="hero-verse">
              {settings.heroVerse}
              <cite>{settings.heroVerseCite}</cite>
            </blockquote>
            <div className="hero-actions">
              <Link href="/predicaciones" className="btn btn-primary btn-lg">
                <IconPlay size={17} /> Ver predicaciones
              </Link>
              <Link href="/nosotros" className="btn btn-outline btn-lg">
                Conocer más
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-photo">
              <SmartImage
                src="/fotos/esperanza.webp"
                alt="Iglesia bautista al amanecer en Camagüey"
                loading="eager"
                fetchPriority="high"
                width={240}
                height={180}
              />
            </div>
            <div className="hero-card hero-card-top">
              <span className="hero-card-icon">
                <IconCalendar size={18} />
              </span>
              <div>
                <strong>{settings.contactSchedule}</strong>
                <span>{settings.serviceName}</span>
              </div>
            </div>
            <div className="hero-card hero-card-bottom">
              <span className="hero-card-icon">
                <IconUsers size={18} />
              </span>
              <div>
                <strong>{settings.heroCard2Title}</strong>
                <span>{settings.heroCard2Text}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Artículos recientes */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">ARTÍCULOS</span>
              <h2>Historias y noticias del distrito</h2>
              <p>Testimonios, devocionales y novedades de las iglesias que forman parte de nuestra familia.</p>
            </div>
            <Link href="/articulos" className="text-link">
              Ver todos los artículos <IconArrowRight size={15} />
            </Link>
          </div>
          <div className="cards-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Predicaciones destacadas */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">PREDICACIONES</span>
              <h2>Mensajes para fortalecer tu fe</h2>
              <p>Escucha y comparte las predicaciones de nuestros pastores y líderes.</p>
            </div>
            <Link href="/predicaciones" className="text-link">
              Ver todas las predicaciones <IconArrowRight size={15} />
            </Link>
          </div>
          <div className="cards-3">
            {sermons.slice(0, 3).map((sermon) => (
              <SermonCard key={sermon.id} sermon={sermon} />
            ))}
          </div>
        </div>
      </section>

      {/* Próximos eventos */}
      <section className="section section-soft">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">EVENTOS</span>
              <h2>Próximos encuentros</h2>
              <p>Reserva la fecha y acompáñanos en las actividades del distrito.</p>
            </div>
            <Link href="/eventos" className="text-link">
              Ver todos los eventos <IconArrowRight size={15} />
            </Link>
          </div>
          <div className="event-list">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Galería preview */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">ARCHIVO MULTIMEDIA</span>
              <h2>La vida de la iglesia, en fotos, videos y audios</h2>
              <p>Un vistazo a lo que compartimos cada semana en nuestras congregaciones.</p>
            </div>
            <Link href="/galeria" className="text-link">
              Ver la galería completa <IconArrowRight size={15} />
            </Link>
          </div>

          <div className="preview-grid">
            {preview.map((item) =>
              item.type === "audio" ? (
                <Link key={item.id} href={`/galeria?ver=${item.id}`} className="preview-tile preview-tile-audio">
                  <span className="badge badge-soft badge-audio">
                    <IconHeadphones size={14} /> AUDIO
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="preview-audio-bar" aria-hidden="true">
                    <IconPlay size={16} /> Reproducir en la galería
                  </span>
                </Link>
              ) : (
                <Link key={item.id} href={`/galeria?ver=${item.id}`} className="preview-tile">
                  {item.type === "video" ? (
                    (() => {
                      const preview = videoPreview(item);
                      if (preview.kind === "image") {
                        return <SmartImage src={preview.src} alt={item.title} loading="lazy" />;
                      }
                      if (preview.kind === "video") {
                        return <video src={preview.src} muted playsInline preload="metadata" aria-hidden="true" />;
                      }
                      return <span className="media-thumb-placeholder" aria-hidden="true" />;
                    })()
                  ) : (
                    <SmartImage src={item.thumb_url || item.url} alt={item.title} loading="lazy" />
                  )}
                  <span className="badge badge-solid media-badge">{item.type === "video" ? "VIDEO" : "FOTO"}</span>
                  {item.type === "video" && (
                    <span className="play-btn">
                      <IconPlay size={22} />
                    </span>
                  )}
                  <span className="preview-caption">
                    <strong>{item.title}</strong>
                    <span>{formatShortDate(item.date)}</span>
                  </span>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      {/* CTA autores */}
      <section className="section-tight">
        <div className="container">
          <div className="cta-band">
            <div>
              <span className="eyebrow eyebrow-light">ÁREA DE AUTORES</span>
              <h2>¿Tienes una historia que contar?</h2>
              <p>
                Escribe y administra tus artículos desde tu panel personal. Comparte lo que Dios está haciendo en tu
                iglesia y en tu comunidad.
              </p>
            </div>
            <Link href="/autores" className="btn btn-primary btn-lg">
              Entrar al área de autores <IconArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section className="section section-soft" id="contacto">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">CONTACTO</span>
            <h2>{settings.contactHeading}</h2>
            <p className="section-lead">{settings.contactLead}</p>
            <ul className="contact-list">
              <li>
                <span className="contact-icon">
                  <IconMapPin size={18} />
                </span>
                <div>
                  <strong>Ubicación</strong>
                  <span>{settings.contactAddress}</span>
                </div>
              </li>
              <li>
                <span className="contact-icon">
                  <IconCalendar size={18} />
                </span>
                <div>
                  <strong>Horario</strong>
                  <span>{settings.contactSchedule}</span>
                </div>
              </li>
              <li>
                <span className="contact-icon">
                  <IconMail size={18} />
                </span>
                <div>
                  <strong>Correo electrónico</strong>
                  <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
                </div>
              </li>
              <li>
                <span className="contact-icon">
                  <IconPhone size={18} />
                </span>
                <div>
                  <strong>Teléfono</strong>
                  <a href={telHref(settings.contactPhone)}>{settings.contactPhone}</a>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-card">
            <span className="badge badge-soft">TEMPLO CENTRAL</span>
            <h3>Convención Bautista Camagüey (CBCOr)</h3>
            <p>{settings.contactCardText}</p>
            <div className="contact-card-actions">
              <a href={`mailto:${settings.contactEmail}`} className="btn btn-primary">
                <IconMail size={16} /> Escríbenos
              </a>
              <Link href="/nosotros" className="btn btn-outline">
                Conoce el distrito
              </Link>
            </div>
            <div className="contact-card-note">
              <IconCalendar size={16} />
              <span>
                {settings.contactSchedule} · {settings.contactAddress}
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
