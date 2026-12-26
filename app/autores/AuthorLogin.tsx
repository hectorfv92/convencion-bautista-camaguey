"use client";

import { useState } from "react";

export type SignedInAuthor = { email?: string; name?: string; role?: string };

/** Formulario de acceso local: usuario y contraseña. */
export function AuthorLogin({
  authError = "",
  onSignedIn,
}: {
  authError?: string;
  onSignedIn: (author: SignedInAuthor) => void;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signIn(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/autores/local", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: username.trim(), password }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "No se pudo iniciar sesión.");
        setLoading(false);
        return;
      }
      setUsername("");
      setPassword("");
      onSignedIn(data);
    } catch {
      setError("No hay conexión con el servidor. Intenta de nuevo.");
    }
    setLoading(false);
  }

  return (
    <section className="auth-wrap">
      <div className="auth-shell">
        <aside className="auth-brand">
          <span className="eyebrow eyebrow-light">Área de autores</span>
          <blockquote>
            «La cosecha es abundante, pero los trabajadores son pocos.»
            <cite>Lucas 10:2</cite>
          </blockquote>
          <p>Convención Bautista de Camagüey · CBCOr</p>
        </aside>
        <div className="auth-panel">
          <span className="eyebrow">Acceso privado</span>
          <h1>Ingresa para escribir y administrar tus artículos.</h1>
          {authError && <div className="form-error" role="alert">{authError}</div>}
          <p className="auth-sub">Entra con tu usuario y contraseña.</p>
          <form className="auth-form" onSubmit={signIn}>
            <div className="field">
              <label htmlFor="local-user">Usuario</label>
              <input
                id="local-user"
                type="text"
                required
                autoComplete="username"
                placeholder="admim"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="local-password">Contraseña</label>
              <input
                id="local-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            {error && <div className="form-error" role="alert">{error}</div>}
            <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
              {loading ? "Entrando…" : "Entrar con usuario y contraseña"}
            </button>
          </form>
          <p className="auth-foot">El acceso es solo para autores y colaboradores del distrito.</p>
        </div>
      </div>
    </section>
  );
}
