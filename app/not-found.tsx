import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container not-found">
      <span className="eyebrow" style={{ justifyContent: "center" }}>
        ERROR 404
      </span>
      <h1>No encontramos esta página</h1>
      <p>La página que buscas no existe o fue movida. Vuelve al inicio para seguir explorando.</p>
      <Link href="/" className="btn btn-primary">
        Ir al inicio
      </Link>
    </main>
  );
}
