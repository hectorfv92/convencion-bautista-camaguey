import { currentAuthor } from "@/lib/auth";
import { isReviewerOrAdmin, listPendingArticles } from "@/lib/data";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };
export async function GET() {
  const email = await currentAuthor();
  if (!email) return Response.json({ error: "Inicia sesión." }, { status: 401, headers: noStore });
  if (!(await isReviewerOrAdmin(email))) return Response.json({ error: "Sin permiso." }, { status: 403, headers: noStore });
  const articles = await listPendingArticles();
  return Response.json({ articles }, { headers: noStore });
}
