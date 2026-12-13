import type { NextConfig } from "next";

// GITHUB_PAGES=1 builds a static export under /nextjs-rive-animation-example for the live demo.
// For your own app you need none of this: Rive works with `next dev`, `next start` and Vercel as is.
const basePath = process.env.GITHUB_PAGES ? "/nextjs-rive-animation-example" : "";

const nextConfig: NextConfig = {
  ...(process.env.GITHUB_PAGES ? { output: "export", basePath, images: { unoptimized: true } } : {}),
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
