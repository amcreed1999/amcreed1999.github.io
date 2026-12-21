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
        The figure I reported for WebSocket update latency fell from 30 seconds
        to under a second. A refresh interval describes how often a client
        checks for changes. End-to-end latency includes everything from the
        vehicle recording a position to the map displaying it. The figure
        covers the WebSocket update path, so it tells us only part of that story.
      </p>

      <h2>How a position reaches dispatch</h2>
      <p>
        The live map answers “Where is this truck now?” The history answers
        “How did it get there?” Both depend on the same position reports,
        but the latest position and the full sequence serve different purposes.
      </p>
      <CaseStudyFlow
        caption="From a vehicle report to the live map"
        steps={[
          ["Vehicle", "The truck reports its position."],
          ["Ingest", "The tracking service receives the report."],
          ["State", "The position contributes to the live view and vehicle history."],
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

      <h2>Choosing which position to show</h2>
      <p>
        One way to handle this example is to place the 10:01 report in the
        route history and keep the 10:02 marker on the map. That approach
        depends on trustworthy timestamps. Another option is to briefly
        buffer incoming reports so they can be sorted before display.
        That gives late reports time to arrive, but every dispatcher waits
        longer for each update. These are design options for the example.
        The production result was faster WebSocket updates with a consistent
        history for dispatchers to review.
      </p>
    </CaseStudyArticle>
  );
}
