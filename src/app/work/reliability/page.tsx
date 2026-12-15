import type { Metadata } from "next";
import CaseStudyArticle from "@/components/CaseStudyArticle";

const title = "How we reduced the time our team spent on bugs";
const summary =
  "At FreightCyber, bug work took up 52% of our engineering time. Within six months that share had fallen to 12%. As team lead, I focused on how we caught problems before release and how we investigated the ones that reached production.";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/reliability/" },
  openGraph: { type: "article", title, description: summary, url: "/work/reliability/" },
  twitter: { card: "summary", title, description: summary },
};

export default function ReliabilityCaseStudy() {
  return (
    <CaseStudyArticle title={title} summary={summary}>
      <h2>What the numbers tell us</h2>
      <p>
        A single bug in a distributed system can take longer to diagnose than
        several straightforward fixes combined. Counting defects would give
        them equal weight. The figure we tracked was the share of engineering
        time spent on bug work. It fell by 40 percentage points.
      </p>

      <h2>Give reviewers something they can test</h2>
      <p>
        I set technical standards for the team and worked with engineers on
        testing and code review. Driver assignment is one example of how I
        applied that approach. I put the scoring rules in deterministic code
        and wrote automated tests for them. That gave reviewers a concrete
        question to ask when a rule changed. For the same set of drivers and
        job requirements, which recommendation should change, and why?
      </p>

      <h2>Follow a failure across services</h2>
      <p>
        When an invoice job fails, the place an operator sees the problem
        can be several services away from the cause. I improved our visibility
        into those services with OpenTelemetry, Grafana, Prometheus and
        CloudWatch. During incident follow-up, I mentored engineers on
        tracing failures back to their cause. That investigation informs
        which behaviour deserves a regression test.
      </p>

      <h2>Make infrastructure changes reviewable</h2>
      <p>
        I led the migration of existing AWS infrastructure to Terraform.
        Expressing infrastructure changes in code gave the team a way to
        review the proposed change before deployment and repeat it across
        environments. Moving an existing platform introduced an extra
        constraint. We had to account for resources already serving
        production traffic.
      </p>

      <h2>How the team carried it forward</h2>
      <p>
        I set priorities with product and stayed involved in reviews and
        incidents. The team put those decisions into practice through the
        tests engineers wrote, the changes they reviewed and the failures
        they investigated. Onboarding and mentoring gave me recurring
        opportunities to explain the reasoning behind those standards.
      </p>
    </CaseStudyArticle>
  );
}
