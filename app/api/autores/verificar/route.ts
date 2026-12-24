import { cookies } from "next/headers";
import {
  addAuthor,
  adminEmails,
  getAuthor,
  isAuthorOrAdmin,
  listAuthors,
  verifyAuthorCode,
} from "@/lib/data";

export async function POST(request: Request) {
  let body: { email?: unknown; code?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Solicitud no válida." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const code = String(body.code ?? "").trim();

  if (!email || !/^\d{6}$/.test(code)) {
    return Response.json({ error: "Escribe el código de 6 dígitos." }, { status: 400 });
  }

  if (!(await isAuthorOrAdmin(email))) {
    return Response.json({ error: "Este correo no está registrado como autor." }, { status: 403 });
  }

  const valid = await verifyAuthorCode(email, code);
  if (!valid) {
    return Response.json({ error: "El código no es correcto o ya expiró. Pide uno nuevo." }, { status: 401 });
  }

  // Ensure an author row exists for this user.
  const existing = await getAuthor(email);
  if (!existing) {
    const admins = await adminEmails();
    const authors = await listAuthors();
    const role = admins.includes(email) || authors.length === 0 ? "admin" : "author";
    const name = email.split("@")[0].replace(/[._-]+/g, " ");
    await addAuthor(email, name, role);
  }

  const store = await cookies();
  store.set("author_email", email, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    secure: process.env.NODE_ENV === "production",
  });

  return Response.json({ ok: true, email }, { headers: { "Cache-Control": "private, no-store" } });
}