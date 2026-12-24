import { clearSessionCookie, forbiddenCrossOrigin, isSameOrigin } from "@/lib/auth";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return forbiddenCrossOrigin();
  await clearSessionCookie();
  return Response.json({ ok: true }, { headers: { "Cache-Control": "private, no-store" } });
}
