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

const AUTH_ERRORS: Record<string, string> = {
  session: "El servidor no tiene configurado SESSION_SECRET. Avisa al administrador.",
};

export default async function AuthorPage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string | string[] }>;
}) {
  const email = await currentAuthor();
  const params = searchParams ? await searchParams : undefined;
  const errorKey = Array.isArray(params?.error) ? params?.error[0] : params?.error;
  const authError = errorKey ? AUTH_ERRORS[errorKey] || "" : "";
  return (
    <main>
      <AuthorArea initialEmail={email} authError={email ? "" : authError} />
    </main>
  );
}
