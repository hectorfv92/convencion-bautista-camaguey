import { cookies } from "next/headers";
import { isAdmin, isReviewerOrAdmin, setArticleStatus } from "@/lib/data";

export async function POST(request: Request) {
  const store = await cookies();
  const email = store.get("author_email")?.value?.trim().toLowerCase() ?? "";
  if (!email) return Response.json({ error: "Inicia sesión con tu correo." }, { status: 401 });

  if (!(await isReviewerOrAdmin(email))) {
    return Response.json({ error: "No tienes permiso para revisar artículos." }, { status: 403 });
  }

  let body: { id?: unknown; status?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Solicitud no válida." }, { status: 400 });
  }

  const id = String(body.id ?? "").trim();
  const status = String(body.status ?? "").trim();
  if (!id) return Response.json({ error: "Falta el artículo." }, { status: 400 });
  if (!["published", "pending", "rejected", "draft"].includes(status)) {
    return Response.json({ error: "Estado no válido." }, { status: 400 });
  }

  const ok = await setArticleStatus(id, status);
  if (!ok) return Response.json({ error: "No se encontró el artículo." }, { status: 404 });
  return Response.json({ ok: true }, { headers: { "Cache-Control": "private, no-store" } });
}