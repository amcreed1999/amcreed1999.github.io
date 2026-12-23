import type { ReactNode } from "react";
import CaseStudyArticle from "@/components/CaseStudyArticle";

export default function LegacyCaseStudyPage({
  title,
  summary,
  children,
}: {
  slug: string;
  title: string;
  summary: string;
  children: ReactNode;
}) {
  return (
    <CaseStudyArticle title={title} summary={summary}>
      {children}
    </CaseStudyArticle>
  );
}
