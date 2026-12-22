import type { Metadata } from "next";
import AwsDiagram from "@/components/AwsDiagram";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "A controlled path from an assistant to FreightCyber reports";
const summary =
  "Operators already had the reports. I designed FCX MCP so an assistant can fetch them as the signed-in operator, inside that organisation. About 50 people use it.";

export const metadata: Metadata = {
  title: `${title} · Adam Creed`,
  description: summary,
  alternates: { canonical: "/work/fcx-mcp/" },
  openGraph: { type: "article", title, description: summary, url: "/work/fcx-mcp/" },
  twitter: { card: "summary", title, description: summary },
};

export default function FcxMcpCaseStudy() {
  return (
    <CaseStudyArticle title={title} summary={summary}>
      <h2>The system problem</h2>
      <p>
        FreightCyber already held the jobs, invoices, cost reviews and margin
        reports. Operators still had to open the right screen and export the
        answer. An assistant could make that faster by running as the
        signed-in operator, inside the same organisation and permissions.
      </p>

      <h2>The architecture</h2>
      <p>
        I built a remote MCP server in front of the existing FreightCyber
        APIs. The operator signs in through Auth0. Auth0 issues a subject
        token for the MCP server. Each tool call then exchanges that token
        on behalf of the operator for an API token, and only that API token
        is sent to FreightCyber. The assistant can ask for reports, search
        jobs and invoices, and look up fleet or compliance data.
      </p>
      <AwsDiagram
        caption="Auth0 sign-in and on-behalf-of exchange for an MCP request"
        chart={`flowchart TB
  client@{ img: "/Images/diagrams/modelcontextprotocol.svg", label: "MCP client<br/>ChatGPT, Claude, Cursor or Codex", pos: "b", h: 40, constraint: "on" }
  alb@{ img: "/Images/diagrams/alb.svg", label: "Application Load Balancer<br/>HTTPS entry for mcp.fcxapp.com", pos: "b", h: 40, constraint: "on" }
  ecs@{ img: "/Images/diagrams/ecs.svg", label: "Amazon ECS<br/>FastMCP FreightCyber Reports", pos: "b", h: 40, constraint: "on" }
  auth0login@{ img: "/Images/diagrams/auth0.svg", label: "Auth0<br/>OAuth proxy issues an MCP subject token", pos: "b", h: 40, constraint: "on" }
  ddb@{ img: "/Images/diagrams/dynamodb.svg", label: "Amazon DynamoDB<br/>Fernet-encrypted OAuth sessions", pos: "b", h: 40, constraint: "on" }
  obo@{ img: "/Images/diagrams/auth0.svg", label: "Auth0<br/>RFC 8693 exchange to the FCX API audience", pos: "b", h: 40, constraint: "on" }
  api@{ img: "/Images/diagrams/apigateway.svg", label: "API Gateway<br/>apis-v2 with the exchanged API token", pos: "b", h: 40, constraint: "on" }
  aurora@{ img: "/Images/diagrams/aurora.svg", label: "Amazon Aurora<br/>Operational PostgreSQL", pos: "b", h: 40, constraint: "on" }
  client --> alb --> ecs --> auth0login
  auth0login --> ddb
  auth0login --> obo --> api --> aurora`}
      />
      <CaseStudyFlow
        caption="The control path"
        steps={[
          ["Identity", "The operator signs in with their FreightCyber account."],
          ["Scope", "Every tool call stays bound to that user and organisation."],
          ["Access", "The assistant reaches the approved report and search tools."],
          ["Result", "The answer is the same data the operator could already see."],
        ]}
      />

      <h2>Scoped to the operator</h2>
      <p>
        The assistant retrieves and summarises FreightCyber reports. Cost
        approval, payroll export and job changes stay in the product
        workflows operators already use. Sign-in, tenant scope and
        permission gates run on every call.
      </p>

      <h2>How the boundary is held</h2>
      <p>
        The release check is automated. Tests cover sign-in, tenant scope,
        the allowed API paths, and the permission gates, so each release
        keeps the same operator-scoped access.
      </p>

      <h2>What changed</h2>
      <p>
        About 50 people use the system. Operators can ask for the reports
        they already trusted, from the assistant they already use.
      </p>
    </CaseStudyArticle>
  );
}
