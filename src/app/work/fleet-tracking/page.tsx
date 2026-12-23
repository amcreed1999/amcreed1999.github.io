import type { Metadata } from "next";
import ActiveCaseStudy from "@/components/ActiveCaseStudy";
import FleetTrackingArticle, { summary, title } from "@/components/case-studies/fleet-tracking";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/fleet-tracking/" },
  openGraph: { type: "article", title, description: summary, url: "/work/fleet-tracking/" },
  twitter: { card: "summary", title, description: summary },
};

export default function FleetTrackingCaseStudy() {
  return (
    <ActiveCaseStudy slug="fleet-tracking" title={title} summary={summary}>
      <FleetTrackingArticle />
    </ActiveCaseStudy>
  );
}
