import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep Turbopack scoped to this app when it lives inside another project.
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
