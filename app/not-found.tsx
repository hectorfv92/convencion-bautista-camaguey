import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container" style={{ padding: "110px 24px", textAlign: "center" }}>
      <span className="eyebrow" style={{ justifyContent: "center" }}>
        Error 404
      </span>
      <h1 style={{ fontSize: "clamp(2.4rem, 5vw, 4rem)", marginTop: 16 }}>No encontramos esta página</h1>
      <p style={{ color: "var(--muted)", margin: "18px auto 30px", maxWidth: "46ch" }}>
        La actividad que buscas no existe o fue movida. Vuelve al inicio para seguir explorando.
      </p>
      <Link href="/" className="btn btn-primary">
        Ir al inicio
      </Link>
    </main>
  );
}
