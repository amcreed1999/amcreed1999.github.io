import AwsDiagram from "@/components/AwsDiagram";
import { CaseStudyFlow } from "@/components/CaseStudyFlow";

export const title = "Taking a 60-hour costing week off spreadsheets";
export const summary =
  "Completed jobs still needed rounding, checking and margin review before finance could trust the numbers. I automated 95% of that 60-hour-a-week costing workflow—improving margins and ensuring they flow—so clerks could spend their time on exceptions.";

export default function CostingArticle() {
  return (
    <>
      <h2>Where the week was going</h2>
      <p>
        After a job completed, costing still depended on driver time captures,
        audit-trail times, tenant rounding rules and a margin check. Doing
        that by hand for a week of jobs was about 60 hours of work. Margins
        could not move cleanly while that prep was still manual.
      </p>

      <h2>What I automated</h2>
      <p>
        When a job completes, the platform now prepares the costing record.
        It applies the tenant’s time-rounding rules, checks stop order and
        breaks, and flags captures that disagree with the audit trail beyond
        the configured threshold. Cost review then starts from those prepared
        rows instead of a rebuilt spreadsheet.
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
        caption="From a completed job to a margin figure"
        steps={[
          ["Complete", "The job finishes and costing work is queued."],
          ["Round", "Tenant rules round times and flag conflicts."],
          ["Review", "A clerk accepts, edits or rejects the exceptions."],
          ["Margin", "Completed-job costs roll into margin reporting."],
        ]}
      />

      <h2>What people still decide</h2>
      <p>
        Automation stops at preparation and reporting. A clerk still reviews
        flagged captures, approves cost, and handles disputes. Customers still
        sign off cost review where that step applies. The system does the
        repeated prep. People keep the judgment.
      </p>

      <h2>What the 95% measures</h2>
      <p>
        The 95% is the share of that 60-hour weekly workflow that no longer
        has to be done by hand. It is not a claim that every job is approved
        automatically. The remaining work is the exception path: flags,
        edits and approvals. Once those costs are accepted, margin reporting
        can use the same completed-job figures—improving margins and ensuring
        they flow.
      </p>
    </>
  );
}
