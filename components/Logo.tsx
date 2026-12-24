import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand${light ? " brand-light" : ""}`}
      aria-label="Convención Bautista Camagüey (CBCOr), inicio"
    >
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" width="44" height="44">
          <path d="M24 7.5v5M21.5 10h5" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16 24.5l8-9.5 8 9.5V37H16z" fill="#ffffff" />
          <path d="M6.5 37l7.5-9.5V37zM34 37l7.5-9.5V37z" fill="#ffffff" opacity=".92" />
          <path d="M21.3 37v-5.6a2.7 2.7 0 0 1 5.4 0V37z" fill="#F05A28" />
        </svg>
      </span>
      <span className="brand-text">
        <strong>Convención Bautista</strong>
        <span>CAMAGÜEY · CBCOr</span>
      </span>
    </Link>
  );
}
