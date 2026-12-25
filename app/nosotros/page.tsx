import Link from "next/link";
import { IconArrowRight, IconBookOpen, IconHeart, IconShield, IconUsers } from "@/components/icons";
import { getSiteSettings, splitPairs } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Nosotros",
  description:
    "Conoce al distrito misionero Camagüey de la Convención Bautista de Cuba Oriental (CBCOr): iglesias bautistas comprometidas con el evangelio, la formación de discípulos y el servicio a Camagüey.",
  path: "/nosotros",
});

const VALUE_ICONS = [IconBookOpen, IconHeart, IconUsers, IconShield];

export default async function AboutPage() {
  const settings = await getSiteSettings();
  const history = settings.aboutHistory.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const values = splitPairs(settings.aboutValues);
  const team = splitPairs(settings.teamMembers);

  return (
    <main>
      <section className="page-head page-head-center">
        <div className="container">
          <span className="eyebrow">NOSOTROS</span>
          <h1>Una familia de iglesias bautistas en Camagüey</h1>
          <p>{settings.aboutIntro}</p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container about-grid">
          <div>
            <span className="eyebrow">NUESTRA HISTORIA</span>
            <h2>Camino juntos por la fe</h2>
            {history.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="about-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/fotos/misiones.webp" alt="Voluntarios del distrito sirviendo en un barrio de Camagüey" />
            <div className="about-photo-caption">
              <strong>Servir a la ciudad</strong>
              <span>Jóvenes y familias llevando esperanza a cada barrio.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head-center">
            <div>
              <span className="eyebrow">MISIÓN Y VISIÓN</span>
              <h2>Lo que nos mueve</h2>
            </div>
          </div>
          <div className="cards-2">
            <div className="value-card">
              <span className="icon-bubble">
                <IconArrowRight size={20} />
              </span>
              <h3>Nuestra misión</h3>
              <p>{settings.aboutMission}</p>
            </div>
            <div className="value-card">
              <span className="icon-bubble">
                <IconBookOpen size={20} />
              </span>
              <h3>Nuestra visión</h3>
              <p>{settings.aboutVision}</p>
            </div>
          </div>
        </div>
      </section>

      {values.length > 0 && (
        <section className="section section-soft">
          <div className="container">
            <div className="section-head section-head-center">
              <div>
                <span className="eyebrow">LO QUE CREEMOS</span>
                <h2>Cuatro convicciones que nos guían</h2>
              </div>
            </div>
            <div className="cards-4">
              {values.map((value, index) => {
                const Icon = VALUE_ICONS[index % VALUE_ICONS.length];
                return (
                  <div key={`${value.title}-${index}`} className="value-card">
                    <span className="icon-bubble">
                      <Icon size={20} />
                    </span>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {team.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head section-head-center">
              <div>
                <span className="eyebrow">EQUIPO</span>
                <h2>Las personas que acompañan el distrito</h2>
              </div>
            </div>
            <div className="cards-3">
              {team.map((person, index) => (
                <div key={`${person.title}-${index}`} className="team-card">
                  <span className="team-avatar">{person.title.slice(0, 1)}</span>
                  <div>
                    <h3>{person.title}</h3>
                    <p>{person.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-tight">
        <div className="container">
          <div className="cta-band">
            <div>
              <span className="eyebrow eyebrow-light">CONVENCIÓN BAUTISTA DE CUBA ORIENTAL (CBCOr)</span>
              <h2>¿Buscas una iglesia o tienes una petición de oración?</h2>
              <p>Escríbenos y un miembro del equipo se pondrá en contacto contigo.</p>
            </div>
            <Link href="/#contacto" className="btn btn-primary btn-lg">
              Contáctanos <IconArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
