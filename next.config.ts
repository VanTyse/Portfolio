import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Because Sylar ships as TypeScript
  transpilePackages: ["@sylar/core"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
