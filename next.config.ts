import type { NextConfig } from "next";

// cacheComponents/partialPrefetching removed: not supported with static export (Next 16.5)
const nextConfig: NextConfig = {
  output: "export", // static site: `npm run build` writes ./out
};

export default nextConfig;
