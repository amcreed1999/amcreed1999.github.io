import type { Metadata } from "next";
import CaseStudyArticle from "@/components/CaseStudyArticle";

const title = "How we moved invoice batches into background jobs";
const summary = "At FreightCyber, submitting a batch of roughly 100 invoices could take about 15 minutes. I redesigned submission around a PostgreSQL outbox so each invoice could be processed and retried independently.";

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
      <h2>Why a batch could time out</h2>
      <p>The original request stayed open while the batch ran. A slow invoice could keep the caller waiting on the entire batch. If the request timed out, the caller still needed to establish which invoices had gone through before trying again.</p>

      <h2>Where the transaction ends</h2>
      <p>The outbox gives submission a durable stopping point. PostgreSQL commits the work to be done. Queue delivery and invoice processing happen after that commit. A worker can pick up an individual job without keeping the original request open.</p>
      <figure>
        <figcaption>Path of an invoice job</figcaption>
        <ol role="list">
          <li><strong>Commit.</strong> Record the intent to process the invoice in the outbox.</li>
          <li><strong>Queue.</strong> Pass the committed work to the processing queue.</li>
          <li><strong>Process.</strong> A worker handles the job. Failures can be retried individually.</li>
          <li><strong>Reconcile.</strong> Compare expected work with known outcomes and follow up on gaps.</li>
        </ol>
      </figure>

      <h2>One invoice fails in the middle of a batch</h2>
      <p>Consider a worker that receives a temporary failure for one invoice. Other jobs can continue, and the failed invoice can be retried on its own. If the outcome is uncertain, reconciliation identifies the invoice for follow-up. Replaying the entire batch would also repeat work that had already succeeded.</p>

      <h2>What the six seconds measure</h2>
      <p>The new workflow initiates more than 1,000 jobs in under six seconds. Completion happens later and depends on the workers and downstream systems. That distinction matters for operators. A successful submission confirms that the work has been accepted. They still need a way to establish the final outcome of each invoice.</p>
    </CaseStudyArticle>
  );
}
