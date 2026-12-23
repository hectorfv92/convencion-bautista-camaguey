import { isSameOriginRequest } from "@freebuff/auth";
import { freebuff } from "@/lib/freebuff";
import { CATEGORIES, getEnv } from "@/lib/data";

const MAX_PHOTOS = 12;
const MAX_BYTES = 12 * 1024 * 1024;
const ALLOWED = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
  ["image/avif", "avif"],
]);

function clean(value: FormDataEntryValue | null, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const origin = process.env.APP_ORIGIN || "";
  if (!origin || !isSameOriginRequest(request, origin)) {
    return Response.json({ error: "Origen no permitido" }, { status: 403 });
  }

  const user = await freebuff.getUser();
  if (!user) {
    return Response.json({ error: "Inicia sesión para publicar" }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "No se pudo leer el formulario" }, { status: 400 });
  }

  const title = clean(form.get("title"), 140);
  const church = clean(form.get("church"), 120);
  const category = clean(form.get("category"), 40);
  const eventDate = clean(form.get("event_date"), 10);
  const summary = clean(form.get("summary"), 400);
  const body = clean(form.get("body"), 6000);

  if (title.length < 4) return Response.json({ error: "Escribe un título de al menos 4 caracteres." }, { status: 400 });
  if (church.length < 2) return Response.json({ error: "Escribe el nombre de la iglesia." }, { status: 400 });
  if (!CATEGORIES.includes(category as (typeof CATEGORIES)[number])) {
    return Response.json({ error: "Elige una categoría válida." }, { status: 400 });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
    return Response.json({ error: "Elige una fecha válida." }, { status: 400 });
  }

  const files = form.getAll("photos").filter((f): f is File => typeof f !== "string" && f.size > 0);
  if (files.length === 0) return Response.json({ error: "Agrega al menos una foto." }, { status: 400 });
  if (files.length > MAX_PHOTOS) {
    return Response.json({ error: `Puedes subir hasta ${MAX_PHOTOS} fotos por actividad.` }, { status: 400 });
  }
  for (const file of files) {
    if (!ALLOWED.has(file.type)) {
      return Response.json({ error: "Solo se permiten fotos JPG, PNG, WEBP, GIF o AVIF." }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return Response.json({ error: "Cada foto debe pesar menos de 12 MB." }, { status: 400 });
    }
  }

  const env = await getEnv();
  const id = crypto.randomUUID();
  const uploaded: { id: string; url: string }[] = [];

  try {
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const ext = ALLOWED.get(file.type) ?? "jpg";
      const key = `${crypto.randomUUID()}.${ext}`;
      const bytes = await file.arrayBuffer();
      await env.FILES.put(key, bytes, { httpMetadata: { contentType: file.type } });
      uploaded.push({ id: key, url: `/api/photos/${key}` });
    }

    const now = new Date().toISOString();
    const authorName = user.name ?? user.email ?? "Miembro";
    const statements = [
      env.DB.prepare(
        `INSERT INTO activities (id, title, church, category, event_date, summary, body, cover_url, author_name, author_sub, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      ).bind(id, title, church, category, eventDate, summary, body, uploaded[0].url, authorName, user.sub, now),
      ...uploaded.map((p, i) =>
        env.DB.prepare(`INSERT INTO photos (id, activity_id, url, caption, sort) VALUES (?, ?, ?, ?, ?)`).bind(
          p.id,
          id,
          p.url,
          "",
          i + 1,
        ),
      ),
    ];
    await env.DB.batch(statements);
  } catch {
    for (const p of uploaded) {
      try {
        await env.FILES.delete(p.id);
      } catch {}
    }
    return Response.json({ error: "No se pudo guardar la actividad. Intenta de nuevo." }, { status: 500 });
  }

  return Response.json({ id }, { status: 201, headers: { "Cache-Control": "private, no-store" } });
}
