import { currentAuthor } from "@/lib/auth";
import { addAuthor, adminEmails, getAuthor, isAdmin, listAuthors } from "@/lib/data";
import { isAllowedAuthor } from "@/lib/guard";

export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "private, no-store" };
export async function GET() {
  const email = await currentAuthor();
  if (!email) return Response.json({ email: "", role: "" }, { headers: noStore });
  let author = await getAuthor(email);
  if (!author && (await isAllowedAuthor(email))) {
    const admins = await adminEmails();
    const authors = await listAuthors();
    const role = admins.includes(email) || (authors.length === 0 && admins.length === 0) ? "admin" : "author";
    const name = email.split("@")[0].replace(/[._-]+/g, " ");
    await addAuthor(email, name, role);
    author = await getAuthor(email);
  }
  const role = author?.role ?? ((await isAdmin(email)) ? "admin" : "author");
  return Response.json({ email, name: author?.name ?? email.split("@")[0], role }, { headers: noStore });
}
