import { forbiddenCrossOrigin, isSameOrigin, sessionConfigured, setSessionCookie } from "@/lib/auth";
import { getAuthorAuth } from "@/lib/data";
import { readJsonBody } from "@/lib/http";
import { isLocalAccountEmail, localAccountEmail, normalizeUsername } from "@/lib/local-admin";
import { hashPassword, verifyPassword } from "@/lib/passwords";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };

// Simple per-worker limit against password guessing.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILURES = 8;
const failures = new Map<string, { count: number; resetAt: number }>();

// Hash used only to keep a similar response time when the account does not exist.
const DUMMY_HASH = "pbkdf2_sha256$100000$h7DVYmN87VfX1o8Ry3AyYQ==$yEMNWxQo9+QKnmksCs3DpaT8sFFfyU1b1BDoEVccd9M=";
let dummyPromise: Promise<string> | null = null;
async function dummyHash(): Promise<string> {
  if (!dummyPromise) dummyPromise = hashPassword("dummy-password-123");
  return dummyPromise;
}

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  return (
    request.headers.get("cf-connecting-ip") ||
    forwarded.split(",")[0].trim() ||
    "local"
  );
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
  const now = Date.now();
  const record = failures.get(key);
  if (record && record.resetAt > now && record.count >= MAX_FAILURES) {
    const retryAfter = Math.ceil((record.resetAt - now) / 1000);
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

  // Accept "admim" or the internal address "admim@local.cbcor". Only local
  // accounts can enter here; other emails must use Google or an email code.
  const email = rawIdentifier.includes("@") ? rawIdentifier : localAccountEmail(normalizeUsername(rawIdentifier));
  const account = isLocalAccountEmail(email) ? await getAuthorAuth(email) : null;

  let valid = false;
  if (account?.password_hash) {
    valid = await verifyPassword(given, account.password_hash);
  } else {
    // Same work for unknown accounts to avoid revealing which users exist.
    await verifyPassword(given, (await dummyHash()) || DUMMY_HASH);
  }

  if (!account || !valid) {
    const current = record && record.resetAt > now ? record : { count: 0, resetAt: now + WINDOW_MS };
    current.count += 1;
    failures.set(key, current);
    return Response.json({ error: "Usuario o contraseña incorrectos." }, { status: 401, headers: noStore });
  }
  failures.delete(key);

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
