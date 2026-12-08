import { existsSync, readFileSync } from "node:fs";
import type { NextConfig } from "next";

// Resolve which image assets exist at build time, so runtime code never touches the filesystem.
const manifest = JSON.parse(readFileSync("./assets.manifest.json", "utf8")) as {
  assets: Record<string, { path: string }>;
};
const presentAssets = Object.values(manifest.assets)
  .map((a) => a.path)
  .filter((p) => existsSync(p))
  .map((p) => p.replace(/^public/, ""));

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: { GUMBROS_PRESENT_ASSETS: JSON.stringify(presentAssets) },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560],
    qualities: [75, 85, 90],
  },
  async redirects() {
    return [
      { source: "/book", destination: "/order", permanent: false },
      { source: "/blog/why-we-sell-firewood-by-weight", destination: "/blog", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' https://vercel.live",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https://vercel.live https://vercel.com",
              "font-src 'self' data: https://vercel.live",
              "connect-src 'self' https://vercel.live wss://ws-us3.pusher.com",
              "frame-src https://vercel.live",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self' https://checkout.stripe.com",
              "object-src 'none'",
            ].join("; "),
          },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
