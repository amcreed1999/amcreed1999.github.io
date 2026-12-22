import type { Metadata } from "next";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "Scoring driver assignment, then explaining the result";
const summary =
  "Dispatchers needed a ranked driver for a job, and a reason they could inspect. I built a production scoring service that ranks eligible drivers with deterministic rules, tests those rules, and uses Amazon Bedrock only to explain the top result. A dispatcher still approves the assignment.";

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
      <h2>Why ranking had to stay inspectable</h2>
      <p>
        A driver assignment depends on facts a dispatcher can check: who is
        on shift, how far they are from pickup, how much legal work time they
        have left, and whether the vehicle can take the load. If a model
        chose the driver, a changed recommendation would be hard to review.
        I kept the ranking in rules, and used the model only after the rank
        was already decided.
      </p>

      <h2>How a recommendation is made</h2>
      <p>
        A dispatcher requests auto-assign for a job. The service loads drivers
        who are currently working, checks fatigue, vehicle assignment and
        capacity, and estimates travel time to pickup. Drivers who fail a hard
        gate, such as missing capacity or no usable route, drop out before
        scoring. Remaining drivers are ranked on travel time, fatigue headroom
        and load fit. The highest score wins. Ties break on a stable driver id
        so the same inputs produce the same order.
      </p>
      <CaseStudyFlow
        caption="From a dispatch request to an approved assignment"
        steps={[
          ["Score", "Rules rank eligible drivers for the job."],
          ["Rank", "The highest score becomes the proposal."],
          ["Explain", "Bedrock summarises why that driver ranked first."],
          ["Approve", "A dispatcher accepts or rejects before assignment."],
        ]}
      />

      <h2>What the model is allowed to do</h2>
      <p>
        Amazon Bedrock writes a short explanation for the top-ranked eligible
        driver. The prompt is limited to the score facts already calculated.
        The model does not pick the winner, does not start the scoring run,
        and does not assign the job. If the explanation call fails, the
        ranking still stands.
      </p>

      <h2>What stays with the dispatcher</h2>
      <p>
        Scoring stores a proposed driver and vehicle. It does not call assign.
        A dispatcher approves or rejects that proposal. Approval then runs the
        same assignment checks as a manual assign, including job status and
        eligibility. The model never skips that step.
      </p>

      <h2>How reviewers can test a rule change</h2>
      <p>
        Automated tests cover candidate building, disqualification, scoring,
        ranking, Bedrock attach and skip, proposal approve and reject, and
        assignment eligibility. When a rule changes, a reviewer can ask a
        concrete question: for the same drivers and job, which recommendation
        should change, and why?
      </p>
    </CaseStudyArticle>
  );
}
