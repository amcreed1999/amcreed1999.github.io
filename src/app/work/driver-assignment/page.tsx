import type { Metadata } from "next";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "An agentic service for driver assignment";
const summary =
  "At FreightCyber I built a production agentic service for driver assignment. The LLM makes or triggers assignment decisions, supported by scoring rules, automated tests and Amazon Bedrock explanations.";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/driver-assignment/" },
  openGraph: { type: "article", title, description: summary, url: "/work/driver-assignment/" },
  twitter: { card: "summary", title, description: summary },
};

export default function DriverAssignmentCaseStudy() {
  return (
    <CaseStudyArticle title={title} summary={summary}>
      <h2>What “agentic” means here</h2>
      <p>
        This is not a scorecard that only ranks candidates for a human to
        pick. In production, the LLM makes or triggers the assignment
        decision. Scoring rules still matter, but they support that
        decision rather than replace it.
      </p>

      <h2>How a decision is supported</h2>
      <p>
        Scoring rules constrain and inform the assignment. Automated tests
        check those rules before release. Amazon Bedrock explains the
        result so dispatchers can see why a decision was made or
        suggested.
      </p>
      <CaseStudyFlow
        caption="From scoring support to an assignment decision"
        steps={[
          ["Score", "Scoring rules inform the assignment."],
          ["Decide", "The LLM makes or triggers the assignment decision."],
          ["Explain", "Amazon Bedrock explains the result to dispatchers."],
          ["Assign", "The decision reaches the operational workflow."],
        ]}
      />
    </CaseStudyArticle>
  );
}
