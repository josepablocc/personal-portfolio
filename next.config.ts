import type { NextConfig } from "next";

// STATIC_EXPORT=true  -> static site in ./out (for GitHub Pages)
// (default)           -> standalone Node server (for Docker / `npm run start`)
const isStaticExport = process.env.STATIC_EXPORT === "true";

// e.g. "/personal-portfolio" for a project page; "" for a custom domain / user site.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: isStaticExport ? "export" : "standalone",
  images: { unoptimized: true },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;
