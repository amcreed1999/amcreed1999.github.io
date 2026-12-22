import type { Metadata } from "next";
import AwsDiagram from "@/components/AwsDiagram";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "One event stream, two views of the fleet";
const summary =
  "A live map and a trip history describe the same journey. I reworked tracking so dispatchers get faster updates, and late points stay in history.";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/fleet-tracking/" },
  openGraph: { type: "article", title, description: summary, url: "/work/fleet-tracking/" },
  twitter: { card: "summary", title, description: summary },
};

export default function FleetTrackingCaseStudy() {
  return (
    <CaseStudyArticle title={title} summary={summary}>
      <h2>The system problem</h2>
      <p>
        The live map answers where a truck is now. The history answers how
        it got there. Both depend on the same position reports, and those
        reports can arrive out of order. The live view and the stored
        journey each need the sequence that fits their job.
      </p>

      <h2>The architecture</h2>
      <p>
        Each vehicle report is stored as an event, then pushed to the
        dispatchers watching that job. History reads the stored sequence,
        ordered by the time the position was recorded. The live marker is a
        separate projection: it shows the newest accepted point.
      </p>
      <AwsDiagram
        caption="AWS path from a vehicle report to the live map"
        chart={`flowchart TB
  vehicle["Driver app<br/>Position report"]
  api["FreightCyber API<br/>Accept the vehicle report"]
  ddb@{ img: "/Images/diagrams/dynamodb.svg", label: "Amazon DynamoDB<br/>Location history", pos: "b", h: 40, constraint: "on" }
  streams@{ img: "/Images/diagrams/dynamodb-streams.svg", label: "DynamoDB Streams<br/>New position event", pos: "b", h: 40, constraint: "on" }
  lambda@{ img: "/Images/diagrams/lambda.svg", label: "AWS Lambda<br/>Find the watching dispatchers", pos: "b", h: 40, constraint: "on" }
  ws@{ img: "/Images/diagrams/apigateway.svg", label: "API Gateway WebSocket<br/>Live map update", pos: "b", h: 40, constraint: "on" }
  aurora@{ img: "/Images/diagrams/aurora.svg", label: "Amazon Aurora<br/>Job access and distance", pos: "b", h: 40, constraint: "on" }
  vehicle --> api --> ddb --> streams --> lambda --> ws
  lambda --> aurora`}
      />
      <CaseStudyFlow
        caption="One report, two consumers"
        steps={[
          ["Ingest", "The vehicle report is stored with its recorded time."],
          ["History", "The full sequence stays available for later review."],
          ["Live view", "The marker follows the newest accepted point."],
          ["Dispatch", "The update reaches the dispatcher over a WebSocket."],
        ]}
      />

      <h2>Two views, one stream</h2>
      <p>
        A late report stays in history as part of the journey. The live
        marker follows the newest accepted point, so both views stay
        consistent from the same event stream.
      </p>

      <h2>What got faster</h2>
      <p>
        WebSocket update latency on this path fell from 30 seconds to under
        a second, so the live map keeps pace with the vehicles dispatchers
        are watching.
      </p>
    </CaseStudyArticle>
  );
}
