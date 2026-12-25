import { currentAuthor, forbiddenCrossOrigin, isSameOrigin } from "@/lib/auth";
import { addAuthor, getAuthor, getAuthorAuth, isAdmin, listAuthors, removeAuthor, setAuthorPassword } from "@/lib/data";
import { isValidEmail, normalizeEmail, readJsonBody } from "@/lib/http";
import {
  LOCAL_ADMIN_EMAIL,
  isLocalAccountEmail,
  isValidUsername,
  localAccountEmail,
  normalizeUsername,
} from "@/lib/local-admin";
import { hashPassword, passwordPolicyError } from "@/lib/passwords";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };
const ROLES = ["author", "reviewer", "admin"];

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

  const name = String(body.name ?? "").trim().slice(0, 80);
  const role = String(body.role ?? "author").trim();
  if (!ROLES.includes(role)) {
    return Response.json({ error: "Rol no válido." }, { status: 400, headers: noStore });
  }

  // Local account: username + password, no Google and no mailbox.
  const rawUsername = body.username;
  if (rawUsername !== undefined && String(rawUsername).trim() !== "") {
    const username = normalizeUsername(rawUsername);
    const password = String(body.password ?? "");
    if (!isValidUsername(username)) {
      return Response.json(
        {
          error:
            "Usuario no válido. Usa de 3 a 32 letras minúsculas, números, punto, guion o guion bajo. No uses admin, root, system, cbcor ni local.",
        },
        { status: 400, headers: noStore },
      );
    }
    const targetEmail = localAccountEmail(username);
    if (await getAuthorAuth(targetEmail)) {
      return Response.json({ error: "Ese usuario ya existe." }, { status: 409, headers: noStore });
    }
    const policyError = passwordPolicyError(password, username);
    if (policyError) {
      return Response.json({ error: policyError }, { status: 400, headers: noStore });
    }
    const author = await addAuthor(targetEmail, name || username, role);
    const stored = await setAuthorPassword(targetEmail, await hashPassword(password));
    if (!stored) {
      try {
        await removeAuthor(targetEmail);
      } catch {
        // Best-effort cleanup.
      }
      return Response.json({ error: "No se pudo guardar la contraseña." }, { status: 500, headers: noStore });
    }
    return Response.json({ author }, { status: 201, headers: noStore });
  }

  // Email account: signs in with Google or with a code sent by email.
  const targetEmail = normalizeEmail(body.email);
  if (isLocalAccountEmail(targetEmail)) {
    return Response.json({ error: "Para crear una cuenta sin Google usa el formulario de usuario y contraseña." }, { status: 400, headers: noStore });
  }
  if (!isValidEmail(targetEmail)) {
    return Response.json({ error: "Correo inválido." }, { status: 400, headers: noStore });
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
  if (target === LOCAL_ADMIN_EMAIL) {
    return Response.json({ error: "La cuenta de administrador local admim no se puede quitar." }, { status: 400, headers: noStore });
  }
  const existing = await getAuthor(target);
  if (!existing) return Response.json({ error: "No se encontró ese autor." }, { status: 404, headers: noStore });
  if (existing.role === "admin") {
    const authors = await listAuthors();
    const admins = authors.filter((a) => a.role === "admin");
    if (admins.length <= 1) {
      return Response.json({ error: "Debe quedar al menos un administrador." }, { status: 400, headers: noStore });
    }
  }
  const ok = await removeAuthor(target);
  if (!ok) return Response.json({ error: "No se encontró ese autor." }, { status: 404, headers: noStore });
  return Response.json({ ok: true }, { headers: noStore });
}
