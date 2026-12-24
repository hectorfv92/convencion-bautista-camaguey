import Link from "next/link";
import { IconArrowRight, IconSearch } from "@/components/icons";
import { searchAll } from "@/lib/data";
import { formatShortDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Buscar",
  description: "Busca artículos, predicaciones, eventos y multimedia en el portal de la Convención Bautista Camagüey (CBCOr).",
  path: "/buscar",
  noIndex: true,
});

const SUGGESTIONS = ["misiones", "oración", "jóvenes", "esperanza", "testimonio"];

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const params = await searchParams;
  const query = (typeof params.q === "string" ? params.q : "").trim().slice(0, 80);
  const results = await searchAll(query);

  return (
    <main>
      <section className="page-head page-head-center search-head">
        <div className="container">
          <span className="eyebrow">BUSCADOR</span>
          <h1>¿Qué estás buscando?</h1>
          <form className="search-bar" action="/buscar" method="get" role="search">
            <label htmlFor="search-page-input" className="sr-only">
              Buscar en el sitio
            </label>
            <span className="search-icon" aria-hidden="true">
              <IconSearch size={20} />
            </span>
            <input
              id="search-page-input"
              name="q"
              type="search"
              defaultValue={query}
              placeholder="Busca artículos, predicaciones, eventos, fotos…"
              autoComplete="off"
            />
            <button type="submit" className="btn btn-primary">
              Buscar
            </button>
          </form>
          <p className="search-suggest">
            Prueba con:{" "}
            {SUGGESTIONS.map((word, index) => (
              <span key={word}>
                <Link href={`/buscar?q=${encodeURIComponent(word)}`}>{word}</Link>
                {index < SUGGESTIONS.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="container section-list">
        {!query ? (
          <div className="empty">
            <strong>Empieza tu búsqueda</strong>
            <p>Escribe una palabra en la barra de arriba o elige una de las sugerencias.</p>
          </div>
        ) : (
          <>
            <div className="results-head">
              <div>
                <span className="eyebrow">RESULTADOS</span>
                <h2>
                  {results.length} {results.length === 1 ? "resultado" : "resultados"} para «{query}»
                </h2>
              </div>
              <Link href="/articulos" className="text-link">
                Ver todos los artículos <IconArrowRight size={15} />
              </Link>
            </div>

            {results.length === 0 ? (
              <div className="empty">
                <strong>No encontramos resultados para «{query}»</strong>
                <p>
                  Prueba con otras palabras como <Link href="/buscar?q=misiones">misiones</Link>,{" "}
                  <Link href="/buscar?q=oraci%C3%B3n">oración</Link> o{" "}
                  <Link href="/buscar?q=esperanza">esperanza</Link>.
                </p>
              </div>
            ) : (
              <div className="result-list">
                {results.map((result) => (
                  <Link key={`${result.type}-${result.id}`} href={result.href} className="result-card">
                    <span className="badge badge-soft">{result.badge}</span>
                    <h3>{result.title}</h3>
                    <p>{result.excerpt}</p>
                    <div className="result-foot">
                      <span className="result-date">{formatShortDate(result.date)}</span>
                      <span className="text-link">
                        Abrir resultado <IconArrowRight size={15} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
