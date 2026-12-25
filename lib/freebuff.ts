import { createFreebuffNext } from "@freebuff/auth/next";

// FREEBUFF_CLIENT_ID, FREEBUFF_ISSUER and APP_ORIGIN are public configuration
// injected by Freebuff Sites when auth is enabled. They are not secrets.
function buildInstance() {
  const clientId = (process.env.FREEBUFF_CLIENT_ID ?? "").trim();
  const baseUrl = (process.env.APP_ORIGIN ?? "").trim();
  if (!clientId || !baseUrl) return null;
  try {
    return createFreebuffNext({
      clientId,
      baseUrl,
      issuer: (process.env.FREEBUFF_ISSUER ?? "").trim() || undefined,
    });
  } catch {
    return null;
  }
}

const instance = buildInstance();

const stubHandlers = {
  GET: () => new Response("Sign in with Freebuff is not configured.", { status: 503 }),
  POST: () => new Response("Sign in with Freebuff is not configured.", { status: 503 }),
};

export const freebuff: any = instance ?? {
  getUser: async () => null,
  proxy: () => null,
  handlers: stubHandlers,
};
