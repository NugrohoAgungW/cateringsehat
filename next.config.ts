import type { NextConfig } from "next";
import { config } from "process";
import { use } from "react";

const nextConfig: NextConfig = {
  /* config options here */
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ["@svgr/webpack"],
    });
  },
  reactCompiler: true,
};

export default nextConfig;
