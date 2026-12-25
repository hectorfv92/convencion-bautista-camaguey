import { forbiddenCrossOrigin, isSameOrigin, sessionConfigured, setSessionCookie } from "@/lib/auth";
import { addAuthor, adminEmails, getAuthor, listAuthors } from "@/lib/data";
import { checkAccessCode, isAllowedAuthor } from "@/lib/guard";
import { EMAIL_PATTERN, normalizeEmail, readJsonBody } from "@/lib/http";
import { isLocalAccountEmail } from "@/lib/local-admin";

const noStore = { "Cache-Control": "private, no-store" };

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();
  const body = await readJsonBody(request, 4_000);
  if (!body) return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });

  const email = normalizeEmail(body.email);
  const code = String(body.code ?? "").trim();

  if (!EMAIL_PATTERN.test(email) || !/^\d{6}$/.test(code)) {
    return Response.json({ error: "Escribe el código de 6 dígitos." }, { status: 400, headers: noStore });
  }
  if (isLocalAccountEmail(email)) {
    return Response.json(
      { error: "Esta cuenta no usa código por correo. Entra con usuario y contraseña." },
      { status: 403, headers: noStore },
    );
  }

  // Fail closed before checking the code, so a missing secret does not consume it.
  if (!(await sessionConfigured())) {
    return Response.json(
      { error: "El servidor no tiene configurado SESSION_SECRET. Avisa al administrador." },
      { status: 503, headers: noStore },
    );
  }

  if (!(await isAllowedAuthor(email))) {
    return Response.json({ error: "Este correo no está registrado como autor." }, { status: 403, headers: noStore });
  }

  const valid = await checkAccessCode(email, code);
  if (!valid) {
    return Response.json(
      { error: "El código no es correcto o ya expiró. Pide uno nuevo." },
      { status: 401, headers: noStore },
    );
  }

  // Ensure an author row exists for this user.
  const existing = await getAuthor(email);
  if (!existing) {
    const admins = await adminEmails();
    const authors = await listAuthors();
    const role = admins.includes(email) || (authors.length === 0 && admins.length === 0) ? "admin" : "author";
    const name = email.split("@")[0].replace(/[._-]+/g, " ");
    await addAuthor(email, name, role);
  }

  try {
    await setSessionCookie(email);
  } catch {
    return Response.json(
      { error: "El servidor no tiene configurado SESSION_SECRET. Avisa al administrador." },
      { status: 503, headers: noStore },
    );
  }
  return Response.json({ ok: true, email }, { headers: noStore });
}
