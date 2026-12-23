export type PortfolioVersion = "adam-os" | "legacy";

const requestedVersion = process.env.PORTFOLIO_VERSION?.trim().toLowerCase();

export const portfolioVersion: PortfolioVersion =
  requestedVersion === "legacy" || requestedVersion === "v1"
    ? "legacy"
    : "adam-os";
