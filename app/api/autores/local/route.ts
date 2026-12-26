import { forbiddenCrossOrigin, isSameOrigin, sessionConfigured, setSessionCookie } from "@/lib/auth";
import { getAuthorAuth } from "@/lib/data";
import { readJsonBody } from "@/lib/http";
import { isLocalAccountEmail, localAccountEmail, normalizeUsername } from "@/lib/local-admin";
import { hashPassword, verifyPassword } from "@/lib/passwords";
import { createAttemptLimiter } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };
const limiter = createAttemptLimiter({ maxFailures: 8, windowMs: 10 * 60 * 1000 });

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  return request.headers.get("cf-connecting-ip") || forwarded.split(",")[0].trim() || "local";
}

async function dummyHashForTiming(password: string): Promise<string> {
  return hashPassword(password);
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();

  if (!(await sessionConfigured())) {
    return Response.json(
      { error: "El servidor no tiene configurado SESSION_SECRET. Avisa al administrador." },
      { status: 503, headers: noStore },
    );
  }

  const key = clientKey(request);
  const retryAfter = limiter.retryAfterSeconds(key);
  if (retryAfter > 0) {
    return Response.json(
      { error: `Demasiados intentos. Espera ${retryAfter} segundos.` },
      { status: 429, headers: { ...noStore, "Retry-After": String(retryAfter) } },
    );
  }

  const body = await readJsonBody(request, 2_000);
  if (!body) return Response.json({ error: "Solicitud no válida." }, { status: 400, headers: noStore });

  const rawIdentifier = String(body.identifier ?? body.username ?? "").trim().toLowerCase();
  const given = String(body.password ?? "");
  if (!rawIdentifier || !given || given.length > 128) {
    return Response.json({ error: "Escribe tu usuario y tu contraseña." }, { status: 400, headers: noStore });
  }

  // Acepta "admim" o "admim@local.cbcor".
  const email = rawIdentifier.includes("@") ? rawIdentifier : localAccountEmail(normalizeUsername(rawIdentifier));
  const account = isLocalAccountEmail(email) ? await getAuthorAuth(email) : null;

  let valid = false;
  if (account?.password_hash) {
    valid = await verifyPassword(given, account.password_hash);
  } else {
    // Mismo trabajo para cuentas inexistentes: no revela qué usuarios existen.
    await dummyHashForTiming(given);
  }

  if (!account || !valid) {
    limiter.recordFailure(key);
    return Response.json({ error: "Usuario o contraseña incorrectos." }, { status: 401, headers: noStore });
  }
  limiter.clear(key);

  try {
    await setSessionCookie(account.email);
  } catch {
    return Response.json(
      { error: "El servidor no tiene configurado SESSION_SECRET. Avisa al administrador." },
      { status: 503, headers: noStore },
    );
  }

  return Response.json(
    { ok: true, email: account.email, name: account.name, role: account.role },
    { headers: noStore },
  );
}
