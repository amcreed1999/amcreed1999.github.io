import path from "node:path";
import type { NextConfig } from "next";

const requestedVersion = process.env.PORTFOLIO_VERSION?.trim().toLowerCase();
const activePortfolio = path.resolve(
  __dirname,
  requestedVersion === "legacy" || requestedVersion === "v1"
    ? "src/components/LegacyPortfolio.tsx"
    : "src/components/AdamOS.tsx",
);

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      [path.resolve(__dirname, "src/components/ActivePortfolio.tsx")]: activePortfolio,
      "@/components/ActivePortfolio": activePortfolio,
    };
    return config;
  },
};

export default nextConfig;
