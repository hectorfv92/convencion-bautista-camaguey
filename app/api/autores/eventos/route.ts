import { currentAuthor, forbiddenCrossOrigin, isSameOrigin } from "@/lib/auth";
import { getEnv, isAdmin, listEvents } from "@/lib/data";
import { slugify, toIsoDate } from "@/lib/format";
import { readJsonBody } from "@/lib/http";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };

async function requireAdmin(request?: Request): Promise<Response | null> {
  if (request && !isSameOrigin(request)) return forbiddenCrossOrigin();
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  if (!(await isAdmin(email))) return Response.json({ error: "Sin permiso." }, { status: 403, headers: noStore });
  return null;
}

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  return Response.json({ items: await listEvents() }, { headers: noStore });
}

export async function POST(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const body = await readJsonBody(request, 8_000);
  if (!body) return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });

  const id = String(body.id ?? "").trim();
  const title = String(body.title ?? "").trim().slice(0, 140);
  const description = String(body.description ?? "").trim().slice(0, 600);
  const location = String(body.location ?? "").trim().slice(0, 120);
  const time = String(body.time ?? "").trim().slice(0, 40);
  const date = toIsoDate(String(body.date ?? "").trim());

  if (id && !/^[a-z0-9-]{4,120}$/.test(id)) {
    return Response.json({ error: "Evento no válido." }, { status: 400, headers: noStore });
  }
  if (title.length < 3) return Response.json({ error: "Escribe un título de al menos 3 caracteres." }, { status: 400, headers: noStore });
  if (!date) return Response.json({ error: "Escribe una fecha válida con el formato dd/mm/aaaa." }, { status: 400, headers: noStore });

  try {
    const db = (await getEnv()).DB;
    if (id) {
      const result = await db
        .prepare(`UPDATE events SET title = ?, description = ?, location = ?, date = ?, time = ? WHERE id = ?`)
        .bind(title, description, location, date, time, id)
        .run();
      if (Number(result?.meta?.changes ?? 0) === 0) {
        const exists = await db.prepare(`SELECT id FROM events WHERE id = ?`).bind(id).first();
        if (!exists) return Response.json({ error: "No se encontró el evento." }, { status: 404, headers: noStore });
      }
      return Response.json({ ok: true, id }, { headers: noStore });
    }
    const newId = `${slugify(title).slice(0, 50) || "evento"}-${crypto.randomUUID().slice(0, 6)}`;
    await db
      .prepare(`INSERT INTO events (id, title, description, location, date, time) VALUES (?, ?, ?, ?, ?, ?)`)
      .bind(newId, title, description, location, date, time)
      .run();
    return Response.json({ ok: true, id: newId }, { status: 201, headers: noStore });
  } catch {
    return Response.json({ error: "No se pudo guardar el evento." }, { status: 500, headers: noStore });
  }
}

export async function DELETE(request: Request) {
  const denied = await requireAdmin(request);
  if (denied) return denied;
  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!id) return Response.json({ error: "Falta el evento." }, { status: 400, headers: noStore });
  try {
    const db = (await getEnv()).DB;
    const result = await db.prepare(`DELETE FROM events WHERE id = ?`).bind(id).run();
    if (Number(result?.meta?.changes ?? 0) === 0) {
      return Response.json({ error: "No se encontró el evento." }, { status: 404, headers: noStore });
    }
    return Response.json({ ok: true }, { headers: noStore });
  } catch {
    return Response.json({ error: "No se pudo eliminar el evento." }, { status: 500, headers: noStore });
  }
}
