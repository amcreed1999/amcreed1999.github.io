import type { Metadata } from "next";
import AwsDiagram from "@/components/AwsDiagram";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "Accept the invoice batch, then process it in the background";
const summary =
  "Submitting a batch of invoices used to keep the request open until the whole batch finished. I redesigned that around a durable outbox, so the system can accept the work quickly and process each invoice on its own.";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/invoicing/" },
  openGraph: { type: "article", title, description: summary, url: "/work/invoicing/" },
  twitter: { card: "summary", title, description: summary },
};

export default function InvoicingWalkthrough() {
  return (
    <CaseStudyArticle title={title} summary={summary}>
      <h2>The system problem</h2>
      <p>
        A batch of roughly 100 invoices could take about 15 minutes, and the
        original request stayed open for all of it. One slow invoice held
        the caller. If the request timed out, nobody could tell which
        invoices had already gone through.
      </p>

      <h2>The architecture</h2>
      <p>
        Submission now ends at a durable commit. The database records the
        work to be done. Queues and workers take over after that. Each
        invoice can succeed, fail and retry on its own. The related MYOB
        work follows the same idea: record the intent, then create the
        accounting document in the background, in order for each
        organisation.
      </p>
      <AwsDiagram
        caption="AWS path for an invoice batch"
        chart={`flowchart TB
  operator["Operator<br/>Submit the invoice batch"]
  auth0@{ img: "/Images/diagrams/auth0.svg", label: "Auth0<br/>Operator JWT on the request", pos: "b", h: 40, constraint: "on" }
  outbox@{ img: "/Images/diagrams/aurora.svg", label: "Amazon Aurora<br/>Transactional outbox", pos: "b", h: 40, constraint: "on" }
  sqs@{ img: "/Images/diagrams/sqs.svg", label: "Amazon SQS FIFO<br/>Invoice work queue", pos: "b", h: 40, constraint: "on" }
  lambda@{ img: "/Images/diagrams/lambda.svg", label: "AWS Lambda<br/>Create and retry each invoice", pos: "b", h: 40, constraint: "on" }
  redis@{ img: "/Images/diagrams/redis.svg", label: "Redis<br/>MYOB rate limit", pos: "b", h: 40, constraint: "on" }
  myob@{ img: "/Images/diagrams/myob.svg", label: "MYOB<br/>Accounting document", pos: "b", h: 40, constraint: "on" }
  aurora@{ img: "/Images/diagrams/aurora.svg", label: "Amazon Aurora<br/>Reconcile the outcome", pos: "b", h: 40, constraint: "on" }
  operator --> auth0 --> outbox --> sqs --> lambda
  lambda --> redis
  lambda --> myob --> aurora`}
      />
      <CaseStudyFlow
        caption="Accept first, finish later"
        steps={[
          ["Commit", "Record the invoice work durably."],
          ["Queue", "Hand the committed work to background processing."],
          ["Process", "Workers handle each invoice and retry failures alone."],
          ["Reconcile", "Find gaps between expected work and known outcomes."],
        ]}
      />

      <h2>Each invoice on its own</h2>
      <p>
        Each invoice is processed independently, so the rest of the batch
        keeps moving. Reconciliation confirms the final outcome for each
        invoice against the work that was accepted.
      </p>

      <h2>What changed</h2>
      <p>
        The new workflow initiates more than 1,000 jobs in under six
        seconds. Submission records the work, and processing continues in
        the background. Operators can follow how each invoice finished.
      </p>
    </CaseStudyArticle>
  );
}
