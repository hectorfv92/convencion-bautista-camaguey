"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { IconMenu, IconSearch, IconUser, IconX } from "./icons";

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/articulos", label: "Artículos" },
  { href: "/predicaciones", label: "Predicaciones" },
  { href: "/eventos", label: "Eventos" },
  { href: "/galeria", label: "Galería" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-main">
          <Logo />

          <nav className="main-nav" aria-label="Navegación principal">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link${isActive(item.href) ? " active" : ""}`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link href="/autores" className={`author-link${isActive("/autores") ? " active" : ""}`}>
              <IconUser size={17} />
              <span>Área de autores</span>
            </Link>
            <Link href="/#contacto" className="btn btn-primary btn-sm">
              Contacto
            </Link>
          </div>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <IconX size={22} /> : <IconMenu size={22} />}
          </button>
        </div>

        {open && (
          <nav className="mobile-nav" aria-label="Navegación móvil">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`mobile-nav-link${isActive(item.href) ? " active" : ""}`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/autores" onClick={() => setOpen(false)} className="mobile-nav-link">
              Área de autores
            </Link>
            <Link href="/#contacto" onClick={() => setOpen(false)} className="mobile-nav-link">
              Contacto
            </Link>
          </nav>
        )}

        <form className="header-search" action="/buscar" method="get" role="search">
          <label htmlFor="site-search" className="sr-only">
            Buscar en el sitio
          </label>
          <span className="search-icon" aria-hidden="true">
            <IconSearch size={18} />
          </span>
          <input
            id="site-search"
            name="q"
            type="search"
            placeholder="Buscar artículos, predicaciones, eventos y multimedia…"
            autoComplete="off"
          />
          <button type="submit" className="btn btn-primary btn-sm">
            Buscar
          </button>
        </form>
      </div>
    </header>
  );
}
