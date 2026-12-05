
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /zcv\.wasm$/,
      type: "javascript/auto",
      loader: "file-loader",
    });

    return config;
  },
};

export default nextConfig;
