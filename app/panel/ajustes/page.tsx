import Link from "next/link";
import { currentAuthor } from "@/lib/auth";
import { isAdmin } from "@/lib/data";
import { activeEmailProvider } from "@/lib/email";
import { getSiteSettings } from "@/lib/settings";
import { pageMetadata } from "@/lib/seo";
import { SiteSettingsForm } from "@/components/SiteSettingsForm";
import { ContentEditor } from "@/components/ContentEditor";

export const dynamic = "force-dynamic";
export const metadata = pageMetadata({
  title: "Ajustes del sitio",
  description: "Edita los datos de contacto y el contenido de ejemplo.",
  path: "/panel/ajustes",
  noIndex: true,
});

export default async function SettingsPage() {
  const email = await currentAuthor();
  const admin = email ? await isAdmin(email) : false;

  if (!admin) {
    return (
      <main>
        <section className="container section-list">
          <div className="empty">
            <strong>{email ? "Solo para administradores" : "Inicia sesión como administrador"}</strong>
            <p>
              {email
                ? "Tu cuenta no tiene permiso para cambiar los ajustes del sitio."
                : "Entra en el área de autores con tu correo de administrador y vuelve a esta página."}
            </p>
            <Link href="/autores" className="btn btn-primary">
              Ir al área de autores
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const [settings, emailProvider] = await Promise.all([getSiteSettings(), activeEmailProvider()]);

  return (
    <main>
      <section className="container section-list">
        <div className="admin-head">
          <div>
            <span className="eyebrow">PANEL DE CONTENIDO</span>
            <h1>Ajustes del sitio</h1>
            <p>Cambia los datos de contacto y el contenido de ejemplo. Se actualiza en todas las páginas.</p>
          </div>
          <div className="panel-actions">
            <Link href="/panel" className="btn btn-outline btn-sm">
              Volver al panel
            </Link>
            <Link href="/" className="btn btn-outline btn-sm" target="_blank">
              Ver el sitio
            </Link>
          </div>
        </div>

        <div className="admin-settings">
          <SiteSettingsForm initialSettings={settings} emailProvider={emailProvider} adminEmail={email || ""} />
          <ContentEditor kind="eventos" />
          <ContentEditor kind="predicaciones" />
        </div>
      </section>
    </main>
  );
}
