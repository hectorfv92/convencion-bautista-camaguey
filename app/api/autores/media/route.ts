import { cookies } from "next/headers";
import { createMedia, deleteMedia, listMediaByAuthor } from "@/lib/data";
import { isSafeUrl, toIsoDate } from "@/lib/format";

export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "private, no-store" };

async function currentAuthor(): Promise<string> {
  const store = await cookies();
  return store.get("author_email")?.value?.trim().toLowerCase() ?? "";
}

export async function GET() {
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión con tu correo." }, { status: 401, headers: noStore });
  const items = await listMediaByAuthor(email);
  return Response.json({ items }, { headers: noStore });
}

export async function POST(request: Request) {
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión con tu correo." }, { status: 401, headers: noStore });

  let body: any;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });
  }

  const type = String(body.type ?? "").trim();
  const title = String(body.title ?? "").trim().slice(0, 140);
  const description = String(body.description ?? "").trim().slice(0, 400);
  const url = String(body.url ?? "").trim().slice(0, 500);
  const dateInput = String(body.date ?? "").trim();

  if (!["foto", "video", "audio"].includes(type)) {
    return Response.json({ error: "Elige un tipo de medio válido." }, { status: 400, headers: noStore });
  }
  if (title.length < 3) return Response.json({ error: "Escribe un título de al menos 3 caracteres." }, { status: 400, headers: noStore });
  if (!url || !isSafeUrl(url)) {
    return Response.json({ error: "El enlace debe empezar con http:// o https://." }, { status: 400, headers: noStore });
  }
  const date = toIsoDate(dateInput) || new Date().toISOString().slice(0, 10);
  const id = await createMedia({ type: type as any, title, description, date, url, author_email: email });
  return Response.json({ ok: true, id }, { status: 201, headers: noStore });
}

export async function DELETE(request: Request) {
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión con tu correo." }, { status: 401, headers: noStore });
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!id) return Response.json({ error: "Falta el medio." }, { status: 400, headers: noStore });
  const ok = await deleteMedia(id, email);
  if (!ok) return Response.json({ error: "No se encontró ese medio entre los tuyos." }, { status: 404, headers: noStore });
  return Response.json({ ok: true }, { headers: noStore });
}
