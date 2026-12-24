import Link from "next/link";
import { IconArrowRight, IconBookOpen, IconHeart, IconShield, IconUsers } from "@/components/icons";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Nosotros",
  description:
    "Conoce a la Convención Bautista Camagüey (CBCOr): un distrito de iglesias bautistas comprometidas con el evangelio, la formación de discípulos y el servicio a Camagüey.",
  path: "/nosotros",
});

const VALUES = [
  {
    icon: IconBookOpen,
    title: "La Palabra",
    text: "Creemos en la Biblia como la Palabra de Dios, fundamento de nuestra fe y de nuestra enseñanza.",
  },
  {
    icon: IconHeart,
    title: "El evangelio",
    text: "Proclamamos a Jesucristo como Salvador y Señor, y llevamos su mensaje a cada hogar de Camagüey.",
  },
  {
    icon: IconUsers,
    title: "La comunidad",
    text: "Caminamos juntos como una familia de iglesias que se cuida, se anima y sirve a su ciudad.",
  },
  {
    icon: IconShield,
    title: "El servicio",
    text: "Servimos a los más necesitados con amor práctico, en el nombre de Cristo y por el bien de todos.",
  },
];

const TEAM = [
  { name: "Pastor Daniel Rivas", role: "Pastor principal del distrito" },
  { name: "Pastora Ana Rodríguez", role: "Liderazgo de enseñanza y formación" },
  { name: "Equipo distrital", role: "Comunicaciones y vida de iglesia" },
];

export default function AboutPage() {
  return (
    <main>
      <section className="page-head page-head-center">
        <div className="container">
          <span className="eyebrow">NOSOTROS</span>
          <h1>Una familia de iglesias bautistas en Camagüey</h1>
          <p>
            La Convención Bautista Camagüey (CBCOr) reúne a iglesias comprometidas con la predicación del evangelio, la
            formación de discípulos y el servicio a la ciudad.
          </p>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container about-grid">
          <div>
            <span className="eyebrow">NUESTRA HISTORIA</span>
            <h2>Camino juntos por la fe</h2>
            <p>
              Desde sus inicios, el distrito ha sido un espacio de comunión entre iglesias bautistas de Camagüey.
              Compartimos la misma fe, el mismo Señor y la misma misión: que cada persona en nuestra ciudad pueda
              conocer el amor de Dios.
            </p>
            <p>
              Hoy trabajamos juntos en áreas de enseñanza, misiones, jóvenes, familia y acción social. Cada iglesia
              conserva su identidad y sus dones, y al mismo tiempo camina unida a las demás para fortalecerse.
            </p>
            <p>
              Este portal nació para compartir lo que Dios hace entre nosotros: artículos, predicaciones, eventos y
              la vida de nuestras congregaciones en fotos, videos y audios.
            </p>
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
              <p>
                Proclamar el evangelio de Jesucristo, formar discípulos maduros en la fe y servir a la comunidad de
                Camagüey con amor y esperanza.
              </p>
            </div>
            <div className="value-card">
              <span className="icon-bubble">
                <IconBookOpen size={20} />
              </span>
              <h3>Nuestra visión</h3>
              <p>
                Ser un distrito de iglesias saludables y fructíferas, unidas en comunión, presentes en cada barrio y
                comprometidas con la transformación de su ciudad.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-head section-head-center">
            <div>
              <span className="eyebrow">LO QUE CREEMOS</span>
              <h2>Cuatro convicciones que nos guían</h2>
            </div>
          </div>
          <div className="cards-4">
            {VALUES.map((value) => (
              <div key={value.title} className="value-card">
                <span className="icon-bubble">
                  <value.icon size={20} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head section-head-center">
            <div>
              <span className="eyebrow">EQUIPO</span>
              <h2>Las personas que acompañan el distrito</h2>
            </div>
          </div>
          <div className="cards-3">
            {TEAM.map((person) => (
              <div key={person.name} className="team-card">
                <span className="team-avatar">{person.name.slice(0, 1)}</span>
                <div>
                  <h3>{person.name}</h3>
                  <p>{person.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className="cta-band">
            <div>
              <span className="eyebrow eyebrow-light">CONVENCIÓN BAUTISTA CAMAGÜEY</span>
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
