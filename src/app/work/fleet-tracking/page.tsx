import type { Metadata } from "next";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "Keeping the live fleet map in sync with vehicle history";
const summary =
  "A dispatcher watching a truck arrive at a depot should see the same sequence of movements when they check its history later. At FreightCyber, I reworked the tracking system to deliver faster updates while keeping those two views consistent.";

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
    </CaseStudyArticle>
  );
}
