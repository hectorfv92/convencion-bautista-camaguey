import { currentAuthor } from "@/lib/auth";
import { activeEmailProvider } from "@/lib/email";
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
  const provider = await activeEmailProvider();
  return (
    <main>
      <AuthorArea initialEmail={email} emailConfigured={Boolean(provider)} />
    </main>
  );
}
