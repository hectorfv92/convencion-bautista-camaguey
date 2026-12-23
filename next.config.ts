import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

if (process.env.NODE_ENV === "development") {
  import("@opennextjs/cloudflare")
    .then(({ initOpenNextCloudflareForDev }) =>
      initOpenNextCloudflareForDev({ configPath: "./freebuff.wrangler.jsonc" }),
    )
    .catch(() => {});
}

export default nextConfig;
