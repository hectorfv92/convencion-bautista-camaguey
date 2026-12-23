"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORIES } from "@/lib/data";

const MAX_PHOTOS = 12;

export function PublishForm({ userName }: { userName: string }) {
  const router = useRouter();
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const today = new Date().toISOString().slice(0, 10);

  const previews = useMemo(() => files.map((file) => ({ file, url: URL.createObjectURL(file) })), [files]);

  useEffect(() => {
    return () => {
      previews.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [previews]);

  function addFiles(list: FileList | null) {
    if (!list) return;
    setError("");
    const incoming = Array.from(list);
    setFiles((current) => {
      const next = [...current, ...incoming];
      if (next.length > MAX_PHOTOS) {
        setError(`Puedes subir hasta ${MAX_PHOTOS} fotos por actividad.`);
      }
      return next.slice(0, MAX_PHOTOS);
    });
    if (fileInput.current) fileInput.current.value = "";
  }

  function removeFile(index: number) {
    setFiles((current) => current.filter((_, i) => i !== index));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (files.length === 0) {
      setError("Agrega al menos una foto de la actividad.");
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    data.delete("photos");
    for (const file of files) data.append("photos", file);

    setSubmitting(true);
    try {
      const response = await fetch("/api/activities", { method: "POST", body: data });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(result.error || "No se pudo publicar. Intenta de nuevo.");
        setSubmitting(false);
        return;
      }
      router.push(`/actividades/${result.id}`);
      router.refresh();
    } catch {
      setError("No hay conexión con el servidor. Intenta de nuevo.");
      setSubmitting(false);
    }
  }

  return (
    <div className="publish-layout">
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="field full">
            <label htmlFor="title">Título de la actividad</label>
            <input
              id="title"
              name="title"
              type="text"
              required
              minLength={4}
              maxLength={140}
              placeholder="Ej. Noche de adoración en familia"
            />
          </div>

          <div className="field">
            <label htmlFor="church">Iglesia o red</label>
            <input
              id="church"
              name="church"
              type="text"
              required
              maxLength={120}
              placeholder="Ej. Iglesia Bautista Betel"
            />
          </div>

          <div className="field">
            <label htmlFor="category">Categoría</label>
            <select id="category" name="category" required defaultValue={CATEGORIES[0]}>
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="event_date">Fecha de la actividad</label>
            <input id="event_date" name="event_date" type="date" required defaultValue={today} />
          </div>

          <div className="field">
            <label htmlFor="summary">Resumen corto</label>
            <input
              id="summary"
              name="summary"
              type="text"
              maxLength={400}
              placeholder="Una línea para la vista previa"
            />
          </div>

          <div className="field full">
            <label htmlFor="body">Historia de la actividad</label>
            <textarea
              id="body"
              name="body"
              maxLength={6000}
              placeholder="Cuenta cómo fue el encuentro, quiénes participaron y qué aprendimos. Separa los párrafos con una línea en blanco."
            />
          </div>

          <div className="field full">
            <label htmlFor="photos">Fotos</label>
            <div className="dropzone">
              <input
                ref={fileInput}
                id="photos"
                name="photos"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                multiple
                onChange={(e) => addFiles(e.target.files)}
              />
              <span>
                <strong>Elige fotos</strong> o arrástralas aquí · JPG, PNG, WEBP, GIF o AVIF · hasta {MAX_PHOTOS}{" "}
                fotos de 12 MB cada una
              </span>
            </div>
            {previews.length > 0 && (
              <div className="preview-grid">
                {previews.map((preview, index) => (
                  <div className="preview" key={preview.url}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={preview.url} alt={preview.file.name} />
                    <button type="button" onClick={() => removeFile(index)} aria-label="Quitar foto">
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
            <span className="hint">
              La primera foto será la portada de la actividad. Las fotos serán visibles para todo el público.
            </span>
          </div>
        </div>

        {error && <div className="form-error">{error}</div>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Publicando..." : "Publicar actividad"}
          </button>
          <span className="hint" style={{ color: "var(--muted)", fontSize: 13 }}>
            Publicas como {userName}
          </span>
        </div>
      </form>

      <aside className="aside-card">
        <h3>Consejos para una buena publicación</h3>
        <dl>
          <div>
            <dt>Título claro</dt>
            <dd style={{ color: "var(--muted)" }}>Di qué pasó y dónde, en pocas palabras.</dd>
          </div>
          <div>
            <dt>Fotos con luz natural</dt>
            <dd style={{ color: "var(--muted)" }}>Las fotos horizontales lucen mejor en la portada.</dd>
          </div>
          <div>
            <dt>Pide permiso</dt>
            <dd style={{ color: "var(--muted)" }}>Asegúrate de que las personas en las fotos estén de acuerdo.</dd>
          </div>
          <div>
            <dt>Cuenta la historia</dt>
            <dd style={{ color: "var(--muted)" }}>Dos o tres párrafos bastan para inspirar a otras iglesias.</dd>
          </div>
        </dl>
      </aside>
    </div>
  );
}
