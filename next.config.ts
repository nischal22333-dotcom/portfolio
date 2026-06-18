import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — produces a fully static site in ./out that Cloudflare Pages serves directly.
  output: "export",
  // Cloudflare Pages serves clean URLs better with trailing slashes / directory-style routes.
  trailingSlash: true,
  images: {
    // next/image optimization needs a server; disable it for static export.
    unoptimized: true,
  },
};

export default nextConfig;
