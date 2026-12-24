import { cookies } from "next/headers";

export async function POST() {
  const store = await cookies();
  store.set("author_email", "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    secure: process.env.NODE_ENV === "production",
  });
  return Response.json({ ok: true }, { headers: { "Cache-Control": "private, no-store" } });
}
