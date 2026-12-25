import { NextResponse } from "next/server";
import {
  GOOGLE_AUTH_URL,
  GOOGLE_STATE_COOKIE,
  googleConfig,
  googleRedirectUri,
  randomState,
  requestOrigin,
} from "@/lib/google";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const origin = requestOrigin(request);
  const config = await googleConfig();
  if (!config) {
    return NextResponse.redirect(`${origin}/autores?error=google_no_config`, 302);
  }

  const state = randomState();
  const url = new URL(GOOGLE_AUTH_URL);
  url.searchParams.set("client_id", config.clientId);
  url.searchParams.set("redirect_uri", googleRedirectUri(request));
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "openid email profile");
  url.searchParams.set("state", state);
  url.searchParams.set("prompt", "select_account");

  const response = NextResponse.redirect(url.toString(), 302);
  response.cookies.set(GOOGLE_STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: "lax",
    path: "/api/autores/google",
    maxAge: 600,
    secure: process.env.NODE_ENV === "production",
  });
  return response;
}
