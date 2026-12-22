import type { Metadata } from "next";
import AwsDiagram from "@/components/AwsDiagram";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "Make reliability a system the team can operate";
const summary =
  "Bug work took 52% of engineering time. Within six months that share had fallen to 12%. As technical lead, I changed how the team saw failures, reviewed changes, and carried infrastructure, so reliability did not depend on one person.";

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
      <h2>The system problem</h2>
      <p>
        FreightCyber is a distributed platform. An invoice failure can
        surface several services away from its cause. Counting tickets hid
        that. The useful measure was the share of engineering time spent on
        bug work, because one hard failure can cost more than several small
        fixes.
      </p>
      <AwsDiagram
        caption="AWS operating path for reliability"
        chart={`flowchart TB
  ecs@{ img: "/Images/diagrams/ecs.svg", label: "Amazon ECS / Fargate<br/>Platform services", pos: "b", h: 40, constraint: "on" }
  lambda@{ img: "/Images/diagrams/lambda.svg", label: "AWS Lambda<br/>Event and job workers", pos: "b", h: 40, constraint: "on" }
  otel@{ img: "/Images/diagrams/opentelemetry.svg", label: "OpenTelemetry<br/>Trace a request across services", pos: "b", h: 40, constraint: "on" }
  cw@{ img: "/Images/diagrams/cloudwatch.svg", label: "Amazon CloudWatch<br/>Logs, metrics and alarms", pos: "b", h: 40, constraint: "on" }
  prom@{ img: "/Images/diagrams/prometheus.svg", label: "Prometheus<br/>Service metrics", pos: "b", h: 40, constraint: "on" }
  grafana@{ img: "/Images/diagrams/grafana.svg", label: "Grafana<br/>Shared operational view", pos: "b", h: 40, constraint: "on" }
  tf@{ img: "/Images/diagrams/terraform.svg", label: "Terraform<br/>Reviewable AWS infrastructure", pos: "b", h: 40, constraint: "on" }
  team["Engineering team<br/>Tests, reviews and incidents"]
  ecs --> otel
  lambda --> otel
  otel --> cw --> grafana
  prom --> grafana
  grafana --> tf --> team`}
      />

      <h2>See the failure, then lock the lesson</h2>
      <p>
        I improved visibility across services with OpenTelemetry, Grafana,
        Prometheus and CloudWatch. Incident follow-up then had a path:
        trace the request, find the condition that broke, and write a
        regression test for that behaviour. The test is what stops the same
        failure returning as a surprise.
      </p>
      <CaseStudyFlow
        caption="From a production failure to a lasting check"
        steps={[
          ["Trace", "Follow the failed request across services."],
          ["Diagnose", "Identify the condition that caused the failure."],
          ["Test", "Reproduce that condition in an automated test."],
          ["Review", "Check the fix against the failure the team observed."],
        ]}
      />

      <h2>Make change reviewable</h2>
      <p>
        The same idea applied to product rules and infrastructure. Driver
        assignment is one example: ranking stays in tested rules, so a
        reviewer can ask what should change when a rule changes. Terraform
        did the same for AWS. Infrastructure changes became something the
        team could inspect before deployment, including on a platform that
        was already serving production traffic.
      </p>

      <h2>What the team carried</h2>
      <p>
        I set priorities with product and stayed in reviews and incidents.
        The 52% to 12% change came from the tests engineers wrote, the
        changes they reviewed, and the failures they investigated after
        those standards were in place.
      </p>
    </CaseStudyArticle>
  );
}
