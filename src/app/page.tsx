import dynamic from "next/dynamic";
import { portfolioVersion } from "@/lib/portfolio-version";

const ActivePortfolio =
  portfolioVersion === "adam-os"
    ? dynamic(() => import("@/components/AdamOS"))
    : dynamic(() => import("@/components/LegacyPortfolio"));

export default function Home() {
  return <ActivePortfolio />;
}
