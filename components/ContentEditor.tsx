"use client";

import { useCallback, useEffect, useState } from "react";
import { formatShortDate } from "@/lib/format";
import { IconCheck, IconPencil, IconPlus, IconTrash, IconX } from "./icons";

type Kind = "eventos" | "predicaciones";
type Item = Record<string, string> & { id: string };

type FieldDef = {
  key: string;
  label: string;
  textarea?: boolean;
  placeholder?: string;
  required?: boolean;
};

type EditorConfig = {
  title: string;
  noun: string;
  created: string;
  endpoint: string;
  badge: string;
  fields: FieldDef[];
  subtitle: (item: Record<string, string>) => string;
};

const CONFIG: Record<Kind, EditorConfig> = {
  eventos: {
    title: "Eventos",
    noun: "evento",
    created: "Evento agregado.",
    endpoint: "/api/autores/eventos",
    badge: "EVENTO",
    fields: [
      { key: "title", label: "Título", required: true, placeholder: "Culto de adoración dominical" },
      { key: "date", label: "Fecha (dd/mm/aaaa)", required: true, placeholder: "dd/mm/aaaa" },
      { key: "time", label: "Hora", placeholder: "9:00 a. m." },
      { key: "location", label: "Lugar", placeholder: "Templo Central, Camagüey" },
      { key: "description", label: "Descripción", textarea: true, placeholder: "Describe la actividad…" },
    ],
    subtitle: (item) => [item.time, item.location].filter(Boolean).join(" · "),
  },
  predicaciones: {
    title: "Predicaciones",
    noun: "predicación",
    created: "Predicación agregada.",
    endpoint: "/api/autores/predicaciones",
    badge: "PREDICACIÓN",
    fields: [
      { key: "title", label: "Título", required: true, placeholder: "Esperanza en tiempos difíciles" },
      { key: "series", label: "Serie", placeholder: "FIRMES EN LA FE" },
      { key: "author", label: "Autor", placeholder: "Pastor Daniel Rivas" },
      { key: "date", label: "Fecha (dd/mm/aaaa)", required: true, placeholder: "dd/mm/aaaa" },
      { key: "video_url", label: "Enlace del video (opcional)", placeholder: "https://www.youtube.com/watch?v=…" },
      { key: "thumb_url", label: "Imagen (opcional)", placeholder: "/fotos/esperanza.webp o https://…" },
      { key: "description", label: "Descripción", textarea: true, placeholder: "Resumen del mensaje…" },
    ],
    subtitle: (item) => [item.series, item.author].filter(Boolean).join(" · "),
  },
};

function todayShort(): string {
  const now = new Date();
  return `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;
}

function blankForm(config: EditorConfig): Record<string, string> {
  return Object.fromEntries(config.fields.map((field) => [field.key, field.key === "date" ? todayShort() : ""]));
}

export function ContentEditor({ kind }: { kind: Kind }) {
  const config = CONFIG[kind];
  const [items, setItems] = useState<Item[]>([]);
  const [form, setForm] = useState<Record<string, string>>(() => blankForm(config));
  const [editingId, setEditingId] = useState("");
  const [saving, setSaving] = useState(false);
  const [busyId, setBusyId] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await fetch(config.endpoint, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
    } catch {
      // ignore
    }
  }, [config.endpoint]);

  useEffect(() => {
    void load();
  }, [load]);

  function startNew() {
    setEditingId("");
    setForm(blankForm(config));
    setError("");
    setNotice("");
  }

  function startEdit(item: Item) {
    setEditingId(item.id);
    setForm(
      Object.fromEntries(
        config.fields.map((field) => [
          field.key,
          field.key === "date" ? formatShortDate(item[field.key] || "") : item[field.key] || "",
        ]),
      ),
    );
    setError("");
    setNotice("");
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch(config.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: editingId || undefined }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || `No se pudo guardar el ${config.noun}.`);
        setSaving(false);
        return;
      }
      setNotice(editingId ? "Cambios guardados." : config.created);
      setEditingId("");
      setForm(blankForm(config));
      await load();
    } catch {
      setError("No hay conexión con el servidor. Intenta de nuevo.");
    }
    setSaving(false);
  }

  async function remove(item: Item) {
    if (!window.confirm(`¿Eliminar «${item.title}»?`)) return;
    setBusyId(item.id);
    setError("");
    try {
      const res = await fetch(`${config.endpoint}?id=${encodeURIComponent(item.id)}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "No se pudo eliminar.");
      } else {
        if (editingId === item.id) startNew();
        await load();
      }
    } catch {
      setError("No hay conexión con el servidor.");
    }
    setBusyId("");
  }

  return (
    <section className="form-card" id={`editor-${kind}`}>
      <div className="form-card-head">
        <div>
          <h2>{config.title} del sitio</h2>
          <span className="hint">Contenido de ejemplo editable. Los cambios se ven al instante en el sitio.</span>
        </div>
      </div>
      <div className="content-editor">
        <form onSubmit={save}>
          <div className="form-grid">
            {config.fields.map((field) => (
              <div key={field.key} className={`field${field.textarea ? " full" : ""}`}>
                <label htmlFor={`${kind}-${field.key}`}>{field.label}</label>
                {field.textarea ? (
                  <textarea
                    id={`${kind}-${field.key}`}
                    rows={3}
                    required={field.required}
                    placeholder={field.placeholder}
                    value={form[field.key] ?? ""}
                    onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))}
                  />
                ) : (
                  <input
                    id={`${kind}-${field.key}`}
                    type="text"
                    required={field.required}
                    placeholder={field.placeholder}
                    value={form[field.key] ?? ""}
                    onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))}
                  />
                )}
              </div>
            ))}
          </div>
          {error && <div className="form-error" role="alert">{error}</div>}
          {notice && (
            <div className="alert alert-success" role="status">
              <IconCheck size={16} /> {notice}
            </div>
          )}
          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {editingId ? <><IconCheck size={15} /> Guardar cambios</> : <><IconPlus size={15} /> Agregar {config.noun}</>}
            </button>
            {editingId && (
              <button type="button" className="link-btn" onClick={startNew}>
                <IconX size={14} /> Cancelar edición
              </button>
            )}
          </div>
        </form>

        <div>
          <div className="mis-head">
            <h2>{config.title}</h2>
            <span className="count-pill">{items.length}</span>
          </div>
          {items.length === 0 ? (
            <p className="mis-empty">No hay {config.title.toLowerCase()} todavía.</p>
          ) : (
            <ul className="mis-list">
              {items.map((item) => (
                <li key={item.id} className={editingId === item.id ? "active" : ""}>
                  <div className="mis-top">
                    <span className="badge badge-soft">{config.badge}</span>
                    <span className="mis-date">{formatShortDate(item.date)}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="mis-author">{config.subtitle(item)}</p>
                  <div className="mis-actions">
                    <button type="button" className="btn btn-outline btn-xs" onClick={() => startEdit(item)}>
                      <IconPencil size={14} /> Editar
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-ghost btn-xs"
                      disabled={busyId === item.id}
                      onClick={() => void remove(item)}
                    >
                      <IconTrash size={14} /> {busyId === item.id ? "Eliminando…" : "Eliminar"}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
