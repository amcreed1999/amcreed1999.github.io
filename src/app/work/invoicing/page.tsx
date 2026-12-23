import type { Metadata } from "next";
import ActiveCaseStudy from "@/components/ActiveCaseStudy";
import InvoicingArticle, { summary, title } from "@/components/case-studies/invoicing";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/invoicing/" },
  openGraph: { type: "article", title, description: summary, url: "/work/invoicing/" },
  twitter: { card: "summary", title, description: summary },
};

export default function InvoicingWalkthrough() {
  return (
    <ActiveCaseStudy slug="invoicing" title={title} summary={summary}>
      <InvoicingArticle />
    </ActiveCaseStudy>
  );
}
