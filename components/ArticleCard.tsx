import Link from "next/link";
import type { Article } from "@/lib/data";
import { formatShortDate } from "@/lib/format";
import { IconArrowRight } from "./icons";

export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  const href = `/articulos/${article.id}`;
  return (
    <article className={`article-card${featured ? " article-card-featured" : ""}`}>
      <Link href={href} className="article-card-media" tabIndex={-1} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={article.cover_url || "/fotos/esperanza.webp"} alt="" loading="lazy" />
        <span className="badge badge-soft article-badge">{article.category}</span>
      </Link>
      <div className="article-card-body">
        <div className="article-card-meta">
          <span>{article.author}</span>
          <span className="meta-dot" />
          <span>{formatShortDate(article.published_date)}</span>
        </div>
        <h3>
          <Link href={href}>{article.title}</Link>
        </h3>
        <p>{article.summary}</p>
        <Link href={href} className="text-link">
          Leer artículo <IconArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
