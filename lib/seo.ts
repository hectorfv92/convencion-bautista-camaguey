import type { Metadata } from "next";
import { headers } from "next/headers";

export const SITE_NAME = "Convención Bautista Camagüey";
export const SITE_SHORT_NAME = "CBCOr";
export const SITE_TITLE = `${SITE_NAME} (${SITE_SHORT_NAME})`;
export const SITE_DESCRIPTION =
  "Portal de la Convención Bautista Camagüey (CBCOr): artículos, predicaciones, eventos y galería multimedia de las iglesias bautistas de Camagüey, Cuba.";
export const DEFAULT_IMAGE = "/fotos/esperanza.webp";

const FALLBACK_URL = "http://localhost:3000";

export function siteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || process.env.CF_PAGES_URL || FALLBACK_URL)
    .trim()
    .replace(/\/+$/, "");
  return raw || FALLBACK_URL;
}

/**
 * Public origin of the current request (works on preview and production even
 * when NEXT_PUBLIC_SITE_URL is not configured). Falls back to siteUrl().
 */
export async function requestSiteUrl(): Promise<string> {
  try {
    const store = await headers();
    const host = (store.get("x-forwarded-host") || store.get("host") || "").split(",")[0].trim();
    if (host) {
      const proto = (store.get("x-forwarded-proto") || "https").split(",")[0].trim() || "https";
      return `${proto}://${host}`;
    }
  } catch {
    // Not inside a request (build, scripts).
  }
  return siteUrl();
}

export function absoluteUrl(path: string, base: string = siteUrl()): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base.replace(/\/+$/, "")}${clean}`;
}

/** JSON for a <script type="application/ld+json"> tag, safe against tag injection. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}

type PageMetaInput = {
  title: string;
  description?: string;
  path: string;
  noIndex?: boolean;
  image?: string;
  type?: "website" | "article";
};

/**
 * Relative URLs are resolved by metadataBase (set in the root layout with the
 * real request origin).
 */
export function pageMetadata({ title, description, path, noIndex, image = DEFAULT_IMAGE, type = "website" }: PageMetaInput): Metadata {
  const desc = description || SITE_DESCRIPTION;
  const fullTitle = `${title} | ${SITE_TITLE}`;
  const url = /^https?:\/\//i.test(path) ? path : path.startsWith("/") ? path : `/${path}`;
  const img = /^https?:\/\//i.test(image) ? image : image.startsWith("/") ? image : `/${image}`;
  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      type,
      locale: "es_CU",
      url,
      siteName: SITE_TITLE,
      title: fullTitle,
      description: desc,
      images: [{ url: img, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [img],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
