import AwsDiagram from "@/components/AwsDiagram";
import { CaseStudyFlow } from "@/components/CaseStudyFlow";

export const title = "How we moved invoice batches into background jobs";
export const summary =
  "At FreightCyber, submitting a batch of roughly 100 invoices could take about 15 minutes. I redesigned submission around a PostgreSQL outbox so each invoice could be processed and retried independently.";

export default function InvoicingArticle() {
  return (
    <>
      <h2>Why a batch could time out</h2>
      <p>
        The original request stayed open while the batch ran. A slow invoice
        could keep the caller waiting on the entire batch. If the request
        timed out, the caller still needed to establish which invoices had
        gone through before trying again.
      </p>

      <h2>Where the transaction ends</h2>
      <p>
        The outbox gives submission a durable stopping point. PostgreSQL
        commits the work to be done. Queue delivery and invoice processing
        happen after that commit. A worker can pick up an individual job
        without keeping the original request open. The related MYOB work
        follows the same idea: record the intent, then create the accounting
        document in the background, in order for each organisation.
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
        caption="Path of an invoice job"
        steps={[
          ["Commit", "Record the intent to process the invoice in the outbox."],
          ["Queue", "Pass the committed work to the processing queue."],
          ["Process", "A worker handles the job. Failures can be retried individually."],
          ["Reconcile", "Compare expected work with known outcomes and follow up on gaps."],
        ]}
      />

      <h2>One invoice fails in the middle of a batch</h2>
      <p>
        Consider a worker that receives a temporary failure for one invoice.
        Other jobs can continue, and the failed invoice can be retried on its
        own. If the outcome is uncertain, reconciliation identifies the
        invoice for follow-up. Replaying the entire batch would also repeat
        work that had already succeeded.
      </p>

      <h2>What the six seconds measure</h2>
      <p>
        The new workflow initiates more than 1,000 jobs in under six seconds.
        Completion happens later and depends on the workers and downstream
        systems. That distinction matters for operators. A successful
        submission confirms that the work has been accepted. They still need
        a way to establish the final outcome of each invoice.
      </p>
    </>
  );
}
