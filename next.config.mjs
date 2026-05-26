import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL(".", import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: rootDir
  },
  images: {
    formats: ["image/avif", "image/webp"]
  }
};

export default nextConfig;
