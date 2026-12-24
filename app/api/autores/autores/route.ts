import { currentAuthor, forbiddenCrossOrigin, isSameOrigin } from "@/lib/auth";
import { addAuthor, isAdmin, listAuthors, removeAuthor } from "@/lib/data";
import { EMAIL_PATTERN, normalizeEmail, readJsonBody } from "@/lib/http";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };

export async function GET() {
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  if (!(await isAdmin(email))) return Response.json({ error: "Sin permiso." }, { status: 403, headers: noStore });
  const authors = await listAuthors();
  return Response.json({ authors }, { headers: noStore });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  if (!(await isAdmin(email))) return Response.json({ error: "Sin permiso." }, { status: 403, headers: noStore });

  const body = await readJsonBody(request, 4_000);
  if (!body) return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });

  const targetEmail = normalizeEmail(body.email);
  const name = String(body.name ?? "").trim().slice(0, 80);
  const role = String(body.role ?? "author").trim();
  if (!EMAIL_PATTERN.test(targetEmail)) {
    return Response.json({ error: "Correo inválido." }, { status: 400, headers: noStore });
  }
  if (!["author", "reviewer", "admin"].includes(role)) {
    return Response.json({ error: "Rol no válido." }, { status: 400, headers: noStore });
  }

  const author = await addAuthor(targetEmail, name || targetEmail.split("@")[0], role);
  return Response.json({ author }, { status: 201, headers: noStore });
}

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  if (!(await isAdmin(email))) return Response.json({ error: "Sin permiso." }, { status: 403, headers: noStore });

  const target = normalizeEmail(new URL(request.url).searchParams.get("email") ?? "");
  if (!target) return Response.json({ error: "Falta el autor." }, { status: 400, headers: noStore });
  if (target === email) {
    return Response.json({ error: "No puedes quitarte a ti mismo como autor." }, { status: 400, headers: noStore });
  }
  const ok = await removeAuthor(target);
  if (!ok) return Response.json({ error: "No se encontró ese autor." }, { status: 404, headers: noStore });
  return Response.json({ ok: true }, { headers: noStore });
}
