import { envValue } from "@/lib/env";

export const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
export const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
export const GOOGLE_STATE_COOKIE = "google_oauth_state";

export type GoogleConfig = { clientId: string; clientSecret: string };

/** Google OAuth credentials, or null when they are not configured. */
export async function googleConfig(): Promise<GoogleConfig | null> {
  const clientId = (await envValue("GOOGLE_CLIENT_ID")).trim();
  const clientSecret = (await envValue("GOOGLE_CLIENT_SECRET")).trim();
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret };
}

/** Public origin of the current request, also behind a proxy. */
export function requestOrigin(request: Request): string {
  const url = new URL(request.url);
  const forwardedProto = (request.headers.get("x-forwarded-proto") || "").split(",")[0].trim();
  const forwardedHost = (request.headers.get("x-forwarded-host") || "").split(",")[0].trim();
  const proto = forwardedProto || url.protocol.replace(":", "");
  const host = forwardedHost || request.headers.get("host") || url.host;
  return `${proto}://${host}`;
}

export function googleRedirectUri(request: Request): string {
  return `${requestOrigin(request)}/api/autores/google/callback`;
}

export function randomState(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function decodeBase64Url(value: string): string | null {
  try {
    const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - (value.length % 4)) % 4);
    return atob(padded);
  } catch {
    return null;
  }
}

type GoogleClaims = { email?: unknown; name?: unknown; email_verified?: unknown; aud?: unknown; iss?: unknown; exp?: unknown };

/**
 * Exchanges the authorization code for tokens and returns the verified Google
 * account email. Returns null when Google rejects the code or the token claims
 * are not valid for this client.
 */
export async function exchangeGoogleCode(
  request: Request,
  config: GoogleConfig,
  code: string,
): Promise<{ email: string; name: string } | null> {
  try {
    const response = await fetch(GOOGLE_TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: config.clientId,
        client_secret: config.clientSecret,
        redirect_uri: googleRedirectUri(request),
        grant_type: "authorization_code",
      }),
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { id_token?: unknown };
    if (typeof data.id_token !== "string") return null;
    const payloadPart = data.id_token.split(".")[1];
    if (!payloadPart) return null;
    const json = decodeBase64Url(payloadPart);
    if (!json) return null;
    const claims = JSON.parse(json) as GoogleClaims;

    const issuer = typeof claims.iss === "string" ? claims.iss : "";
    if (issuer !== "accounts.google.com" && issuer !== "https://accounts.google.com") return null;
    const audience = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!audience.includes(config.clientId)) return null;
    if (typeof claims.exp !== "number" || claims.exp * 1000 < Date.now()) return null;
    if (claims.email_verified !== true && claims.email_verified !== "true") return null;
    if (typeof claims.email !== "string" || !claims.email.trim()) return null;

    const email = claims.email.trim().toLowerCase();
    const name = typeof claims.name === "string" ? claims.name.trim() : "";
    return { email, name };
  } catch {
    return null;
  }
}
