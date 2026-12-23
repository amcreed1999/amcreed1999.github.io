import AwsDiagram from "@/components/AwsDiagram";
import { CaseStudyFlow } from "@/components/CaseStudyFlow";

export const title = "Keeping the live fleet map in sync with vehicle history";
export const summary =
  "A dispatcher watching a truck arrive at a depot should see the same sequence of movements when they check its history later. At FreightCyber, I reworked the tracking system to deliver faster updates while keeping those two views consistent.";

export default function FleetTrackingArticle() {
  return (
    <>
      <h2>What got faster</h2>
      <p>
        WebSocket update latency on this path fell from 30 seconds to under a
        second. That figure covers the live update reaching the dispatcher. It
        is not a full measurement from the vehicle recording a position to
        every map finishing its animation.
      </p>

      <h2>How a position reaches dispatch</h2>
      <p>
        The live map answers “Where is this truck now?” The history answers
        “How did it get there?” Both depend on the same position reports.
        Each report is stored. History is the full sequence, ordered by the
        time the position was recorded. The live marker is only the newest
        position the map is willing to show.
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
        caption="From a vehicle report to the live map"
        steps={[
          ["Vehicle", "The truck reports its position."],
          ["Ingest", "The tracking service stores the report."],
          ["State", "History keeps the full sequence. The live view keeps the newest accepted point."],
          ["Dispatch", "A WebSocket update reaches the dispatcher’s map."],
        ]}
      />

      <h2>What if a position arrives late?</h2>
      <p>
        Imagine a truck reaches the depot at 10:02. The map shows it at the
        gate. A delayed report from 10:01 then arrives showing the truck on
        the approach road. If every incoming report replaces the marker,
        the truck appears to reverse out of the depot. Discarding the report
        entirely leaves a gap in the route.
      </p>

      <h2>What I shipped</h2>
      <p>
        I kept both facts. The 10:01 report stays in the route history, so
        the later review still shows the approach. The live marker moves only
        when the incoming report is strictly newer than the last point the
        map applied. On the in-progress job map, points are also held briefly
        and ordered by recorded time before display, so a short burst of
        out-of-order updates can land before the marker moves.
      </p>
      <p>
        That choice depends on trustworthy timestamps. It avoids making every
        dispatcher wait on a long buffer, and it stops a late packet from
        dragging the truck backwards on the live map.
      </p>
    </>
  );
}
