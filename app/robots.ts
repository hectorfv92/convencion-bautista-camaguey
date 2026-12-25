import type { MetadataRoute } from "next";
import { absoluteUrl, requestSiteUrl } from "@/lib/seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = await requestSiteUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/panel", "/autores"],
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml", base),
    host: base,
  };
}
