"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SiteSettingKey, SiteSettings } from "@/lib/settings";
import { IconCheck } from "./icons";

type FieldDef = {
  key: SiteSettingKey;
  label: string;
  textarea?: boolean;
  rows?: number;
  hint?: string;
};

const GROUPS: { title: string; fields: FieldDef[] }[] = [
  {
    title: "Contacto",
    fields: [
      { key: "contactEmail", label: "Correo electrónico" },
      { key: "contactPhone", label: "Teléfono" },
      { key: "contactAddress", label: "Ubicación" },
      { key: "contactSchedule", label: "Horario de culto" },
      { key: "facebookUrl", label: "Enlace de Facebook" },
      { key: "youtubeUrl", label: "Enlace de YouTube" },
      { key: "instagramUrl", label: "Enlace de Instagram" },
      { key: "serviceName", label: "Nombre del culto (tarjeta de inicio)", hint: "Ej. Culto de adoración · Templo Central" },
      { key: "footerText", label: "Texto del pie de página", textarea: true, rows: 3 },
    ],
  },
  {
    title: "Inicio",
    fields: [
      { key: "heroTitleBefore", label: "Título principal (antes de la palabra destacada)" },
      { key: "heroTitleAccent", label: "Palabra destacada" },
      { key: "heroTitleAfter", label: "Título principal (después de la palabra destacada)" },
      { key: "heroLead", label: "Texto de presentación", textarea: true, rows: 3 },
      { key: "heroVerse", label: "Versículo del encabezado", textarea: true, rows: 2 },
      { key: "heroVerseCite", label: "Cita del versículo" },
      { key: "heroCard2Title", label: "Tarjeta «Una familia de iglesias»: título" },
      { key: "heroCard2Text", label: "Tarjeta «Una familia de iglesias»: texto" },
      { key: "contactHeading", label: "Título de la sección de contacto" },
      { key: "contactLead", label: "Introducción de la sección de contacto", textarea: true, rows: 2 },
      { key: "contactCardText", label: "Texto de la tarjeta de contacto", textarea: true, rows: 3 },
    ],
  },
  {
    title: "Nosotros",
    fields: [
      { key: "aboutIntro", label: "Presentación", textarea: true, rows: 2 },
      { key: "aboutHistory", label: "Nuestra historia", textarea: true, rows: 6, hint: "Separa los párrafos con una línea en blanco." },
      { key: "aboutMission", label: "Misión", textarea: true, rows: 2 },
      { key: "aboutVision", label: "Visión", textarea: true, rows: 2 },
      { key: "aboutValues", label: "Lo que creemos", textarea: true, rows: 5, hint: "Una línea por valor: Título | Texto" },
      { key: "teamMembers", label: "Equipo", textarea: true, rows: 3, hint: "Una línea por persona: Nombre | Rol" },
    ],
  },
];

export function SiteSettingsForm({
  initialSettings,
  emailProvider,
  adminEmail,
}: {
  initialSettings: SiteSettings;
  emailProvider: { id: string; label: string } | null;
  adminEmail: string;
}) {
  const router = useRouter();
  const [form, setForm] = useState<SiteSettings>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [testTo, setTestTo] = useState(adminEmail);
  const [testing, setTesting] = useState(false);
  const [testNotice, setTestNotice] = useState("");
  const [testError, setTestError] = useState("");

  function update(key: SiteSettingKey, value: string) {
    setForm((current) => ({ ...current, [key]: value }));
    setNotice("");
  }

  async function sendTest() {
    setTesting(true);
    setTestError("");
    setTestNotice("");
    try {
      const res = await fetch("/api/autores/config/test-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ to: testTo }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setTestError(data.error || "No se pudo enviar el correo de prueba.");
      } else {
        setTestNotice(`Correo de prueba enviado a ${data.to} con ${data.provider}.`);
      }
    } catch {
      setTestError("No hay conexión con el servidor. Intenta de nuevo.");
    }
    setTesting(false);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/autores/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "No se pudieron guardar los ajustes.");
        setSaving(false);
        return;
      }
      if (data.settings) setForm(data.settings);
      setNotice("Cambios guardados. Ya se muestran en el sitio.");
      router.refresh();
    } catch {
      setError("No hay conexión con el servidor. Intenta de nuevo.");
    }
    setSaving(false);
  }

  return (
    <form className="form-card" onSubmit={save}>
      <div className="form-card-head">
        <div>
          <h2>Contacto y textos del sitio</h2>
          <span className="hint">Estos datos sustituyen al texto de ejemplo en todas las páginas.</span>
        </div>
      </div>

      {GROUPS.map((group) => (
        <fieldset className="settings-group" key={group.title}>
          <legend>{group.title}</legend>
          <div className="form-grid">
            {group.fields.map((field) => (
              <div key={field.key} className={`field${field.textarea ? " full" : ""}`}>
                <label htmlFor={`set-${field.key}`}>{field.label}</label>
                {field.textarea ? (
                  <textarea
                    id={`set-${field.key}`}
                    rows={field.rows ?? 3}
                    value={form[field.key]}
                    onChange={(event) => update(field.key, event.target.value)}
                  />
                ) : (
                  <input
                    id={`set-${field.key}`}
                    type="text"
                    value={form[field.key]}
                    onChange={(event) => update(field.key, event.target.value)}
                  />
                )}
                {field.hint && <span className="hint">{field.hint}</span>}
              </div>
            ))}
          </div>
        </fieldset>
      ))}

      <fieldset className="settings-group">
        <legend>Correo</legend>
        <div className="email-test">
          <p className="hint">
            {emailProvider
              ? `Proveedor configurado: ${emailProvider.label}. Los códigos de acceso y los avisos de publicación se envían con él.`
              : "No hay proveedor de correo configurado. Agrega una clave (por ejemplo RESEND_API_KEY o BREVO_API_KEY) en los secretos del sitio."}
          </p>
          <div className="field">
            <label htmlFor="test-email-to">Enviar un correo de prueba a</label>
            <input
              id="test-email-to"
              type="email"
              value={testTo}
              onChange={(event) => {
                setTestTo(event.target.value);
                setTestNotice("");
                setTestError("");
              }}
            />
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={sendTest}
            disabled={testing || !emailProvider}
          >
            {testing ? "Enviando…" : "Enviar correo de prueba"}
          </button>
          {testNotice && (
            <div className="alert alert-success" role="status">
              <IconCheck size={16} /> {testNotice}
            </div>
          )}
          {testError && <div className="form-error" role="alert">{testError}</div>}
        </div>
      </fieldset>

      {error && <div className="form-error" role="alert">{error}</div>}
      {notice && (
        <div className="alert alert-success" role="status">
          <IconCheck size={16} /> {notice}
        </div>
      )}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
          {saving ? "Guardando…" : "Guardar cambios"}
        </button>
      </div>
    </form>
  );
}
