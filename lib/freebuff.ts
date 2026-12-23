import { createFreebuffNext } from "@freebuff/auth/next";

const origin = process.env.APP_ORIGIN || "http://localhost:8787";

// FREEBUFF_CLIENT_ID and APP_ORIGIN are public configuration, not secrets.
// The fallbacks only exist so `next build` does not fail without runtime env.
export const freebuff = createFreebuffNext({
  clientId: process.env.FREEBUFF_CLIENT_ID || "build-placeholder",
  issuer: process.env.FREEBUFF_ISSUER || "https://freebuff.com/oidc",
  baseUrl: origin,
  allowInsecureLocalhost: origin.startsWith("http://localhost"),
});
