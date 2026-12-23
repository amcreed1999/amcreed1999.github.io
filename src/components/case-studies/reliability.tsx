import AwsDiagram from "@/components/AwsDiagram";
import { CaseStudyFlow } from "@/components/CaseStudyFlow";

export const title = "How we reduced the time our team spent on bugs";
export const summary =
  "At FreightCyber, bug work took up 52% of our engineering time. Within six months that share had fallen to 12%. As technical lead, I focused on how we caught problems before release and how we investigated the ones that reached production.";

export default function ReliabilityArticle() {
  return (
    <>
      <h2>What the numbers tell us</h2>
      <p>
        A single bug in a distributed system can take longer to diagnose than
        several straightforward fixes combined. Counting defects would give
        them equal weight. The figure we tracked was the share of engineering
        time spent on bug work. It fell by 40 percentage points.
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

      <h2>How we followed a failure across services</h2>
      <p>
        An invoice failure can surface several services away from its cause.
        I improved our visibility across those services with OpenTelemetry,
        Grafana, Prometheus and CloudWatch. During incident follow-up, I
        mentored engineers on tracing failures back to their cause and
        identifying which behaviour a regression test should cover.
      </p>
      <CaseStudyFlow
        caption="From a production failure to a regression test"
        steps={[
          ["Trace", "Follow the failed request across services."],
          ["Diagnose", "Identify the conditions that caused the failure."],
          ["Test", "Reproduce those conditions in an automated test."],
          ["Review", "Check the fix against the failure the team observed."],
        ]}
      />

      <h2>Giving reviewers something they can test</h2>
      <p>
        I set technical standards for the team and worked with engineers on
        testing and code review. Driver assignment is one example of how I
        applied that approach. Scoring rules rank eligible drivers, automated
        tests lock those rules, and Amazon Bedrock explains the top result
        without changing the rank. The tested rules gave reviewers a concrete
        question to ask when a rule changed. For the same set of drivers and
        job requirements, which recommendation should change, and why?
      </p>

      <h2>What the platform cost to run</h2>
      <p>
        Monthly AWS spend was A$10,123 in August 2026 and A$4,020 in December
        2026, a 60% reduction. That saving came from converting the platform
        to Terraform, which made clear what was actually running.
      </p>

      <h2>How the team carried it forward</h2>
      <p>
        I led the migration of existing AWS infrastructure to Terraform.
        Expressing infrastructure changes in code gave the team a way to
        review the proposed change before deployment and repeat it across
        environments. Moving an existing platform introduced an extra
        constraint. We had to account for resources already serving
        production traffic.
      </p>
      <p>
        I set priorities with product and stayed involved in reviews and
        incidents. The team put those decisions into practice through the
        tests engineers wrote, the changes they reviewed and the failures
        they investigated. Onboarding and mentoring gave me recurring
        opportunities to explain the reasoning behind those standards.
      </p>
    </>
  );
}
