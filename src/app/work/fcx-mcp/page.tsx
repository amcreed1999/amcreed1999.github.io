import type { Metadata } from "next";
import CaseStudyArticle, { CaseStudyFlow } from "@/components/CaseStudyArticle";

const title = "FCX MCP and the LLM gateway for FreightCyber operators";
const summary =
  "I designed and built FCX MCP, an MCP server made with FastMCP for FreightCyber’s transport platform, FCX, and the LLM gateway behind it. About 50 people use it.";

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
      <h2>What I built</h2>
      <p>
        FCX MCP is an MCP server for FreightCyber’s transport platform.
        I built it with FastMCP, and I built the LLM gateway that sits
        behind it. Together they support AI workflows inside FCX.
      </p>

      <h2>Who uses it</h2>
      <p>
        About 50 people use FCX MCP. That is enough to treat it as
        something people rely on in their work, not a lab prototype.
      </p>
      <CaseStudyFlow
        caption="From an operator conversation to adoption"
        steps={[
          ["Listen", "Talk with transport operators about the problems they hit."],
          ["Design", "Shape an AI workflow around those problems."],
          ["Serve", "Expose the workflow through FCX MCP and the LLM gateway."],
          ["Adopt", "Operators use it in their work on FCX."],
        ]}
      />

      <h2>Working with operators</h2>
      <p>
        I work directly with transport operators, FreightCyber’s customers.
        I talk with them about their problems and build AI workflows around
        them. FCX MCP grew out of that loop rather than from a generic
        assistant bolted onto the platform.
      </p>
    </CaseStudyArticle>
  );
}
