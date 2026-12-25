import { currentAuthor, forbiddenCrossOrigin, isSameOrigin } from "@/lib/auth";
import { getAuthorAuth, setAuthorPassword } from "@/lib/data";
import { readJsonBody } from "@/lib/http";
import { isLocalAccountEmail } from "@/lib/local-admin";
import { hashPassword, passwordPolicyError, verifyPassword } from "@/lib/passwords";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };

const WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILURES = 8;
const failures = new Map<string, { count: number; resetAt: number }>();

/** Lets a signed-in local account change its own password. */
export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  if (!isLocalAccountEmail(email)) {
    return Response.json(
      { error: "Tu cuenta no usa contraseña. Entra con Google o con un código por correo." },
      { status: 400, headers: noStore },
    );
  }

  const now = Date.now();
  const record = failures.get(email);
  if (record && record.resetAt > now && record.count >= MAX_FAILURES) {
    const retryAfter = Math.ceil((record.resetAt - now) / 1000);
    return Response.json(
      { error: `Demasiados intentos. Espera ${retryAfter} segundos.` },
      { status: 429, headers: { ...noStore, "Retry-After": String(retryAfter) } },
    );
  }

  const body = await readJsonBody(request, 4_000);
  if (!body) return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });

  const currentPassword = String(body.currentPassword ?? "");
  const newPassword = String(body.newPassword ?? "");
  const account = await getAuthorAuth(email);
  if (!account?.password_hash) {
    return Response.json({ error: "Esta cuenta no tiene contraseña local." }, { status: 400, headers: noStore });
  }

  const currentOk = await verifyPassword(currentPassword, account.password_hash);
  if (!currentOk) {
    const current = record && record.resetAt > now ? record : { count: 0, resetAt: now + WINDOW_MS };
    current.count += 1;
    failures.set(email, current);
    return Response.json({ error: "La contraseña actual no es correcta." }, { status: 401, headers: noStore });
  }
  failures.delete(email);

  const username = email.split("@")[0];
  const policyError = passwordPolicyError(newPassword, username);
  if (policyError) return Response.json({ error: policyError }, { status: 400, headers: noStore });
  if (newPassword === currentPassword) {
    return Response.json({ error: "La contraseña nueva debe ser diferente a la actual." }, { status: 400, headers: noStore });
  }

  const saved = await setAuthorPassword(email, await hashPassword(newPassword));
  if (!saved) return Response.json({ error: "No se pudo guardar la contraseña." }, { status: 500, headers: noStore });
  return Response.json({ ok: true }, { headers: noStore });
}
