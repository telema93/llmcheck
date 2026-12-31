import { readPublicOrigin } from "./public-origin.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  env: { CHANSHUI_PUBLIC_ORIGIN: readPublicOrigin() },
  images: { unoptimized: true },
  distDir: "out-build",
};

export default nextConfig;
