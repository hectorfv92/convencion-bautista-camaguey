import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { sessionConfigured, setSessionCookie } from "@/lib/auth";
import { addAuthor, adminEmails, getAuthor, listAuthors } from "@/lib/data";
import { GOOGLE_STATE_COOKIE, exchangeGoogleCode, googleConfig, requestOrigin } from "@/lib/google";
import { isAllowedAuthor } from "@/lib/guard";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const origin = requestOrigin(request);
  const finish = (error?: string) => {
    const target = error ? `${origin}/autores?error=${error}` : `${origin}/autores`;
    const response = NextResponse.redirect(target, 302);
    response.cookies.set(GOOGLE_STATE_COOKIE, "", {
      httpOnly: true,
      sameSite: "lax",
      path: "/api/autores/google",
      maxAge: 0,
      secure: process.env.NODE_ENV === "production",
    });
    return response;
  };

  const url = new URL(request.url);
  const code = url.searchParams.get("code") || "";
  const state = url.searchParams.get("state") || "";

  if (url.searchParams.get("error")) return finish("google_cancelled");
  if (!code || !state) return finish("google_error");

  const store = await cookies();
  const savedState = store.get(GOOGLE_STATE_COOKIE)?.value || "";
  if (!savedState || savedState !== state) return finish("google_error");

  const config = await googleConfig();
  if (!config) return finish("google_no_config");
  if (!(await sessionConfigured())) return finish("session");

  const account = await exchangeGoogleCode(request, config, code);
  if (!account) return finish("google_error");

  const email = account.email;
  if (!(await isAllowedAuthor(email))) return finish("google_not_allowed");

  // Ensure an author row exists for this user.
  const existing = await getAuthor(email);
  if (!existing) {
    const admins = await adminEmails();
    const authors = await listAuthors();
    const role = admins.includes(email) || (authors.length === 0 && admins.length === 0) ? "admin" : "author";
    const name = account.name || email.split("@")[0].replace(/[._-]+/g, " ");
    await addAuthor(email, name, role);
  }

  try {
    await setSessionCookie(email);
  } catch {
    return finish("session");
  }
  return finish();
}
