import type { Metadata } from "next";
import ActiveCaseStudy from "@/components/ActiveCaseStudy";
import DriverAssignmentArticle, { summary, title } from "@/components/case-studies/driver-assignment";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/driver-assignment/" },
  openGraph: { type: "article", title, description: summary, url: "/work/driver-assignment/" },
  twitter: { card: "summary", title, description: summary },
};

export default function DriverAssignmentCaseStudy() {
  return (
    <ActiveCaseStudy slug="driver-assignment" title={title} summary={summary}>
      <DriverAssignmentArticle />
    </ActiveCaseStudy>
  );
}
