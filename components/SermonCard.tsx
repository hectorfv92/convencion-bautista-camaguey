import Link from "next/link";
import type { Sermon } from "@/lib/data";
import { formatShortDate } from "@/lib/format";
import { IconPlay } from "./icons";

export function SermonCard({ sermon }: { sermon: Sermon }) {
  const href = `/predicaciones/${sermon.id}`;
  return (
    <article className="sermon-card">
      <Link href={href} className="sermon-thumb" tabIndex={-1} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sermon.thumb_url || "/fotos/esperanza.webp"} alt="" loading="lazy" />
        <span className="play-btn">
          <IconPlay size={22} />
        </span>
      </Link>
      <div className="sermon-body">
        <span className="badge badge-soft">SERIE: {sermon.series}</span>
        <h3>
          <Link href={href}>{sermon.title}</Link>
        </h3>
        <p>{sermon.description}</p>
        <div className="sermon-meta">
          <span>{sermon.author}</span>
          <span className="meta-dot" />
          <span>{formatShortDate(sermon.date)}</span>
        </div>
      </div>
    </article>
  );
}
