import type { Metadata } from "next";
import ActiveCaseStudy from "@/components/ActiveCaseStudy";
import FcxMcpArticle, { summary, title } from "@/components/case-studies/fcx-mcp";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/fcx-mcp/" },
  openGraph: { type: "article", title, description: summary, url: "/work/fcx-mcp/" },
  twitter: { card: "summary", title, description: summary },
};

export default function FcxMcpCaseStudy() {
  return (
    <ActiveCaseStudy slug="fcx-mcp" title={title} summary={summary}>
      <FcxMcpArticle />
    </ActiveCaseStudy>
  );
}
