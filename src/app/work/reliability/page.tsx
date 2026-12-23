import type { Metadata } from "next";
import ActiveCaseStudy from "@/components/ActiveCaseStudy";
import ReliabilityArticle, { summary, title } from "@/components/case-studies/reliability";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/reliability/" },
  openGraph: { type: "article", title, description: summary, url: "/work/reliability/" },
  twitter: { card: "summary", title, description: summary },
};

export default function ReliabilityCaseStudy() {
  return (
    <ActiveCaseStudy slug="reliability" title={title} summary={summary}>
      <ReliabilityArticle />
    </ActiveCaseStudy>
  );
}
