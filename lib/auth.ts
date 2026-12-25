import { cookies } from "next/headers";
import { envValue } from "@/lib/env";
import { freebuff } from "@/lib/freebuff";

export const SESSION_COOKIE = "author_session";
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(value: string): Uint8Array | null {
  try {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (value.length % 4)) % 4);
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) out[i] = binary.charCodeAt(i);
    return out;
  } catch {
    return null;
  }
}

/** True when SESSION_SECRET is configured. The app fails closed when it is missing. */
export async function sessionConfigured(): Promise<boolean> {
  return Boolean((await envValue("SESSION_SECRET")).trim());
}

async function signingKey(): Promise<CryptoKey> {
  const secret = (await envValue("SESSION_SECRET")).trim();
  if (!secret) throw new Error("SESSION_SECRET no está configurado.");
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
    "verify",
  ]);
}

export async function signSession(email: string): Promise<string> {
  const normalized = email.trim().toLowerCase();
  const payload = JSON.stringify({ e: normalized, x: Date.now() + SESSION_TTL_MS });
  const body = toBase64Url(encoder.encode(payload));
  const key = await signingKey();
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(body));
  return `${body}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifySession(token: string | undefined | null): Promise<string> {
  if (!token) return "";
  const [body, sig] = token.split(".");
  if (!body || !sig) return "";
  const sigBytes = fromBase64Url(sig);
  if (!sigBytes) return "";
  try {
    const key = await signingKey();
    const valid = await crypto.subtle.verify("HMAC", key, sigBytes as unknown as BufferSource, encoder.encode(body));
    if (!valid) return "";
  } catch {
    return "";
  }
  const payloadBytes = fromBase64Url(body);
  if (!payloadBytes) return "";
  try {
    const payload = JSON.parse(new TextDecoder().decode(payloadBytes)) as { e?: unknown; x?: unknown };
    if (typeof payload.e !== "string" || typeof payload.x !== "number") return "";
    if (payload.x < Date.now()) return "";
    return payload.e.trim().toLowerCase();
  } catch {
    return "";
  }
}

/** Email of the signed-in author, or "" when there is no valid session. */
export async function currentAuthor(): Promise<string> {
  const store = await cookies();
  const sessionEmail = await verifySession(store.get(SESSION_COOKIE)?.value);
  if (sessionEmail) return sessionEmail;
  // Fallback to Sign in with Freebuff (no email provider required).
  try {
    const user = await freebuff.getUser();
    const email = (user?.email || "").trim().toLowerCase();
    if (email) return email;
  } catch {
    // Freebuff not configured or no session; ignore.
  }
  return "";
}

export async function setSessionCookie(email: string): Promise<void> {
  const store = await cookies();
  const token = await signSession(email);
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
    secure: process.env.NODE_ENV === "production",
  });
  // Remove the old, unsigned cookie from previous versions.
  store.set("author_email", "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    secure: process.env.NODE_ENV === "production",
  });
  store.set("author_email", "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
}

/** Basic CSRF protection: reject state-changing requests sent from another origin. */
export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const targetHost = (
      request.headers.get("x-forwarded-host") ||
      request.headers.get("host") ||
      new URL(request.url).host
    )
      .split(",")[0]
      .trim()
      .toLowerCase();
    return originHost === targetHost;
  } catch {
    return false;
  }
}

export function forbiddenCrossOrigin(): Response {
  return Response.json(
    { error: "Origen no permitido." },
    { status: 403, headers: { "Cache-Control": "private, no-store" } },
  );
}
