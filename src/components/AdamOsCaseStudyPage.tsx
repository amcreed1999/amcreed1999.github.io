import type { ReactNode } from "react";
import AdamOS from "@/components/AdamOS";

export default function AdamOsCaseStudyPage({
  slug,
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
    <AdamOS articleSlug={slug} articleTitle={title} articleSummary={summary}>
      {children}
    </AdamOS>
  );
}
