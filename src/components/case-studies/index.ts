export const caseStudyArticles = {
  "fcx-mcp": {
    title: "FCX MCP for FreightCyber reports and costings",
    summary:
      "Transport operators already had the reports. What they lacked was a safe way to ask for them in ChatGPT, Claude, Cursor or Codex. As their primary technical point of contact, I scoped that problem in discovery and designed FCX MCP so an assistant can fetch those reports for the signed-in organisation only.",
  },
  "driver-assignment": {
    title: "Scoring driver assignment, then explaining the result",
    summary:
      "Dispatchers needed a ranked driver for a job, and a reason they could inspect. After discovery with those operators, I scoped the problem into a production AI workflow: a scoring service that ranks eligible drivers with deterministic rules, tests those rules, and uses Amazon Bedrock only to explain the top result. A dispatcher still approves the assignment.",
  },
  reliability: {
    title: "How we reduced the time our team spent on bugs",
    summary:
      "At FreightCyber, bug work took up 52% of our engineering time. Within six months that share had fallen to 12%. As technical lead, I focused on how we caught problems before release and how we investigated the ones that reached production.",
  },
  invoicing: {
    title: "How we moved invoice batches into background jobs",
    summary:
      "At FreightCyber, submitting a batch of roughly 100 invoices could take about 15 minutes. I redesigned submission around a PostgreSQL outbox so each invoice could be processed and retried independently.",
  },
  "fleet-tracking": {
    title: "Keeping the live fleet map in sync with vehicle history",
    summary:
      "A dispatcher watching a truck arrive at a depot should see the same sequence of movements when they check its history later. At FreightCyber, I reworked the tracking system to deliver faster updates while keeping those two views consistent.",
  },
  costing: {
    title: "Taking a 60-hour costing week off spreadsheets",
    summary:
      "Completed jobs still needed rounding, checking and margin review before finance could trust the numbers. I automated 95% of that 60-hour-a-week costing workflow—improving margins and ensuring they flow—so clerks could spend their time on exceptions.",
  },
} as const;

export type CaseStudySlug = keyof typeof caseStudyArticles;

export function isCaseStudySlug(value: string): value is CaseStudySlug {
  return value in caseStudyArticles;
}

export function articleSlugFromPath(pathname: string): CaseStudySlug | null {
  const match = pathname.match(/\/work\/([^/]+)\/?$/);
  return match && isCaseStudySlug(match[1]) ? match[1] : null;
}

export function loadCaseStudyArticle(slug: CaseStudySlug) {
  switch (slug) {
    case "fcx-mcp":
      return import("./fcx-mcp");
    case "driver-assignment":
      return import("./driver-assignment");
    case "reliability":
      return import("./reliability");
    case "invoicing":
      return import("./invoicing");
    case "fleet-tracking":
      return import("./fleet-tracking");
    case "costing":
      return import("./costing");
  }
}
