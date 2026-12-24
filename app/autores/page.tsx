import { cookies } from "next/headers";
import { AuthorArea } from "./AuthorArea";

export const dynamic = "force-dynamic";
export const metadata = { title: "Área de autores" };

export default async function AuthorPage() {
  const store = await cookies();
  const email = store.get("author_email")?.value ?? "";
  return (
    <main>
      <AuthorArea initialEmail={email} />
    </main>
  );
}
