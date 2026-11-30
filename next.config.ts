import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The avatar and icon SVGs are local, trusted design assets.
  images: { dangerouslyAllowSVG: true, unoptimized: true },
};

export default nextConfig;
