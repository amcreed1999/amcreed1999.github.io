import type { Metadata } from "next";
import AwsDiagram from "@/components/AwsDiagram";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "Separate ranking, explanation and assignment";
const summary =
  "Driver assignment needed a recommendation a dispatcher could inspect, and a human decision before the job moved. I split the system into three parts: deterministic ranking, a model explanation, and dispatcher approval.";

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
      <h2>The system problem</h2>
      <p>
        A dispatcher needs a driver who is on shift, close enough to pickup,
        legally able to take the work, and on a vehicle that can carry the
        load. Those facts can be checked in rules, so a changed
        recommendation stays reviewable.
      </p>

      <h2>The architecture</h2>
      <p>
        Auto-assign accepts the request, scores the job in the background,
        and stores a proposal. Ranking stays in rules. Ineligible drivers
        drop out first. The rest are ordered on travel time, remaining work
        time and load fit. The same inputs produce the same order.
      </p>
      <AwsDiagram
        caption="AWS path for a driver recommendation"
        chart={`flowchart TB
  dispatcher["Dispatcher<br/>Auto-assign for one job"]
  auth0@{ img: "/Images/diagrams/auth0.svg", label: "Auth0<br/>Operator JWT on the request", pos: "b", h: 40, constraint: "on" }
  api["FreightCyber API<br/>Accept and store the request"]
  sqs@{ img: "/Images/diagrams/sqs.svg", label: "Amazon SQS<br/>Scoring queue", pos: "b", h: 40, constraint: "on" }
  lambda@{ img: "/Images/diagrams/lambda.svg", label: "AWS Lambda<br/>Rank eligible drivers", pos: "b", h: 40, constraint: "on" }
  bedrock@{ img: "/Images/diagrams/bedrock.svg", label: "Amazon Bedrock<br/>Explain the top result", pos: "b", h: 40, constraint: "on" }
  aurora@{ img: "/Images/diagrams/aurora.svg", label: "Amazon Aurora<br/>Store the proposal", pos: "b", h: 40, constraint: "on" }
  approve["Dispatcher<br/>Accept or reject before assignment"]
  dispatcher --> auth0 --> api --> sqs --> lambda
  lambda --> bedrock
  lambda --> aurora
  bedrock --> approve
  aurora --> approve`}
      />
      <CaseStudyFlow
        caption="Three separate decisions"
        steps={[
          ["Rank", "Rules decide which eligible driver is first."],
          ["Explain", "The model writes a short reason from the score facts."],
          ["Propose", "The system stores a recommendation for dispatcher review."],
          ["Approve", "A dispatcher accepts or rejects before the job moves."],
        ]}
      />

      <h2>How the recommendation is explained</h2>
      <p>
        Amazon Bedrock writes a short explanation of the top-ranked driver
        from the score facts. Ranking stays in the rules, so the same
        inputs produce the same order and the dispatcher can inspect why
        that driver came first.
      </p>

      <h2>Dispatcher approval</h2>
      <p>
        A dispatcher reviews the proposal and accepts or rejects it.
        Approval runs the same checks as a manual assign. The system
        recommends quickly, and the dispatcher makes the operational
        decision.
      </p>

      <h2>How the rules stay reviewable</h2>
      <p>
        Automated tests lock the ranking behaviour. When a rule changes, a
        reviewer can ask a concrete question: for the same drivers and job,
        which recommendation should change, and why?
      </p>
    </CaseStudyArticle>
  );
}
