import { forbiddenCrossOrigin, isSameOrigin } from "@/lib/auth";
import { isAllowedAuthor, issueAccessCode } from "@/lib/guard";
import { sendAuthorCode } from "@/lib/email";
import { EMAIL_PATTERN, normalizeEmail, readJsonBody } from "@/lib/http";
import { isLocalAccountEmail } from "@/lib/local-admin";

const noStore = { "Cache-Control": "private, no-store" };

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();
  const body = await readJsonBody(request, 4_000);
  if (!body) return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });

  const email = normalizeEmail(body.email);
  if (!EMAIL_PATTERN.test(email)) {
    return Response.json({ error: "Escribe un correo electrónico válido." }, { status: 400, headers: noStore });
  }
  if (isLocalAccountEmail(email)) {
    return Response.json(
      { error: "Esta cuenta no usa código por correo. Entra con usuario y contraseña." },
      { status: 403, headers: noStore },
    );
  }

  const allowed = await isAllowedAuthor(email);
  if (!allowed) {
    return Response.json(
      { error: "Este correo no está registrado como autor. Pide al administrador que te agregue." },
      { status: 403, headers: noStore },
    );
  }

  const random = crypto.getRandomValues(new Uint32Array(1))[0];
  const code = String(100000 + (random % 900000));
  const saved = await issueAccessCode(email, code);
  if (!saved.ok) {
    return Response.json(
      { error: `Espera ${saved.retryAfter} segundos antes de pedir otro código.` },
      { status: 429, headers: { ...noStore, "Retry-After": String(saved.retryAfter) } },
    );
  }

  const sent = await sendAuthorCode(email, code);
  if (!sent) {
    return Response.json(
      { error: "No se pudo enviar el correo de verificación. Intenta más tarde o avisa al administrador." },
      { status: 503, headers: noStore },
    );
  }

  return Response.json({ ok: true }, { headers: noStore });
}
