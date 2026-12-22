import type { Metadata } from "next";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "FCX MCP for FreightCyber reports and costings";
const summary =
  "Transport operators already had the reports. What they lacked was a safe way to ask for them in ChatGPT, Claude, Cursor or Codex. I designed and built FCX MCP so an assistant can fetch those reports for the signed-in organisation only. About 50 people use it.";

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
      <h2>The operator problem</h2>
      <p>
        Dispatch, finance and operations staff already used FreightCyber for
        jobs, invoices, cost review and margin reports. Getting an answer still
        meant opening the right screen, setting the date range and exporting
        the result. I built FCX MCP so they could ask that question in an
        assistant they already use, without giving the assistant a broader
        login than the person sitting in front of it.
      </p>

      <h2>What I built</h2>
      <p>
        FCX MCP is a remote Model Context Protocol server built with FastMCP.
        After the operator adds it to a supported assistant and signs in with
        their FreightCyber account, the assistant can call tools for the BOM
        dashboard, operational and monthly job reports, DIFOT and related
        insights, cost-review queues, margin reporting, job and invoice search,
        fleet and compliance lookups, and a driver’s last known location.
      </p>
      <p>
        I also built the LLM gateway behind that path. The gateway is the
        controlled route from the assistant to those tools. It does not give
        the model a database login, and it does not let the model invent a
        tenant.
      </p>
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
        About 50 people use FCX MCP. The useful outcome is not a new report.
        It is the same FreightCyber report, reached by asking, still limited
        to the organisation the operator already belongs to.
      </p>
    </CaseStudyArticle>
  );
}
