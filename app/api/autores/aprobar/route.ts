import { currentAuthor, forbiddenCrossOrigin, isSameOrigin } from "@/lib/auth";
import { getArticle, isReviewerOrAdmin, setArticleStatus } from "@/lib/data";
import { readJsonBody } from "@/lib/http";
import { notifyPublished } from "@/lib/notify";

const noStore = { "Cache-Control": "private, no-store" };

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión con tu correo." }, { status: 401, headers: noStore });

  if (!(await isReviewerOrAdmin(email))) {
    return Response.json({ error: "No tienes permiso para revisar artículos." }, { status: 403, headers: noStore });
  }

  const body = await readJsonBody(request, 4_000);
  if (!body) return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });

  const id = String(body.id ?? "").trim();
  const status = String(body.status ?? "").trim();
  if (!id || !/^[a-z0-9-]{4,120}$/.test(id)) return Response.json({ error: "Falta el artículo." }, { status: 400, headers: noStore });
  if (!["published", "pending", "rejected", "draft"].includes(status)) {
    return Response.json({ error: "Estado no válido." }, { status: 400, headers: noStore });
  }

  const before = await getArticle(id);
  const ok = await setArticleStatus(id, status);
  if (!ok) return Response.json({ error: "No se encontró el artículo." }, { status: 404, headers: noStore });

  // Notify only when the article becomes published (not on every save).
  const previous = (before?.status || "").trim().toLowerCase();
  if (status === "published" && previous !== "published") {
    const article = await getArticle(id);
    if (article) await notifyPublished(article);
  }
  return Response.json({ ok: true }, { headers: noStore });
}
