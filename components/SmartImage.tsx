"use client";

import { useEffect, useState } from "react";

/** Neutral placeholder used when an external image cannot be loaded. */
const PLACEHOLDER =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400"><rect width="640" height="400" fill="#f3ede4"/><g fill="none" stroke="#9a8873" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><rect x="240" y="130" width="160" height="120" rx="12"/><circle cx="285" cy="170" r="14"/><path d="M252 238l48-46 34 30 24-20 42 36"/></g><text x="320" y="300" font-family="Arial,sans-serif" font-size="20" text-anchor="middle" fill="#6b5b4a">Vista previa no disponible</text></svg>`,
  );

type SmartImageProps = {
  src?: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  width?: number;
  height?: number;
};

/**
 * Image with a safe fallback. External links can fail (broken link, hotlink
 * protection, removed file); the fallback keeps the layout intact.
 */
export function SmartImage({ src, alt, className, loading = "lazy", fetchPriority, width, height }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const finalSrc = !src || failed ? PLACEHOLDER : src;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={finalSrc}
      alt={failed ? `${alt} (vista previa no disponible)` : alt}
      className={className}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      width={width}
      height={height}
      onError={() => {
        if (!failed) setFailed(true);
      }}
    />
  );
}
