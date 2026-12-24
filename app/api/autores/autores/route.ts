import { cookies } from "next/headers";
import { addAuthor, isAdmin, listAuthors, removeAuthor } from "@/lib/data";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };

async function currentAuthor(): Promise<string> {
  const store = await cookies();
  return store.get("author_email")?.value?.trim().toLowerCase() ?? "";
}

export async function GET() {
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  if (!(await isAdmin(email))) return Response.json({ error: "Sin permiso." }, { status: 403, headers: noStore });
  const authors = await listAuthors();
  return Response.json({ authors }, { headers: noStore });
}

export async function POST(request: Request) {
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  if (!(await isAdmin(email))) return Response.json({ error: "Sin permiso." }, { status: 403, headers: noStore });

  let body: any;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });
  }

  const targetEmail = String(body.email ?? "").trim().toLowerCase();
  const name = String(body.name ?? "").trim().slice(0, 80);
  const role = String(body.role ?? "author").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(targetEmail)) {
    return Response.json({ error: "Correo inválido." }, { status: 400, headers: noStore });
  }
  if (!["author", "reviewer", "admin"].includes(role)) {
    return Response.json({ error: "Rol no válido." }, { status: 400, headers: noStore });
  }

  const author = await addAuthor(targetEmail, name || targetEmail.split("@")[0], role);
  return Response.json({ author }, { status: 201, headers: noStore });
}

export async function DELETE(request: Request) {
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  if (!(await isAdmin(email))) return Response.json({ error: "Sin permiso." }, { status: 403, headers: noStore });

  const target = new URL(request.url).searchParams.get("email") ?? "";
  if (!target) return Response.json({ error: "Falta el autor." }, { status: 400, headers: noStore });
  const ok = await removeAuthor(target.trim().toLowerCase());
  if (!ok) return Response.json({ error: "No se encontró ese autor." }, { status: 404, headers: noStore });
  return Response.json({ ok: true }, { headers: noStore });
}
