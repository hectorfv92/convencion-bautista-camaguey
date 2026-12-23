import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { freebuff } from "@/lib/freebuff";
import { SignInWithFreebuff, SignOutButton } from "@freebuff/auth/react";

export const metadata: Metadata = {
  title: "Tengo Fotos · Actividades de las iglesias bautistas",
  description:
    "Noticias y galería de fotos de las actividades de nuestras iglesias bautistas: cultos, bautismos, jóvenes, música y servicio a la comunidad.",
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await freebuff.getUser();
  const label = user?.name ?? user?.email ?? "Miembro";

  return (
    <html lang="es">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand" aria-label="Tengo Fotos, inicio">
              <span className="brand-mark">TF</span>
              <span className="brand-name">Tengo Fotos</span>
            </Link>
            <nav className="nav" aria-label="Navegación principal">
              <Link href="/">Inicio</Link>
              <Link href="/galeria">Galería</Link>
              <Link href="/publicar">Publicar</Link>
            </nav>
            <div className="header-user">
              {user ? (
                <>
                  <span className="user-chip">
                    <span className="avatar">{label.slice(0, 1).toUpperCase()}</span>
                    <span className="user-name">{label}</span>
                  </span>
                  <SignOutButton className="link-btn" returnTo="/">
                    Salir
                  </SignOutButton>
                </>
              ) : (
                <SignInWithFreebuff returnTo="/publicar" className="btn btn-small btn-ghost">
                  Entrar
                </SignInWithFreebuff>
              )}
            </div>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="container footer-inner">
            <span>© 2026 Tengo Fotos · Actividades de las iglesias bautistas</span>
            <div className="footer-links">
              <Link href="/">Inicio</Link>
              <Link href="/galeria">Galería</Link>
              <Link href="/publicar">Publicar</Link>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
