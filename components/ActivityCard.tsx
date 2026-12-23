import Link from "next/link";
import type { Activity } from "@/lib/data";
import { formatDate } from "@/lib/format";

export function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <Link href={`/actividades/${activity.id}`} className="card">
      <div className="card-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={activity.cover_url || "https://tengo-fotos-tgayp7-preview.freebuff.site/fotos/culto.avif"}
          alt={activity.title}
          loading="lazy"
        />
        <span className="chip">{activity.category}</span>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span>{formatDate(activity.event_date)}</span>
          <span className="dot">•</span>
          <span>{activity.church}</span>
        </div>
        <h3>{activity.title}</h3>
        <p>{activity.summary}</p>
        <div className="card-foot">
          <span>
            {Number(activity.photo_count ?? 0)} {Number(activity.photo_count ?? 0) === 1 ? "foto" : "fotos"}
          </span>
          <span className="text-link">Ver actividad →</span>
        </div>
      </div>
    </Link>
  );
}
