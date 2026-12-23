import type { Metadata } from "next";
import ActiveCaseStudy from "@/components/ActiveCaseStudy";
import CostingArticle, { summary, title } from "@/components/case-studies/costing";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/costing/" },
  openGraph: { type: "article", title, description: summary, url: "/work/costing/" },
  twitter: { card: "summary", title, description: summary },
};

export default function CostingCaseStudy() {
  return (
    <ActiveCaseStudy slug="costing" title={title} summary={summary}>
      <CostingArticle />
    </ActiveCaseStudy>
  );
}
