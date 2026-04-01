import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Live_traffic_density_visualizer",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
