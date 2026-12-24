import { currentAuthor } from "@/lib/auth";
import { pageMetadata } from "@/lib/seo";
import { AuthorArea } from "./AuthorArea";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Área de autores",
  description: "Acceso privado para autores y revisores de la Convención Bautista Camagüey (CBCOr).",
  path: "/autores",
  noIndex: true,
});

export default async function AuthorPage() {
  const email = await currentAuthor();
  return (
    <main>
      <AuthorArea initialEmail={email} />
    </main>
  );
}
