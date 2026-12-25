"use client";

import { useEffect, useMemo, useState } from "react";
import type { MediaItem, MediaType } from "@/lib/data";
import { formatShortDate } from "@/lib/format";
import { videoEmbed, videoPreview } from "@/lib/media";
import { SmartImage } from "./SmartImage";
import { IconArrowRight, IconHeadphones, IconMaximize, IconPlay, IconX } from "./icons";

type Filter = "todos" | MediaType;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "foto", label: "Fotos" },
  { value: "video", label: "Videos" },
  { value: "audio", label: "Audios" },
];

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
  const [active, setActive] = useState<MediaItem | null>(null);
  const [mediaFailed, setMediaFailed] = useState(false);

  const visible = useMemo(
    () => (filter === "todos" ? items : items.filter((item) => item.type === filter)),
    [filter, items],
  );

  // Deep links from the home page and search: open the preview or highlight the card.
  useEffect(() => {
    if (!focusId) return;
    const item = items.find((entry) => entry.id === focusId);
    if (!item) return;
    if (item.type === "foto" || item.type === "video") {
      if (item.type === "video" && !videoEmbed(item.url)) {
        // Not embeddable: open the original link instead.
        window.open(item.url, "_blank", "noopener,noreferrer");
        return;
      }
      setActive(item);
    }
    const node = document.getElementById(`media-${focusId}`);
    if (node) node.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [focusId, items]);

  useEffect(() => {
    setMediaFailed(false);
  }, [active?.id]);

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

  const embed = active && active.type === "video" ? videoEmbed(active.url, true) : null;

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
                <article
                  key={item.id}
                  id={`media-${item.id}`}
                  className={`media-card media-card-audio${focusId === item.id ? " is-focus" : ""}`}
                >
                  <div className="media-audio-body">
                    <div className="media-audio-top">
                      <span className="badge badge-soft badge-audio">
                        <IconHeadphones size={14} /> AUDIO
                      </span>
                      <span className="media-date">{formatShortDate(item.date)}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <a className="btn btn-primary btn-sm" href={item.url} target="_blank" rel="noreferrer">
                      <IconArrowRight size={15} /> Abrir enlace
                    </a>
                  </div>
                </article>
              );
            }

            if (item.type === "video") {
              const preview = videoPreview(item);
              const playable = Boolean(videoEmbed(item.url));
              return (
                <article key={item.id} id={`media-${item.id}`} className="media-card">
                  <button
                    type="button"
                    className="media-thumb"
                    onClick={() => setActive(item)}
                    aria-label={`Ver ${item.title} en grande`}
                  >
                    {preview.kind === "image" && <SmartImage src={preview.src} alt={item.title} loading="lazy" />}
                    {preview.kind === "video" && (
                      <video src={preview.src} muted playsInline preload="metadata" aria-hidden="true" />
                    )}
                    {preview.kind === "none" && <span className="media-thumb-placeholder" aria-hidden="true" />}
                    <span className="badge badge-solid media-badge">VIDEO</span>
                    <span className="play-btn">
                      <IconPlay size={24} />
                    </span>
                  </button>
                  <div className="media-body">
                    <h3>{item.title}</h3>
                    <div className="media-meta">
                      <span>{formatShortDate(item.date)}</span>
                    </div>
                    {playable ? (
                      <button type="button" className="btn btn-ghost btn-xs" onClick={() => setActive(item)}>
                        <IconPlay size={14} /> Ver vista previa
                      </button>
                    ) : (
                      <a href={item.url} target="_blank" rel="noreferrer" className="btn btn-ghost btn-xs">
                        <IconArrowRight size={14} /> Abrir enlace
                      </a>
                    )}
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
                  <SmartImage src={item.url} alt={item.title} loading="lazy" />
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

      {active && (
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

            {active.type === "foto" &&
              (mediaFailed ? (
                <div className="lightbox-error">
                  <strong>No se pudo cargar la vista previa de esta foto.</strong>
                  <p>El enlace externo puede estar roto o no permitir mostrarse fuera de su sitio.</p>
                  <a href={active.url} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                    <IconArrowRight size={15} /> Abrir enlace original
                  </a>
                </div>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  className="lightbox-media"
                  src={active.url}
                  alt={active.title}
                  onError={() => setMediaFailed(true)}
                />
              ))}

            {active.type === "video" &&
              (embed && embed.kind !== "direct" ? (
                <div className="lightbox-video">
                  <iframe
                    src={embed.src}
                    title={active.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : embed && embed.kind === "direct" ? (
                // eslint-disable-next-line jsx-a11y/media-has-caption
                <video className="lightbox-media" src={embed.src} controls autoPlay playsInline />
              ) : (
                <div className="lightbox-error">
                  <strong>Este video no se puede mostrar aquí.</strong>
                  <p>Abre el enlace original para verlo en su sitio.</p>
                  <a href={active.url} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                    <IconArrowRight size={15} /> Abrir video
                  </a>
                </div>
              ))}

            <div className="lightbox-caption">
              <span className="badge badge-soft">{active.type === "video" ? "VIDEO" : "FOTO"}</span>
              <h3>{active.title}</h3>
              {active.description && <p>{active.description}</p>}
              <span className="media-date">{formatShortDate(active.date)}</span>
              <a href={active.url} target="_blank" rel="noreferrer" className="btn btn-outline btn-xs">
                <IconArrowRight size={14} /> Abrir enlace original
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
