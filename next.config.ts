import type { NextConfig } from 'next';

// A fully static site: `next build` writes plain HTML, CSS and fonts to `out/`, which any web
// server can serve. Security headers are set by that server (README, "Deploy").
const nextConfig: NextConfig = {
  output: 'export',
  // /privacy is written as privacy/index.html, so a plain static server finds it without rewrites.
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
