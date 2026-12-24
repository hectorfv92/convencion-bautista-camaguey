import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Distrito Bautista Camagüey | CBCor",
    template: "%s | Distrito Bautista Camagüey",
  },
  description:
    "Un distrito de iglesias bautistas comprometidas con la predicación del evangelio, la formación de discípulos y el servicio a la ciudad de Camagüey.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <SiteHeader />
        <div id="contenido">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
