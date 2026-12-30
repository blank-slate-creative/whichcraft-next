import type { NextConfig } from 'next';
const nextConfig: NextConfig = {
  // A static export: `next build` writes the whole site to ./out, and Cloudflare Workers serves it
  // as static assets (wrangler.jsonc). There is no server, so redirects and response headers are
  // in public/_redirects and public/_headers.
  output: 'export',
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // No image optimizer without a server: the screenshots are committed at the size the pages need.
  images: { unoptimized: true },
  turbopack: {},
};

export default nextConfig;
