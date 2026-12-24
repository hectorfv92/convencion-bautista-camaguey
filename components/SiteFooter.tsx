import Link from "next/link";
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

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo light />
            <p>
              Un distrito de iglesias bautistas comprometidas con la predicación del evangelio, la formación de
              discípulos y el servicio a la ciudad de Camagüey.
            </p>
            <div className="footer-social" aria-label="Redes sociales">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <IconFacebook size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
                <IconYoutube size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <IconInstagram size={18} />
              </a>
            </div>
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
              <li>Camagüey, Cuba</li>
              <li>Domingos 9:00 a. m.</li>
              <li>
                <IconMail size={16} />
                <a href="mailto:info@distritobautista.org">info@distritobautista.org</a>
              </li>
              <li>
                <IconPhone size={16} />
                <a href="tel:+53320000000">+53 32 000 0000</a>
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
