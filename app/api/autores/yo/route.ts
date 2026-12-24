import { cookies } from "next/headers";
import { getAuthor, isAdmin, isReviewerOrAdmin } from "@/lib/data";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };

export async function GET() {
  const store = await cookies();
  const email = store.get("author_email")?.value?.trim().toLowerCase() ?? "";
  if (!email) return Response.json({ email: "", role: "" }, { headers: noStore });
  const author = await getAuthor(email);
  const role = author?.role ?? ((await isAdmin(email)) ? "admin" : "author");
  return Response.json({ email, name: author?.name ?? email.split("@")[0], role }, { headers: noStore });
}
