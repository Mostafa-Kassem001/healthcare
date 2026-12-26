import type { NextConfig } from "next";

// Set only when the site lives under a sub-path, such as user.github.io/repo-name.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  basePath,
  // Static export: every route is pre-rendered, so the site can be hosted on any CDN.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
