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

const AUTH_ERRORS: Record<string, string> = {
  google_no_config:
    "El inicio de sesión con Google no está configurado en el sitio. Avisa al administrador (faltan GOOGLE_CLIENT_ID y GOOGLE_CLIENT_SECRET).",
  google_not_allowed: "Este correo no está registrado como autor. Pide al administrador que te agregue.",
  google_cancelled: "Cancelaste el inicio de sesión con Google.",
  google_error: "No se pudo iniciar sesión con Google. Intenta de nuevo.",
  session: "El servidor no tiene configurado SESSION_SECRET. Avisa al administrador.",
};

export default async function AuthorPage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string | string[] }>;
}) {
  const [email, provider] = await Promise.all([currentAuthor(), activeEmailProvider()]);
  const params = searchParams ? await searchParams : undefined;
  const errorKey = Array.isArray(params?.error) ? params?.error[0] : params?.error;
  const authError = errorKey ? AUTH_ERRORS[errorKey] || AUTH_ERRORS.google_error : "";
  return (
    <main>
      <AuthorArea
        initialEmail={email}
        emailConfigured={Boolean(provider)}
        localLoginEnabled
        authError={email ? "" : authError}
      />
    </main>
  );
}
