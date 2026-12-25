"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ARTICLE_CATEGORIES, type Article, type Author, type MediaItem } from "@/lib/data";
import { formatShortDate } from "@/lib/format";
import { IconCheck, IconGoogle, IconLogOut, IconPencil, IconPlus, IconTrash, IconUser, IconX } from "@/components/icons";

type FormState = {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  video_url: string;
  summary: string;
  content: string;
  gallery: string;
  status: string;
};

function todayShort(): string {
  const now = new Date();
  return `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()}`;
}

function emptyForm(author = ""): FormState {
  return {
    id: "",
    title: "",
    category: ARTICLE_CATEGORIES[0],
    author,
    date: todayShort(),
    video_url: "",
    summary: "",
    content: "",
    gallery: "",
    status: "",
  };
}

type Tab = "articulos" | "revision" | "media" | "autores";

export function AuthorArea({ initialEmail, emailConfigured = true, authError = "" }: { initialEmail: string; emailConfigured?: boolean; authError?: string }) {
  const [email, setEmail] = useState(initialEmail);
  const [role, setRole] = useState<string>("");
  const [step, setStep] = useState<"email" | "code">("email");
  const [inputEmail, setInputEmail] = useState(initialEmail);
  const [code, setCode] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [info, setInfo] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [tab, setTab] = useState<Tab>("articulos");

  const [articles, setArticles] = useState<Article[]>([]);
  const [form, setForm] = useState<FormState>(() => emptyForm());
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState("");
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [notice, setNotice] = useState("");
  const formTop = useRef<HTMLFormElement>(null);

  const [pending, setPending] = useState<Article[]>([]);
  const [reviewBusy, setReviewBusy] = useState("");

  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [mediaForm, setMediaForm] = useState({ type: "foto", title: "", description: "", date: todayShort(), url: "" });
  const [mediaError, setMediaError] = useState("");
  const [mediaSaving, setMediaSaving] = useState(false);
  const [mediaDeleting, setMediaDeleting] = useState("");

  const [authors, setAuthors] = useState<Author[]>([]);
  const [authorForm, setAuthorForm] = useState({ email: "", name: "", role: "author" });
  const [authorError, setAuthorError] = useState("");
  const [authorSaving, setAuthorSaving] = useState(false);

  const formRefCurrent = { coverInput: null as HTMLInputElement | null };

  const loadProfile = useCallback(async () => {
    try {
      const res = await fetch("/api/autores/yo", { cache: "no-store" });
      const data = await res.json();
      if (data.email) {
        setRole(data.role || "author");
      }
    } catch {
      // ignore
    }
  }, []);

  const loadArticles = useCallback(async () => {
    try {
      const response = await fetch("/api/autores/articulos", { cache: "no-store" });
      if (response.status === 401) {
        setEmail("");
        return;
      }
      const data = await response.json();
      setArticles(Array.isArray(data.articles) ? data.articles : []);
    } catch {
      // ignore
    }
  }, []);

  const loadPending = useCallback(async () => {
    try {
      const res = await fetch("/api/autores/articulos?pending=1", { cache: "no-store" });
      // fallback: fetch all via list? We'll fetch pending through a dedicated call if available; otherwise filter client-side.
    } catch {
      // ignore
    }
  }, []);

  const loadMedia = useCallback(async () => {
    try {
      const res = await fetch("/api/autores/media", { cache: "no-store" });
      if (res.status === 401) return;
      const data = await res.json();
      setMediaItems(Array.isArray(data.items) ? data.items : []);
    } catch {
      // ignore
    }
  }, []);

  const loadAuthors = useCallback(async () => {
    try {
      const res = await fetch("/api/autores/autores", { cache: "no-store" });
      if (res.status === 401 || res.status === 403) return;
      const data = await res.json();
      setAuthors(Array.isArray(data.authors) ? data.authors : []);
    } catch {
      // ignore
    }
  }, []);

  // Pending articles: fetch via search? We'll fetch all articles list endpoint not available for pending. Add client fetch to a new route? 
  // Instead, fetch pending from a simple endpoint by filtering /api/autores/articulos? No. We'll create pending list by calling a new route /api/autores/pendientes.
  const loadPendingArticles = useCallback(async () => {
    try {
      const res = await fetch("/api/autores/pendientes", { cache: "no-store" });
      if (res.status === 401 || res.status === 403) return;
      const data = await res.json();
      setPending(Array.isArray(data.articles) ? data.articles : []);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (email) {
      void loadProfile();
      setForm((current) => (current.author ? current : { ...current, author: email.split("@")[0] }));
      void loadArticles();
      void loadMedia();
    }
  }, [email, loadArticles, loadMedia, loadProfile]);

  useEffect(() => {
    if (!email) return;
    if (role === "reviewer" || role === "admin") void loadPendingArticles();
    if (role === "admin") void loadAuthors();
  }, [email, role, loadPendingArticles, loadAuthors]);

  /* ---------------- Verification ---------------- */

  async function sendCode(event?: React.FormEvent) {
    event?.preventDefault();
    setError("");
    setNotice("");
    const target = inputEmail.trim().toLowerCase();
    if (!target) {
      setError("Escribe tu correo electrónico.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/autores/codigo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: target }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "No se pudo enviar el código. Intenta de nuevo.");
        setLoading(false);
        return;
      }
      setStep("code");
      setCode("");
      setDemoCode(data.demoCode || "");
      setInfo("Te enviamos un código de 6 dígitos. Revisa tu correo, incluida la carpeta de spam.");
    } catch {
      setError("No hay conexión con el servidor. Intenta de nuevo.");
    }
    setLoading(false);
  }

  async function verifyCode(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (!/^\d{6}$/.test(code)) {
      setError("El código debe tener 6 dígitos.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/autores/verificar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: inputEmail.trim().toLowerCase(), code }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "El código no es correcto o ya expiró.");
        setLoading(false);
        return;
      }
      setEmail(inputEmail.trim().toLowerCase());
      setInfo("");
      setDemoCode("");
      setStep("email");
      setCode("");
      setForm(emptyForm(inputEmail.trim().toLowerCase().split("@")[0]));
      setCoverFile(null);
      setCoverPreview("");
      setNotice("Sesión iniciada. Ya puedes publicar tus artículos.");
    } catch {
      setError("No hay conexión con el servidor. Intenta de nuevo.");
    }
    setLoading(false);
  }

  function useOtherEmail() {
    setStep("email");
    setCode("");
    setInfo("");
    setDemoCode("");
    setError("");
  }

  async function signOut() {
    await fetch("/api/autores/salir", { method: "POST" }).catch(() => null);
    setEmail("");
    setRole("");
    setArticles([]);
    setPending([]);
    setMediaItems([]);
    setAuthors([]);
    setNotice("");
    setFormError("");
    setStep("email");
    setInputEmail("");
    setDemoCode("");
    setInfo("");
    setCode("");
    resetForm("");
  }

  /* ---------------- Article form ---------------- */

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function resetForm(author?: string) {
    setForm(emptyForm(author ?? form.author));
    setCoverFile(null);
    setCoverPreview("");
    setFormError("");
    if (formRefCurrent.coverInput) formRefCurrent.coverInput.value = "";
  }

  function handleCover(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    if (coverPreview.startsWith("blob:")) URL.revokeObjectURL(coverPreview);
    setCoverFile(file);
    setCoverPreview(file ? URL.createObjectURL(file) : form.id ? coverPreview : "");
  }

  function startEdit(article: Article) {
    setNotice("");
    setFormError("");
    setForm({
      id: article.id,
      title: article.title,
      category: article.category,
      author: article.author,
      date: formatShortDate(article.published_date),
      video_url: article.video_url || "",
      summary: article.summary || "",
      content: article.content || "",
      gallery: (article.gallery || []).join("\n"),
      status: article.status || "",
    });
    setCoverFile(null);
    setCoverPreview(article.cover_url || "");
    if (formRefCurrent.coverInput) formRefCurrent.coverInput.value = "";
    formTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function saveArticle(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setNotice("");

    if (form.title.trim().length < 4) {
      setFormError("Escribe un título de al menos 4 caracteres.");
      return;
    }
    if (form.author.trim().length < 2) {
      setFormError("Escribe el nombre del autor.");
      return;
    }
    if (form.content.trim().length < 20) {
      setFormError("El contenido debe tener al menos 20 caracteres.");
      return;
    }

    const payload = new FormData();
    payload.append("title", form.title.trim());
    payload.append("category", form.category);
    payload.append("author", form.author.trim());
    payload.append("date", form.date.trim());
    payload.append("video_url", form.video_url.trim());
    payload.append("summary", form.summary.trim());
    payload.append("content", form.content.trim());
    payload.append("gallery", form.gallery);
    if (form.id) payload.append("id", form.id);
    if (form.status) payload.append("status", form.status);
    if (coverFile) payload.append("cover", coverFile);
    else payload.append("cover_url", coverPreview);

    setSaving(true);
    try {
      const response = await fetch("/api/autores/articulos", { method: "POST", body: payload });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 401) {
          setEmail("");
          return;
        }
        setFormError(data.error || "No se pudo guardar el artículo. Intenta de nuevo.");
        setSaving(false);
        return;
      }
      const wasEditing = Boolean(form.id);
      await loadArticles();
      await loadPendingArticles();
      resetForm();
      setNotice(wasEditing ? "Artículo actualizado correctamente." : "Artículo enviado para revisión. Aparecerá publicado cuando un revisor lo apruebe.");
    } catch {
      setFormError("No hay conexión con el servidor. Intenta de nuevo.");
    }
    setSaving(false);
  }

  async function handleDelete(article: Article) {
    if (!window.confirm(`¿Eliminar el artículo «${article.title}»? Esta acción no se puede deshacer.`)) return;
    setDeletingId(article.id);
    setFormError("");
    setNotice("");
    try {
      const response = await fetch(`/api/autores/articulos?id=${encodeURIComponent(article.id)}`, { method: "DELETE" });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setFormError(data.error || "No se pudo eliminar el artículo. Intenta de nuevo.");
      } else {
        if (form.id === article.id) resetForm();
        await loadArticles();
        await loadPendingArticles();
        setNotice("Artículo eliminado.");
      }
    } catch {
      setFormError("No hay conexión con el servidor. Intenta de nuevo.");
    }
    setDeletingId("");
  }

  async function handleReview(id: string, status: string) {
    setReviewBusy(id);
    try {
      const res = await fetch("/api/autores/aprobar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || "No se pudo actualizar el estado.");
      } else {
        setNotice(status === "published" ? "Artículo aprobado y publicado." : "Artículo marcado como pendiente.");
        await loadPendingArticles();
        await loadArticles();
      }
    } catch {
      setFormError("No hay conexión con el servidor.");
    }
    setReviewBusy("");
  }

  /* ---------------- Media ---------------- */

  async function saveMedia(event: React.FormEvent) {
    event.preventDefault();
    setMediaError("");
    if (mediaForm.title.trim().length < 3) {
      setMediaError("Escribe un título de al menos 3 caracteres.");
      return;
    }
    if (!/^https?:\/\//.test(mediaForm.url.trim())) {
      setMediaError("El enlace debe empezar con http:// o https://.");
      return;
    }
    setMediaSaving(true);
    try {
      const res = await fetch("/api/autores/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mediaForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMediaError(data.error || "No se pudo guardar el medio.");
      } else {
        setMediaForm({ type: "foto", title: "", description: "", date: todayShort(), url: "" });
        await loadMedia();
        setNotice("Medio agregado. Se muestra en la galería.");
      }
    } catch {
      setMediaError("No hay conexión con el servidor.");
    }
    setMediaSaving(false);
  }

  async function deleteMedia(id: string) {
    if (!window.confirm("¿Eliminar este medio?")) return;
    setMediaDeleting(id);
    try {
      const res = await fetch(`/api/autores/media?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      if (res.ok) {
        await loadMedia();
        setNotice("Medio eliminado.");
      }
    } catch {
      // ignore
    }
    setMediaDeleting("");
  }

  /* ---------------- Authors ---------------- */

  async function saveAuthor(event: React.FormEvent) {
    event.preventDefault();
    setAuthorError("");
    if (!authorForm.email.trim()) {
      setAuthorError("Escribe el correo del autor.");
      return;
    }
    setAuthorSaving(true);
    try {
      const res = await fetch("/api/autores/autores", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(authorForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthorError(data.error || "No se pudo agregar el autor.");
      } else {
        setAuthorForm({ email: "", name: "", role: "author" });
        await loadAuthors();
        setNotice("Autor agregado.");
      }
    } catch {
      setAuthorError("No hay conexión con el servidor.");
    }
    setAuthorSaving(false);
  }

  async function removeAuthor(emailToRemove: string) {
    if (!window.confirm(`¿Quitar al autor ${emailToRemove}?`)) return;
    try {
      const res = await fetch(`/api/autores/autores?email=${encodeURIComponent(emailToRemove)}`, { method: "DELETE" });
      if (res.ok) {
        await loadAuthors();
        setNotice("Autor eliminado.");
      }
    } catch {
      // ignore
    }
  }

  /* ---------------- Render: verification ---------------- */

  if (!email) {
    return (
      <section className="auth-wrap">
        <div className="auth-card">
          <span className="auth-icon" aria-hidden="true">
            <IconUser size={24} />
          </span>
          <span className="eyebrow" style={{ justifyContent: "center" }}>
            ÁREA DE AUTORES
          </span>

          {step === "email" ? (
            <>
              <h1>Ingresa para escribir y administrar tus artículos.</h1>
              {emailConfigured ? (
                <>
                  <p className="auth-sub">
                    Te enviaremos un código de 6 dígitos para verificar tu identidad. No necesitas contraseña.
                  </p>
                  <form className="auth-form" onSubmit={sendCode}>
                    <div className="field">
                      <label htmlFor="author-email">Correo electrónico</label>
                      <input
                        id="author-email"
                        type="email"
                        required
                        placeholder="nombre@correo.com"
                        autoComplete="email"
                        value={inputEmail}
                        onChange={(event) => setInputEmail(event.target.value)}
                      />
                    </div>
                    {error && <div className="form-error">{error}</div>}
                    <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
                      {loading ? "Enviando…" : "Enviar código de 6 dígitos"}
                    </button>
                  </form>
                  <div className="auth-divider">
                    <span>o</span>
                  </div>
                </>
              ) : (
                <p className="auth-sub">
                  Inicia sesión con tu cuenta de Google para verificar tu identidad. No necesitas contraseña.
                </p>
              )}
              {authError && <div className="form-error">{authError}</div>}
              <a href="/api/autores/google" className="btn btn-google btn-lg btn-block">
                <IconGoogle size={18} /> Iniciar sesión con Google
              </a>
              <p className="auth-foot">El acceso es solo para autores y colaboradores del distrito.</p>
            </>
          ) : (
            <>
              <h1>Revisa tu correo</h1>
              <p className="auth-sub">
                Ingresa el código de 6 dígitos que enviamos a <strong>{inputEmail}</strong>.
              </p>
              {info && (
                <div className="alert alert-success" role="status">
                  <IconCheck size={16} /> {info}
                </div>
              )}
              {demoCode && (
                <div className="demo-code">
                  <span>Modo demostración: no se envía un correo real. Usa este código:</span>
                  <strong>{demoCode}</strong>
                </div>
              )}
              <form className="auth-form" onSubmit={verifyCode}>
                <div className="field">
                  <label htmlFor="author-code">Código de 6 dígitos</label>
                  <input
                    id="author-code"
                    className="code-input"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    placeholder="••••••"
                    value={code}
                    onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
                    required
                  />
                </div>
                {error && <div className="form-error">{error}</div>}
                <button
                  type="submit"
                  className="btn btn-primary btn-lg btn-block"
                  disabled={loading || code.length !== 6}
                >
                  {loading ? "Verificando…" : "Verificar e ingresar"}
                </button>
              </form>
              <div className="auth-links">
                <button type="button" className="link-btn" onClick={() => void sendCode()} disabled={loading}>
                  Enviar un código nuevo
                </button>
                <button type="button" className="link-btn" onClick={useOtherEmail} disabled={loading}>
                  Usar otro correo
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    );
  }

  /* ---------------- Render: author panel ---------------- */

  const isReviewer = role === "reviewer" || role === "admin";
  const isAdmin = role === "admin";

  const statusBadge = (status: string) => {
    const s = status || "published";
    const label = s === "published" ? "Publicado" : s === "pending" ? "Pendiente" : s === "rejected" ? "Rechazado" : s;
    return <span className={`badge ${s === "published" ? "badge-soft" : "badge-solid"}`}>{label}</span>;
  };

  return (
    <section className="container author-section">
      <div className="author-header">
        <div>
          <span className="eyebrow">ÁREA DE AUTORES</span>
          <h1>Publica y administra tus artículos</h1>
          <p>
            Escribe, edita y comparte las historias y noticias del distrito. Lo que guardes se envía a revisión antes de
            publicarse.
          </p>
        </div>
        <div className="author-user">
          <span className="user-pill">
            <IconUser size={15} /> {email} ({role})
          </span>
          <button type="button" className="btn btn-outline btn-sm" onClick={() => void signOut()}>
            <IconLogOut size={15} /> Salir
          </button>
        </div>
      </div>

      <div className="tab-row" role="tablist">
        <button type="button" className={`tab${tab === "articulos" ? " active" : ""}`} onClick={() => setTab("articulos")}>
          Mis artículos
        </button>
        {isReviewer && (
          <button type="button" className={`tab${tab === "revision" ? " active" : ""}`} onClick={() => setTab("revision")}>
            Revisión {pending.length > 0 && <span className="count-pill">{pending.length}</span>}
          </button>
        )}
        <button type="button" className={`tab${tab === "media" ? " active" : ""}`} onClick={() => setTab("media")}>
          Multimedia
        </button>
        {isAdmin && (
          <button type="button" className={`tab${tab === "autores" ? " active" : ""}`} onClick={() => setTab("autores")}>
            Autores
          </button>
        )}
      </div>

      {notice && (
        <div className="alert alert-success" role="status">
          <IconCheck size={16} /> {notice}
        </div>
      )}

      {tab === "articulos" && (
        <>
          <div className="publish-layout">
            <form className="form-card" onSubmit={saveArticle} ref={formTop}>
              <div className="form-card-head">
                <h2>{form.id ? "Editar artículo" : "Nuevo artículo"}</h2>
                {form.id && (
                  <button type="button" className="link-btn" onClick={() => resetForm()}>
                    Cancelar edición
                  </button>
                )}
              </div>

              <div className="form-grid">
                <div className="field full">
                  <label htmlFor="a-title">Título</label>
                  <input
                    id="a-title"
                    type="text"
                    required
                    minLength={4}
                    maxLength={140}
                    placeholder="Ej. Testimonio: Dios me sostuvo en el hospital"
                    value={form.title}
                    onChange={(event) => update("title", event.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="a-category">Categoría</label>
                  <select
                    id="a-category"
                    value={form.category}
                    onChange={(event) => update("category", event.target.value)}
                  >
                    {ARTICLE_CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="a-author">Autor</label>
                  <input
                    id="a-author"
                    type="text"
                    required
                    maxLength={80}
                    placeholder="Nombre y apellido"
                    value={form.author}
                    onChange={(event) => update("author", event.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="a-date">Fecha (dd/mm/aaaa)</label>
                  <input
                    id="a-date"
                    type="text"
                    required
                    inputMode="numeric"
                    placeholder="dd/mm/aaaa"
                    pattern="\d{1,2}/\d{1,2}/\d{4}"
                    title="Usa el formato dd/mm/aaaa"
                    value={form.date}
                    onChange={(event) => update("date", event.target.value)}
                  />
                </div>

                <div className="field">
                  <label htmlFor="a-video">Video (opcional) (URL)</label>
                  <input
                    id="a-video"
                    type="url"
                    placeholder="https://www.youtube.com/watch?v=…"
                    value={form.video_url}
                    onChange={(event) => update("video_url", event.target.value)}
                  />
                </div>

                <div className="field full">
                  <label htmlFor="a-summary">Resumen (una o dos frases)</label>
                  <input
                    id="a-summary"
                    type="text"
                    maxLength={300}
                    placeholder="Una o dos frases que inviten a leer el artículo"
                    value={form.summary}
                    onChange={(event) => update("summary", event.target.value)}
                  />
                </div>

                <div className="field full">
                  <label htmlFor="a-content">Contenido</label>
                  <textarea
                    id="a-content"
                    rows={10}
                    required
                    minLength={20}
                    maxLength={12000}
                    placeholder="Escribe aquí tu artículo. Separa los párrafos con una línea en blanco."
                    value={form.content}
                    onChange={(event) => update("content", event.target.value)}
                  />
                </div>

                <div className="field full">
                  <label htmlFor="a-cover">Imagen de portada</label>
                  <div className="cover-picker">
                    <div className="cover-preview">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={coverPreview || "/fotos/esperanza.webp"} alt="Vista previa de la portada" />
                    </div>
                    <div className="cover-controls">
                      <label className="btn btn-outline btn-sm upload-btn">
                        Elegir imagen
                        <input
                          ref={(node) => {
                            formRefCurrent.coverInput = node;
                          }}
                          id="a-cover"
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                          onChange={handleCover}
                        />
                      </label>
                      <span className="hint">
                        JPG, PNG, WEBP, GIF o AVIF, hasta 8 MB. Si no eliges una imagen, se usa la portada por defecto.
                      </span>
                      {coverFile && <span className="hint cover-file-name">{coverFile.name}</span>}
                    </div>
                  </div>
                </div>

                <div className="field full">
                  <label htmlFor="a-gallery">Galería de fotos (un enlace por línea)</label>
                  <textarea
                    id="a-gallery"
                    rows={4}
                    placeholder={"/fotos/bautismo.avif\n/fotos/culto.avif"}
                    value={form.gallery}
                    onChange={(event) => update("gallery", event.target.value)}
                  />
                  <span className="hint">
                    Usa fotos del portal (por ejemplo /fotos/bautismo.avif) o enlaces a imágenes que empiecen con
                    https://.
                  </span>
                </div>

                {isAdmin && (
                  <div className="field">
                    <label htmlFor="a-status">Estado</label>
                    <select
                      id="a-status"
                      value={form.status || "pending"}
                      onChange={(event) => update("status", event.target.value)}
                    >
                      <option value="pending">Pendiente</option>
                      <option value="published">Publicado</option>
                      <option value="draft">Borrador</option>
                    </select>
                  </div>
                )}
              </div>

              {formError && <div className="form-error">{formError}</div>}

              <div className="form-actions">
                <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
                  {saving ? "Guardando…" : "Guardar artículo"}
                </button>
                <span className="hint">Publicas como {form.author || email}</span>
              </div>
            </form>

            <aside className="mis-articulos">
              <div className="mis-head">
                <h2>Mis artículos</h2>
                <span className="count-pill">{articles.length}</span>
              </div>

              {articles.length === 0 ? (
                <p className="mis-empty">Todavía no has publicado artículos. Crea el primero con el formulario.</p>
              ) : (
                <ul className="mis-list">
                  {articles.map((article) => (
                    <li key={article.id} className={form.id === article.id ? "active" : ""}>
                      <div className="mis-top">
                        <span className="badge badge-soft">{article.category}</span>
                        {statusBadge(article.status)}
                        <span className="mis-date">{formatShortDate(article.published_date)}</span>
                      </div>
                      <h3>{article.title}</h3>
                      <p className="mis-author">{article.author}</p>
                      <div className="mis-actions">
                        <button type="button" className="btn btn-outline btn-xs" onClick={() => startEdit(article)}>
                          <IconPencil size={14} /> Editar
                        </button>
                        <Link href={`/articulos/${article.id}`} className="btn btn-ghost btn-xs" target="_blank">
                          Ver
                        </Link>
                        <button
                          type="button"
                          className="btn btn-danger-ghost btn-xs"
                          onClick={() => void handleDelete(article)}
                          disabled={deletingId === article.id}
                        >
                          <IconTrash size={14} /> {deletingId === article.id ? "Eliminando…" : "Eliminar"}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </aside>
          </div>
        </>
      )}

      {tab === "revision" && isReviewer && (
        <div className="admin-card">
          <h2>Artículos pendientes de revisión</h2>
          {pending.length === 0 ? (
            <p className="mis-empty">No hay artículos pendientes de revisión.</p>
          ) : (
            <ul className="mis-list">
              {pending.map((article) => (
                <li key={article.id}>
                  <div className="mis-top">
                    <span className="badge badge-soft">{article.category}</span>
                    {statusBadge(article.status)}
                    <span className="mis-date">{formatShortDate(article.published_date)}</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p className="mis-author">{article.author} · {article.author_email}</p>
                  <p className="mis-excerpt">{article.summary}</p>
                  <div className="mis-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-xs"
                      disabled={reviewBusy === article.id}
                      onClick={() => void handleReview(article.id, "published")}
                    >
                      <IconCheck size={14} /> Aprobar
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline btn-xs"
                      disabled={reviewBusy === article.id}
                      onClick={() => void handleReview(article.id, "pending")}
                    >
                      Dejar pendiente
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-ghost btn-xs"
                      disabled={reviewBusy === article.id}
                      onClick={() => void handleReview(article.id, "rejected")}
                    >
                      Rechazar
                    </button>
                    <Link href={`/articulos/${article.id}`} className="btn btn-ghost btn-xs" target="_blank">
                      Ver
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {tab === "media" && (
        <div className="publish-layout">
          <form className="form-card" onSubmit={saveMedia}>
            <div className="form-card-head">
              <h2>Agregar enlace multimedia</h2>
            </div>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="m-type">Tipo</label>
                <select
                  id="m-type"
                  value={mediaForm.type}
                  onChange={(event) => setMediaForm({ ...mediaForm, type: event.target.value })}
                >
                  <option value="foto">Foto</option>
                  <option value="video">Video</option>
                  <option value="audio">Audio</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="m-date">Fecha (dd/mm/aaaa)</label>
                <input
                  id="m-date"
                  type="text"
                  value={mediaForm.date}
                  onChange={(event) => setMediaForm({ ...mediaForm, date: event.target.value })}
                />
              </div>
              <div className="field full">
                <label htmlFor="m-title">Título</label>
                <input
                  id="m-title"
                  type="text"
                  required
                  minLength={3}
                  value={mediaForm.title}
                  onChange={(event) => setMediaForm({ ...mediaForm, title: event.target.value })}
                />
              </div>
              <div className="field full">
                <label htmlFor="m-desc">Descripción</label>
                <input
                  id="m-desc"
                  type="text"
                  value={mediaForm.description}
                  onChange={(event) => setMediaForm({ ...mediaForm, description: event.target.value })}
                />
              </div>
              <div className="field full">
                <label htmlFor="m-url">Enlace (YouTube, imagen o audio)</label>
                <input
                  id="m-url"
                  type="url"
                  required
                  placeholder="https://…"
                  value={mediaForm.url}
                  onChange={(event) => setMediaForm({ ...mediaForm, url: event.target.value })}
                />
                <span className="hint">El sitio solo muestra una vista previa y abre el medio en su sitio original.</span>
              </div>
            </div>
            {mediaError && <div className="form-error">{mediaError}</div>}
            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-lg" disabled={mediaSaving}>
                {mediaSaving ? "Guardando…" : "Agregar medio"}
              </button>
            </div>
          </form>

          <aside className="mis-articulos">
            <div className="mis-head">
              <h2>Mis medios</h2>
              <span className="count-pill">{mediaItems.length}</span>
            </div>
            {mediaItems.length === 0 ? (
              <p className="mis-empty">No has agregado medios todavía.</p>
            ) : (
              <ul className="mis-list">
                {mediaItems.map((item) => (
                  <li key={item.id}>
                    <div className="mis-top">
                      <span className="badge badge-soft">{item.type.toUpperCase()}</span>
                      <span className="mis-date">{formatShortDate(item.date)}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="mis-author" style={{ wordBreak: "break-all" }}>{item.url}</p>
                    <div className="mis-actions">
                      <a href={item.url} target="_blank" rel="noreferrer" className="btn btn-ghost btn-xs">
                        Abrir
                      </a>
                      <button
                        type="button"
                        className="btn btn-danger-ghost btn-xs"
                        onClick={() => void deleteMedia(item.id)}
                        disabled={mediaDeleting === item.id}
                      >
                        <IconTrash size={14} /> {mediaDeleting === item.id ? "Eliminando…" : "Eliminar"}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      )}

      {tab === "autores" && isAdmin && (
        <div className="publish-layout">
          <form className="form-card" onSubmit={saveAuthor}>
            <div className="form-card-head">
              <h2>Agregar autor</h2>
            </div>
            <div className="form-grid">
              <div className="field full">
                <label htmlFor="au-email">Correo</label>
                <input
                  id="au-email"
                  type="email"
                  required
                  value={authorForm.email}
                  onChange={(event) => setAuthorForm({ ...authorForm, email: event.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="au-name">Nombre</label>
                <input
                  id="au-name"
                  type="text"
                  value={authorForm.name}
                  onChange={(event) => setAuthorForm({ ...authorForm, name: event.target.value })}
                />
              </div>
              <div className="field">
                <label htmlFor="au-role">Rol</label>
                <select
                  id="au-role"
                  value={authorForm.role}
                  onChange={(event) => setAuthorForm({ ...authorForm, role: event.target.value })}
                >
                  <option value="author">Autor</option>
                  <option value="reviewer">Revisor</option>
                  <option value="admin">Administrador</option>
                </select>
              </div>
            </div>
            {authorError && <div className="form-error">{authorError}</div>}
            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-lg" disabled={authorSaving}>
                {authorSaving ? "Guardando…" : "Agregar autor"}
              </button>
            </div>
          </form>

          <aside className="mis-articulos">
            <div className="mis-head">
              <h2>Autores registrados</h2>
              <span className="count-pill">{authors.length}</span>
            </div>
            {authors.length === 0 ? (
              <p className="mis-empty">No hay autores registrados.</p>
            ) : (
              <ul className="mis-list">
                {authors.map((a) => (
                  <li key={a.email}>
                    <div className="mis-top">
                      <span className="badge badge-soft">{a.role}</span>
                      <span className="mis-date">{formatShortDate(a.created_at.slice(0, 10))}</span>
                    </div>
                    <h3>{a.name}</h3>
                    <p className="mis-author">{a.email}</p>
                    <div className="mis-actions">
                      <button
                        type="button"
                        className="btn btn-danger-ghost btn-xs"
                        onClick={() => void removeAuthor(a.email)}
                      >
                        <IconTrash size={14} /> Quitar
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}
