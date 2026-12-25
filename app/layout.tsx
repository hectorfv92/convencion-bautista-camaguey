import type { Metadata, Viewport } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import "./banner.css";
import { ChurchBanner } from "@/components/ChurchBanner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getSiteSettings } from "@/lib/settings";
import {
  DEFAULT_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SHORT_NAME,
  SITE_TITLE,
  absoluteUrl,
  jsonLd,
  siteUrl,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME} (${SITE_SHORT_NAME})`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_TITLE,
  authors: [{ name: SITE_NAME, url: siteUrl() }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "religion",
  keywords: [
    "Convención Bautista Camagüey",
    "CBCOr",
    "iglesias bautistas Camagüey",
    "distrito bautista Camagüey",
    "Camagüey Cuba",
    "predicaciones bautistas",
    "artículos cristianos",
    "eventos iglesias Camagüey",
  ],
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/feed.xml", title: `${SITE_TITLE} - Artículos` }] },
  },
  openGraph: {
    type: "website",
    locale: "es_CU",
    url: "/",
    siteName: SITE_TITLE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: DEFAULT_IMAGE, alt: SITE_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: { icon: "/icon.svg" },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#EA580C",
  width: "device-width",
  initialScale: 1,
};

// Settings and contact data are read on every request so edits show up at once.
export const dynamic = "force-dynamic";

const bannerFont = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  weight: ["700", "800", "900"],
  display: "swap",
  variable: "--font-banner",
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const organizationLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl()}/#organization`,
        name: SITE_NAME,
        alternateName: SITE_SHORT_NAME,
        url: siteUrl(),
        logo: absoluteUrl("/icon.svg"),
        email: settings.contactEmail,
        address: {
          "@type": "PostalAddress",
          addressLocality: settings.contactAddress,
          addressCountry: "CU",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl()}/#website`,
        url: siteUrl(),
        name: SITE_TITLE,
        inLanguage: "es-CU",
        publisher: { "@id": `${siteUrl()}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteUrl()}/buscar?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html lang="es-CU" className={bannerFont.variable}>
      <body>
        <a href="#contenido" className="skip-link">
          Saltar al contenido
        </a>
        <ChurchBanner />
        <SiteHeader />
        <div id="contenido">{children}</div>
        <SiteFooter settings={settings} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organizationLd) }} />
      </body>
    </html>
  );
}
