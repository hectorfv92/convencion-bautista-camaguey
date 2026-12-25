import type { Metadata, Viewport } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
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
  requestSiteUrl,
} from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const base = await requestSiteUrl();
  return {
    metadataBase: new URL(base),
    title: {
      default: SITE_TITLE,
      template: `%s | ${SITE_NAME} (${SITE_SHORT_NAME})`,
    },
    description: SITE_DESCRIPTION,
    applicationName: SITE_TITLE,
    authors: [{ name: SITE_NAME, url: base }],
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
}

export const viewport: Viewport = {
  themeColor: "#EA580C",
  width: "device-width",
  initialScale: 1,
};

// Settings and contact data are read on every request so edits show up at once.
export const dynamic = "force-dynamic";

const bannerFont = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
  variable: "--font-banner",
});

const uiFont = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-ui",
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [settings, base] = await Promise.all([getSiteSettings(), requestSiteUrl()]);
  const organizationLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${base}/#organization`,
        name: SITE_NAME,
        alternateName: SITE_SHORT_NAME,
        url: base,
        logo: absoluteUrl("/icon.svg", base),
        email: settings.contactEmail,
        address: {
          "@type": "PostalAddress",
          addressLocality: settings.contactAddress,
          addressCountry: "CU",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${base}/#website`,
        url: base,
        name: SITE_TITLE,
        inLanguage: "es-CU",
        publisher: { "@id": `${base}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${base}/buscar?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html lang="es-CU" className={`${bannerFont.variable} ${uiFont.variable}`}>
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
