import path from "node:path";
import type { NextConfig } from "next";

const requestedVersion = process.env.PORTFOLIO_VERSION?.trim().toLowerCase();
const useLegacyPortfolio = requestedVersion === "legacy" || requestedVersion === "v1";
const activePortfolio = path.resolve(
  __dirname,
  useLegacyPortfolio ? "src/components/LegacyPortfolio.tsx" : "src/components/AdamOS.tsx",
);
const activeCaseStudy = path.resolve(
  __dirname,
  useLegacyPortfolio ? "src/components/LegacyCaseStudyPage.tsx" : "src/components/AdamOsCaseStudyPage.tsx",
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
      [path.resolve(__dirname, "src/components/ActiveCaseStudy.tsx")]: activeCaseStudy,
      "@/components/ActiveCaseStudy": activeCaseStudy,
    };
    return config;
  },
};

export default nextConfig;
