import type { EventItem } from "@/lib/data";
import { dateParts } from "@/lib/format";
import { IconClock, IconMapPin } from "./icons";

export function EventCard({ event }: { event: EventItem }) {
  const parts = dateParts(event.date);
  return (
    <article id={event.id} className="event-card">
      <div className="event-date" aria-hidden="true">
        <strong>{parts.day}</strong>
        <span>{parts.month}</span>
      </div>
      <div className="event-body">
        <h3>{event.title}</h3>
        <p>{event.description}</p>
        <div className="event-meta">
          <span>
            <IconMapPin size={15} /> {event.location}
          </span>
          <span>
            <IconClock size={15} /> {event.time}
          </span>
        </div>
      </div>
    </article>
  );
}
