import { currentAuthor } from "@/lib/auth";
import { getAuthor, getAuthorAuth, isAdmin } from "@/lib/data";
import { localUsernameFromEmail } from "@/lib/local-admin";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };

export async function GET() {
  const email = await currentAuthor();
  if (!email) return Response.json({ email: "", role: "", hasPassword: false, local: true }, { headers: noStore });
  const author = await getAuthor(email);
  const role = author?.role ?? ((await isAdmin(email)) ? "admin" : "author");
  const auth = await getAuthorAuth(email);
  const name = author?.name || localUsernameFromEmail(email) || email.split("@")[0];
  return Response.json(
    {
      email,
      name,
      role,
      local: true,
      hasPassword: Boolean(auth?.password_hash),
    },
    { headers: noStore },
  );
}
