"use client";

import { useEffect, useMemo, useState } from "react";
import type { MediaItem, MediaType } from "@/lib/data";
import { formatShortDate } from "@/lib/format";
import { IconArrowRight, IconHeadphones, IconMaximize, IconPlay, IconVideo, IconX } from "./icons";

type Filter = "todos" | MediaType;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "foto", label: "Fotos" },
  { value: "video", label: "Videos" },
  { value: "audio", label: "Audios" },
];

function youtubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  return match ? match[1] : null;
}

function mediaThumb(item: MediaItem): string {
  if (item.thumb_url) return item.thumb_url;
  const id = youtubeId(item.url);
  if (id) return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
  if (item.type === "foto") return item.url;
  return "";
}

export function MediaGallery({
  items,
  initialType = "todos",
  focusId,
}: {
  items: MediaItem[];
  initialType?: Filter;
  focusId?: string;
}) {
  const [filter, setFilter] = useState<Filter>(initialType);
  const [active, setActive] = useState<MediaItem | null>(() => items.find((item) => item.id === focusId) ?? null);

  const visible = useMemo(
    () => (filter === "todos" ? items : items.filter((item) => item.type === filter)),
    [filter, items],
  );

  useEffect(() => {
    if (!active) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [active]);

  return (
    <div>
      <div className="filter-row" role="tablist" aria-label="Filtrar por tipo de medio">
        {FILTERS.map((option) => (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={filter === option.value}
            className={`pill${filter === option.value ? " active" : ""}`}
            onClick={() => setFilter(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="empty">
          <strong>No hay contenido de este tipo</strong>
          <p>Prueba con otro filtro para ver fotos, videos y audios.</p>
        </div>
      ) : (
        <div className="media-grid">
          {visible.map((item) => {
            if (item.type === "audio") {
              return (
                <article key={item.id} id={`media-${item.id}`} className="media-card media-card-audio">
                  <div className="media-audio-body">
                    <div className="media-audio-top">
                      <span className="badge badge-soft badge-audio">
                        <IconHeadphones size={14} /> AUDIO
                      </span>
                      <span className="media-date">{formatShortDate(item.date)}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <a
                      className="btn btn-primary btn-sm"
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <IconArrowRight size={15} /> Abrir enlace
                    </a>
                  </div>
                </article>
              );
            }

            if (item.type === "video") {
              const thumb = mediaThumb(item);
              return (
                <article key={item.id} id={`media-${item.id}`} className="media-card">
                  <a
                    className="media-thumb"
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Abrir ${item.title} en una nueva pestaña`}
                  >
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumb} alt={item.title} loading="lazy" />
                    ) : (
                      <div className="media-thumb-placeholder" />
                    )}
                    <span className="badge badge-solid media-badge">VIDEO</span>
                    <span className="play-btn">
                      <IconPlay size={24} />
                    </span>
                  </a>
                  <div className="media-body">
                    <h3>{item.title}</h3>
                    <div className="media-meta">
                      <span>{formatShortDate(item.date)}</span>
                    </div>
                    <a href={item.url} target="_blank" rel="noreferrer" className="btn btn-ghost btn-xs">
                      <IconArrowRight size={14} /> Abrir enlace
                    </a>
                  </div>
                </article>
              );
            }

            return (
              <article key={item.id} id={`media-${item.id}`} className="media-card">
                <button
                  type="button"
                  className="media-thumb"
                  onClick={() => setActive(item)}
                  aria-label={`Ver ${item.title} en grande`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.url} alt={item.title} loading="lazy" />
                  <span className="badge badge-solid media-badge">FOTO</span>
                  <span className="expand-btn">
                    <IconMaximize size={17} />
                  </span>
                </button>
                <div className="media-body">
                  <h3>{item.title}</h3>
                  <div className="media-meta">
                    <span>{formatShortDate(item.date)}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {active && active.type === "foto" && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
        >
          <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="lightbox-close" onClick={() => setActive(null)} aria-label="Cerrar">
              <IconX size={22} />
            </button>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="lightbox-media" src={active.url} alt={active.title} />

            <div className="lightbox-caption">
              <span className="badge badge-soft">FOTO</span>
              <h3>{active.title}</h3>
              {active.description && <p>{active.description}</p>}
              <span className="media-date">{formatShortDate(active.date)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
