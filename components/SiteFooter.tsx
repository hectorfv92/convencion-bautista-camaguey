import Link from "next/link";
import { telHref, type SiteSettings } from "@/lib/settings";
import { Logo } from "./Logo";
import { IconFacebook, IconInstagram, IconMail, IconPhone, IconYoutube } from "./icons";

const EXPLORE = [
  { href: "/articulos", label: "Artículos" },
  { href: "/predicaciones", label: "Predicaciones" },
  { href: "/eventos", label: "Eventos" },
  { href: "/galeria", label: "Galería" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/#contacto", label: "Contacto" },
];

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const socials = [
    { href: settings.facebookUrl, label: "Facebook", Icon: IconFacebook },
    { href: settings.youtubeUrl, label: "YouTube", Icon: IconYoutube },
    { href: settings.instagramUrl, label: "Instagram", Icon: IconInstagram },
  ].filter((item) => item.href.trim());

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo light />
            <p>{settings.footerText}</p>
            {socials.length > 0 && (
              <div className="footer-social" aria-label="Redes sociales">
                {socials.map(({ href, label, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="footer-col">
            <h3 className="footer-title">EXPLORA</h3>
            <ul className="footer-list">
              {EXPLORE.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-title">VISÍTANOS</h3>
            <ul className="footer-list footer-contact">
              <li>{settings.contactAddress}</li>
              <li>{settings.contactSchedule}</li>
              <li>
                <IconMail size={16} />
                <a href={`mailto:${settings.contactEmail}`}>{settings.contactEmail}</a>
              </li>
              <li>
                <IconPhone size={16} />
                <a href={telHref(settings.contactPhone)}>{settings.contactPhone}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Convención Bautista Camagüey (CBCOr). Todos los derechos reservados.</span>
          <div className="footer-bottom-links">
            <Link href="/autores">Área de autores</Link>
            <Link href="/panel">Panel de contenido</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
