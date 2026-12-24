import { currentAuthor } from "@/lib/auth";
import { getAuthor, isAdmin } from "@/lib/data";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };
export async function GET() {
  const email = await currentAuthor();
  if (!email) return Response.json({ email: "", role: "" }, { headers: noStore });
  const author = await getAuthor(email);
  const role = author?.role ?? ((await isAdmin(email)) ? "admin" : "author");
  return Response.json({ email, name: author?.name ?? email.split("@")[0], role }, { headers: noStore });
}
