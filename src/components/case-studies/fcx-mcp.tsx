import AwsDiagram from "@/components/AwsDiagram";
import { CaseStudyFlow } from "@/components/CaseStudyFlow";

export const title = "FCX MCP for FreightCyber reports and costings";
export const summary =
  "Transport operators already had the reports. What they lacked was a safe way to ask for them in ChatGPT, Claude, Cursor or Codex. As their primary technical point of contact, I scoped that problem in discovery and designed FCX MCP so an assistant can fetch those reports for the signed-in organisation only.";

export default function FcxMcpArticle() {
  return (
    <>
      <h2>The operator problem</h2>
      <p>
        Dispatch, finance and operations staff already used FreightCyber for
        jobs, invoices, cost review and margin reports. Getting an answer still
        meant opening the right screen, setting the date range and exporting
        the result. Working discovery directly with those operators, I scoped
        the gap into a production AI workflow and built FCX MCP so they could
        ask that question in an assistant they already use, without giving the
        assistant a broader login than the person sitting in front of it.
      </p>

      <h2>What I built</h2>
      <p>
        FCX MCP is a remote Model Context Protocol server built with FastMCP—a
        stack I picked up and shipped into production for this workflow. After
        the operator adds it to a supported assistant and signs in with their
        FreightCyber account, the assistant can call tools for the BOM
        dashboard, operational and monthly job reports, DIFOT and related
        insights, cost-review queues, margin reporting, job and invoice search,
        fleet and compliance lookups, and a driver’s last known location.
      </p>
      <p>
        I also built the LLM gateway behind that path. The gateway is the
        controlled route from the assistant to those tools. It does not give
        the model a database login, and it does not let the model invent a
        tenant. The operator signs in through Auth0. Auth0 issues a subject
        token for the MCP server. Each tool call then exchanges that token on
        behalf of the operator for an API token, and only that API token is
        sent to FreightCyber.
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
        caption="From an operator question to a scoped report"
        steps={[
          ["Sign in", "The operator authenticates with their FreightCyber account."],
          ["Scope", "The server binds the call to that user and organisation."],
          ["Query", "The assistant calls a report or search tool."],
          ["Report", "The tool returns only data that user can already see."],
        ]}
      />

      <h2>What the model is allowed to do</h2>
      <p>
        Tools are read-oriented. The server refuses customer, driver and
        subcontractor tokens, and it refuses an operations token that is
        missing a tenant or the required read permission. Callers cannot pass
        a tenant id of their own. Date ranges and page sizes are capped so a
        single question cannot pull an unbounded history.
      </p>
      <p>
        Approve, export and similar write paths stay off the tool list. The
        assistant can help someone find a job in cost review. It cannot approve
        that cost.
      </p>

      <h2>How I checked it</h2>
      <p>
        The server has automated tests for sign-in and token exchange, the
        HTTP allowlist, tool annotations, argument validation, paging caps and
        permission gates. Those tests are the release check: a tool that
        starts accepting the wrong caller, or a path that should stay blocked,
        fails before it ships.
      </p>

      <h2>What changed for operators</h2>
      <p>
        The useful outcome is not a new report. It is the same FreightCyber
        report, reached by asking, still limited to the organisation the
        operator already belongs to. I stayed with those operators through
        rollout and adoption so the workflow fit how they already work.
      </p>
    </>
  );
}
