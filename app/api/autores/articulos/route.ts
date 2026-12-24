import { currentAuthor, forbiddenCrossOrigin, isSameOrigin } from "@/lib/auth";
import {
  ARTICLE_CATEGORIES,
  createArticle,
  deleteArticle,
  getArticle,
  getEnv,
  isReviewerOrAdmin,
  listArticlesByAuthor,
  updateArticle,
} from "@/lib/data";
import { isSafeUrl, toIsoDate } from "@/lib/format";
import { notifyPublished } from "@/lib/notify";

const MAX_COVER_BYTES = 8 * 1024 * 1024;
const COVER_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
  ["image/avif", "avif"],
]);
const VALID_STATUSES = ["published", "pending", "rejected", "draft"];

function clean(value: FormDataEntryValue | null, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

const noStore = { "Cache-Control": "private, no-store" };

export async function GET() {
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión con tu correo." }, { status: 401, headers: noStore });
  const articles = await listArticlesByAuthor(email);
  return Response.json({ articles }, { headers: noStore });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión con tu correo." }, { status: 401, headers: noStore });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return Response.json({ error: "No se pudo leer el formulario." }, { status: 400, headers: noStore });
  }

  const id = clean(form.get("id"), 120);
  const title = clean(form.get("title"), 140);
  const category = clean(form.get("category"), 40);
  const author = clean(form.get("author"), 80);
  const dateInput = clean(form.get("date"), 10);
  const videoUrl = clean(form.get("video_url"), 400);
  const summary = clean(form.get("summary"), 300);
  const content = clean(form.get("content"), 12000);
  const galleryText = clean(form.get("gallery"), 4000);
  const coverUrlInput = clean(form.get("cover_url"), 400);
  const statusInput = clean(form.get("status"), 20);

  if (id && !/^[a-z0-9-]{4,120}$/.test(id)) {
    return Response.json({ error: "Artículo no válido." }, { status: 400, headers: noStore });
  }
  if (title.length < 4) return Response.json({ error: "Escribe un título de al menos 4 caracteres." }, { status: 400, headers: noStore });
  if (!ARTICLE_CATEGORIES.includes(category as (typeof ARTICLE_CATEGORIES)[number])) {
    return Response.json({ error: "Elige una categoría válida." }, { status: 400, headers: noStore });
  }
  if (author.length < 2) return Response.json({ error: "Escribe el nombre del autor." }, { status: 400, headers: noStore });

  const publishedDate = toIsoDate(dateInput);
  if (!publishedDate) {
    return Response.json({ error: "Escribe una fecha válida con el formato dd/mm/aaaa." }, { status: 400, headers: noStore });
  }
  if (content.length < 20) {
    return Response.json({ error: "El contenido debe tener al menos 20 caracteres." }, { status: 400, headers: noStore });
  }
  if (videoUrl && (!isSafeUrl(videoUrl) || videoUrl.startsWith("/"))) {
    return Response.json({ error: "El video debe ser un enlace que empiece con http:// o https://." }, { status: 400, headers: noStore });
  }

  // Only reviewers and admins can set the publication status.
  const canReview = await isReviewerOrAdmin(email);
  let status: string | undefined;
  if (canReview && statusInput) {
    if (!VALID_STATUSES.includes(statusInput)) {
      return Response.json({ error: "Estado no válido." }, { status: 400, headers: noStore });
    }
    status = statusInput;
  } else if (canReview && !statusInput) {
    status = undefined;
  } else {
    // Authors always submit for review; existing status stays as it is on edit.
    status = id ? undefined : "pending";
  }

  const galleryLines = galleryText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (galleryLines.length > 24) {
    return Response.json({ error: "La galería admite hasta 24 fotos." }, { status: 400, headers: noStore });
  }
  for (const line of galleryLines) {
    if (!isSafeUrl(line)) {
      return Response.json(
        { error: "Cada enlace de la galería debe empezar con / o con http(s)://. Corrige la línea: " + line.slice(0, 60) },
        { status: 400, headers: noStore },
      );
    }
  }

  let coverUrl = isSafeUrl(coverUrlInput) ? coverUrlInput : "";
  const coverFile = form.get("cover");
  if (coverFile && typeof coverFile !== "string" && coverFile.size > 0) {
    if (!COVER_TYPES.has(coverFile.type)) {
      return Response.json({ error: "La portada debe ser una imagen JPG, PNG, WEBP, GIF o AVIF." }, { status: 400, headers: noStore });
    }
    if (coverFile.size > MAX_COVER_BYTES) {
      return Response.json({ error: "La portada debe pesar menos de 8 MB." }, { status: 400, headers: noStore });
    }
    try {
      const env = await getEnv();
      if (!env.FILES) {
        return Response.json(
          { error: "La subida de portada no está disponible en este servidor. Usa un enlace de imagen en el campo de portada." },
          { status: 400, headers: noStore },
        );
      }
      const key = `cover-${crypto.randomUUID()}.${COVER_TYPES.get(coverFile.type) ?? "jpg"}`;
      await env.FILES.put(key, await coverFile.arrayBuffer(), { httpMetadata: { contentType: coverFile.type } });
      coverUrl = `/api/photos/${key}`;
    } catch {
      return Response.json({ error: "No se pudo guardar la imagen de portada." }, { status: 500, headers: noStore });
    }
  }
  if (!coverUrl) coverUrl = "/fotos/esperanza.webp";

  try {
    if (id) {
      const previous = await getArticle(id);
      const updated = await updateArticle({
        id,
        title,
        category,
        author,
        published_date: publishedDate,
        video_url: videoUrl,
        summary,
        content,
        cover_url: coverUrl,
        gallery: galleryLines,
        author_email: email,
        status,
      });
      if (!updated) {
        return Response.json({ error: "No encontramos ese artículo entre los tuyos." }, { status: 404, headers: noStore });
      }
      const before = (previous?.status || "").trim().toLowerCase();
      if (status === "published" && before !== "published") {
        const saved = await getArticle(id);
        if (saved) await notifyPublished(saved);
      }
      return Response.json({ ok: true, id }, { headers: noStore });
    }

    const newId = await createArticle({
      title,
      category,
      author,
      published_date: publishedDate,
      video_url: videoUrl,
      summary,
      content,
      cover_url: coverUrl,
      gallery: galleryLines,
      author_email: email,
      status,
    });
    if (status === "published") {
      const created = await getArticle(newId);
      if (created) await notifyPublished(created);
    }
    return Response.json({ ok: true, id: newId }, { status: 201, headers: noStore });
  } catch {
    return Response.json({ error: "No se pudo guardar el artículo. Intenta de nuevo." }, { status: 500, headers: noStore });
  }
}

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión con tu correo." }, { status: 401, headers: noStore });

  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!id) return Response.json({ error: "Falta el artículo." }, { status: 400, headers: noStore });

  const deleted = await deleteArticle(id, email);
  if (!deleted) {
    return Response.json({ error: "No encontramos ese artículo entre los tuyos." }, { status: 404, headers: noStore });
  }
  return Response.json({ ok: true }, { headers: noStore });
}
