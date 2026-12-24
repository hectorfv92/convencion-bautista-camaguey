import Link from "next/link";
import { EventCard } from "@/components/EventCard";
import { IconCalendar, IconMail, IconMapPin } from "@/components/icons";
import { listEvents } from "@/lib/data";
import { getSiteSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Eventos",
  description:
    "Cultos, vigilias, campamentos y conferencias de las iglesias bautistas de Camagüey. Consulta las próximas actividades de CBCOr.",
  path: "/eventos",
});

export default async function EventsPage() {
  const [events, settings] = await Promise.all([listEvents(), getSiteSettings()]);

  return (
    <main>
      <section className="page-head page-head-center">
        <div className="container">
          <span className="eyebrow">EVENTOS</span>
          <h1>Próximos encuentros</h1>
          <p>
            Acompáñanos en las actividades del distrito: cultos, vigilias, campamentos y conferencias para todas las
            edades.
          </p>
        </div>
      </section>

      <section className="container section-list events-layout">
        <div className="event-list">
          {events.length === 0 ? (
            <div className="empty">
              <strong>No hay eventos programados</strong>
              <p>Pronto anunciaremos las próximas actividades del distrito.</p>
            </div>
          ) : (
            events.map((event) => <EventCard key={event.id} event={event} />)
          )}
        </div>

        <aside className="aside-card aside-card-soft events-aside">
          <span className="eyebrow">VISÍTANOS</span>
          <h3>Un lugar para todos</h3>
          <p>
            {settings.serviceName}. No necesitas invitación: ven como estás.
          </p>
          <ul className="aside-info">
            <li>
              <IconCalendar size={16} /> {settings.contactSchedule}
            </li>
            <li>
              <IconMapPin size={16} /> {settings.contactAddress}
            </li>
            <li>
              <IconMail size={16} /> <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
            </li>
          </ul>
          <Link href="/#contacto" className="btn btn-outline btn-sm" style={{ width: "100%" }}>
            Contáctanos
          </Link>
        </aside>
      </section>
    </main>
  );
}
