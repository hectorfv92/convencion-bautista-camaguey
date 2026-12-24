import { ArticleCard } from "@/components/ArticleCard";
import { listArticles } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Artículos",
  description:
    "Testimonios, devocionales, misiones y noticias de las iglesias bautistas de Camagüey, Cuba. Artículos de la Convención Bautista Camagüey (CBCOr).",
  path: "/articulos",
});

export default async function ArticlesPage() {
  const articles = await listArticles();

  return (
    <main>
      <section className="page-head page-head-center">
        <div className="container">
          <span className="eyebrow">ARTÍCULOS</span>
          <h1>Historias, noticias y devocionales</h1>
          <p>
            Testimonios, reflexiones y novedades de las iglesias que forman parte de la Convención Bautista Camagüey.
          </p>
        </div>
      </section>

      <section className="container section-list">
        {articles.length === 0 ? (
          <div className="empty">
            <strong>Todavía no hay artículos publicados</strong>
            <p>Los artículos del área de autores aparecerán aquí.</p>
          </div>
        ) : (
          <div className="cards-3">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
