import type { Metadata } from "next";
import AwsDiagram from "@/components/AwsDiagram";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "Move costing prep off the spreadsheet, keep the judgment";
const summary =
  "I automated 95% of a 60-hour-a-week costing workflow so completed jobs are rounded, checked and ready for margin review.";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/costing/" },
  openGraph: { type: "article", title, description: summary, url: "/work/costing/" },
  twitter: { card: "summary", title, description: summary },
};

export default function CostingCaseStudy() {
  return (
    <CaseStudyArticle title={title} summary={summary}>
      <h2>The system problem</h2>
      <p>
        A completed job was not yet a trusted cost. Someone still had to
        reconcile driver times with the audit trail, apply the tenant’s
        rounding rules, and prepare the margin check. Doing that by hand for
        a week of jobs was about 60 hours of work. Margins could not move
        cleanly while that prep stayed manual.
      </p>

      <h2>The architecture</h2>
      <p>
        Job completion now starts the costing work. The platform records
        that the job finished, then a costing worker prepares the record:
        rounding, conflict checks, and flags where the driver capture and
        the audit trail disagree. Cost review starts from those prepared
        rows. Margin reporting later uses the same completed-job figures.
      </p>
      <AwsDiagram
        caption="AWS path from job completion to cost review"
        chart={`flowchart TB
  job["FreightCyber<br/>Job completion"]
  outbox@{ img: "/Images/diagrams/aurora.svg", label: "Amazon Aurora<br/>Transactional outbox event", pos: "b", h: 40, constraint: "on" }
  relay["Relay<br/>Publish committed events"]
  bus@{ img: "/Images/diagrams/eventbridge.svg", label: "Amazon EventBridge<br/>Job event bus", pos: "b", h: 40, constraint: "on" }
  sqs@{ img: "/Images/diagrams/sqs.svg", label: "Amazon SQS<br/>Costing queue", pos: "b", h: 40, constraint: "on" }
  lambda@{ img: "/Images/diagrams/lambda.svg", label: "AWS Lambda<br/>Round, check and flag", pos: "b", h: 40, constraint: "on" }
  record@{ img: "/Images/diagrams/aurora.svg", label: "Amazon Aurora<br/>Prepared costing record", pos: "b", h: 40, constraint: "on" }
  clerk["Clerk<br/>Review flags and approve cost"]
  job --> outbox --> relay --> bus --> sqs --> lambda --> record --> clerk`}
      />
      <CaseStudyFlow
        caption="From completion to a trusted margin"
        steps={[
          ["Complete", "Job completion starts the costing workflow."],
          ["Prepare", "The system rounds times and flags conflicts."],
          ["Review", "A clerk handles the exceptions and approves cost."],
          ["Margin", "Accepted costs roll into margin reporting."],
        ]}
      />

      <h2>Clerk review</h2>
      <p>
        The system prepares the costing record: rounding, conflict checks
        and flags. A clerk reviews flagged captures and approves cost.
        Customers sign off where that step applies. Locked jobs stay as
        they are.
      </p>

      <h2>What changed</h2>
      <p>
        The system now covers 95% of that 60-hour weekly workflow. Clerks
        spend their time on flagged captures. Once those costs are
        accepted, finance uses the same figures the operation already
        reviewed.
      </p>
    </CaseStudyArticle>
  );
}
