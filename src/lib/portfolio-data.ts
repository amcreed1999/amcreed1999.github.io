
export interface CaseStudy {
  id: string;
  category: "Production" | "Applied AI" | "Independent product";
  title: string;
  summary: string;
  impact: string;
  impactLabel: string;
  secondaryImpact?: {
    value: string;
    label: string;
  };
  description: string;
  outcomes: string[];
  technologies: string[];
  image?: string;
  imageAlt?: string;
  /** When true, show as an iOS-style app icon instead of a screenshot. */
  appIcon?: boolean;
  /**
   * How the app icon shape is provided.
   * - `css` (default): opaque square; CSS applies the squircle radius.
   * - `alpha`: asset already has transparent squircle corners — skip CSS radius
   *   and use drop-shadow so elevation follows the alpha mask.
   */
  appIconMask?: "css" | "alpha";
  website?: string;
  pastProject?: boolean;
  openSource?: boolean;
  article?: { path: string; label: string };
  signal: string[];
}

export interface CapabilityStage {
  index: string;
  title: string;
  description: string;
  tools: string[];
}

export interface CareerEntry {
  period: string;
  role: string;
  organisation: string;
  description?: string;
}

export interface EngineeringRoot {
  title: string;
  context: string;
  description: string;
  href?: string;
  linkLabel?: string;
}

export interface CourseBadge {
  title: string;
  issuer: string;
  image: string;
  href: string;
}

export interface SideApp {
  id: "evalgate" | "appblocker" | "gomall";
  title: string;
  label: string;
  summary: string;
  description: string;
  status?: string;
  technologies: string[];
  href: string;
  linkLabel: string;
  image?: string;
  imageAlt?: string;
  /** When true, show as an iOS-style app icon instead of a screenshot/demo. */
  appIcon?: boolean;
}

export const contactInvite = {
  eyebrow: "Melbourne, Australia",
  headline: "Let’s talk engineering.",
  supporting:
    "I’m interested in conversations about software, full-stack, AI and forward deployed engineering roles, as well as technical leadership.",
  stubId: "AC/CTA.01",
};

const invoicing = {
  value: "1,000+",
  label: "Invoice jobs initiated in under six seconds",
  context: "The previous synchronous workflow took about 15 minutes for roughly 100 invoices.",
};
const myob = {
  value: "≈A$2M",
  label: "In monthly invoices on the system I built",
};
const fundraising = {
  value: "€100k+",
  label: "In payments processed for community clubs",
};

export const impactMetrics = [
  myob,
  { value: "52% → 12%", label: "Engineering time spent on bugs over six months" },
  { ...invoicing, label: "Invoice jobs queued in under six seconds via a transactional outbox" },
  {
    value: "95%",
    label:
      "Of a 60-hour-a-week costing workflow automated, improving margins and ensuring they flow",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "fcx-mcp",
    article: { path: "/work/fcx-mcp/", label: "Read the FCX MCP case study" },
    category: "Applied AI",
    title: "FCX MCP",
    summary:
      "Working discovery with transport operators, I designed FCX MCP and the LLM gateway behind it so an assistant can fetch FreightCyber reports without a wider login than the signed-in operator.",
    impact: "Auth0",
    impactLabel: "sign-in as the operator",
    description:
      "I scoped the operator problem into a production MCP workflow with FastMCP: the assistant signs in as the operator, stays inside that organisation, and reaches the approved report and search tools.",
    outcomes: [
      "Sign-in uses the operator’s existing FreightCyber account",
      "Each tool call exchanges that token for a FreightCyber API token",
      "Tools stay inside the caller’s organisation and permissions",
    ],
    technologies: ["FastMCP", "MCP", "Auth0", "FCX"],
    signal: ["Sign in", "Scope", "Query", "Report"],
  },
  {
    id: "driver-assignment",
    article: { path: "/work/driver-assignment/", label: "Read the driver assignment case study" },
    category: "Applied AI",
    title: "Driver assignment scoring",
    summary:
      "After discovery with dispatchers, I split driver assignment into three parts: rules rank the drivers, a model explains the top result, and a dispatcher approves the assignment.",
    impact: "Rules + AI",
    impactLabel: "ranking, explanation and approval",
    description:
      "I turned the dispatch problem into a production AI workflow: ranking stays deterministic, Bedrock explains the winner, and a dispatcher approves the assignment.",
    outcomes: [
      "Scoring rules can be tested before release",
      "Bedrock explains the top-ranked driver without changing the rank",
      "A dispatcher approves or rejects the proposal before assignment",
    ],
    technologies: ["Amazon Bedrock", "Python", "Automated testing", "Decision systems"],
    signal: ["Score", "Rank", "Explain", "Approve"],
  },
  {
    id: "platform-reliability",
    article: { path: "/work/reliability/", label: "Read the leadership case study" },
    category: "Production",
    title: "Engineering reliability",
    summary:
      "I led changes to testing, code reviews and incident follow-up. Over six months, the share of engineering time spent on bugs fell from 52% to 12%.",
    impact: "Terraform",
    impactLabel: "infrastructure defined as code",
    description:
      "I strengthened testing, review practices, deployment discipline and root-cause analysis, and improved visibility with OpenTelemetry, Grafana, Prometheus and CloudWatch. In parallel I led a brownfield AWS migration to Terraform and moved workloads from predominantly Lambda toward ECS/Fargate. Converting to Terraform made clear what was running, and monthly AWS spend fell from A$10,123 in August 2026 to A$4,020 in December 2026.",
    outcomes: [
      "Engineering standards that scale beyond individual contributors",
      "Repeatable AWS infrastructure and stronger operational ownership",
      "Faster diagnosis across distributed services and integrations",
      "Monthly AWS spend reduced from A$10,123 in August to A$4,020 in December after the Terraform conversion",
    ],
    technologies: [
      "AWS",
      "ECS/Fargate",
      "Terraform",
      "OpenTelemetry",
      "Grafana",
      "Prometheus",
      "CloudWatch",
    ],
    signal: ["Observe", "Diagnose", "Standardise", "Improve"],
  },
  {
    id: "financial-workflows",
    article: { path: "/work/invoicing/", label: "Read the invoicing walkthrough" },
    category: "Production",
    title: "Invoicing at scale",
    summary:
      "I used a PostgreSQL outbox to queue 1,000+ invoice jobs in under six seconds. Workers retry failed jobs individually.",
    impact: invoicing.value,
    impactLabel: invoicing.label,
    secondaryImpact: myob,
    description:
      `${invoicing.context} Processing, retries and the related MYOB work continue in the background.`,
    outcomes: [
      "The request returns while invoice processing continues",
      "Individual jobs can retry independently",
      "Reconciliation helps identify invoices that need follow-up",
    ],
    technologies: [
      "TypeScript",
      "PostgreSQL",
      "SQS",
      "Outbox pattern",
      "MYOB",
      "Automated testing",
    ],
    signal: ["Commit", "Queue", "Process", "Reconcile"],
  },
  {
    id: "real-time-tracking",
    article: { path: "/work/fleet-tracking/", label: "Read the fleet tracking case study" },
    category: "Production",
    title: "Live fleet tracking",
    summary:
      "I reworked fleet tracking so the live map and trip history describe the same journey, even when vehicle reports arrive late.",
    impact: "<1s",
    impactLabel: "WebSocket update latency, down from 30 seconds",
    description:
      "Each position is stored as an event. History keeps the full sequence. The live marker follows the newest accepted point.",
    outcomes: [
      "Live updates reach the dispatcher in under a second",
      "Late points stay in the stored history",
      "The live marker follows the newest accepted point",
    ],
    technologies: ["WebSockets", "DynamoDB", "TypeScript", "AWS", "PostgreSQL"],
    signal: ["Vehicle", "Ingest", "State", "Dispatch"],
  },
  {
    id: "costing",
    article: { path: "/work/costing/", label: "Read the costing case study" },
    category: "Production",
    title: "Automated costing",
    summary:
      "I automated 95% of a 60-hour-a-week costing workflow—improving margins and ensuring they flow—so completed jobs could be rounded, checked and rolled into margin reporting without rebuilding the week in spreadsheets.",
    impact: "95%",
    impactLabel:
      "Of a 60-hour-a-week costing workflow automated, improving margins and ensuring they flow",
    description:
      "Job completion starts costing prep. The system rounds times and flags conflicts. Clerks approve the prepared costs. Margin reporting then uses those completed-job costs, improving margins and ensuring they flow.",
    outcomes: [
      "Completed jobs enter costing without a manual rebuild",
      "Clerks spend their time on flagged exceptions",
      "Margin reporting uses the same completed-job costs, improving margins and ensuring they flow",
    ],
    technologies: ["Python", "PostgreSQL", "SQS", "AWS", "Cost review"],
    signal: ["Complete", "Round", "Review", "Margin"],
  },
  {
    id: "toothnotes",
    category: "Independent product",
    title: "ToothNotes",
    summary:
      "To cut the time a clinician spent on paperwork, I taught myself the stack and built ToothNotes with Amazon Bedrock. It turns consultation details into clinical notes they can edit.",
    impact: "Bedrock",
    impactLabel: "editable clinical notes",
    description:
      "ToothNotes turns consultation information into editable clinical notes. I owned the path from problem discovery and product design through AWS architecture, Amazon Bedrock and production use—another case of picking up new technology and shipping it.",
    outcomes: [
      "Consultation details become a draft for review",
      "Editable output keeps the clinician in control",
      "Taken independently from idea to production",
    ],
    technologies: ["Amazon Bedrock", "AWS", "Python", "TypeScript", "Product discovery"],
    image: "/Images/Projects/ToothNotes_AppIcon.png",
    imageAlt: "ToothNotes app icon — three diagonal note bars on a light squircle",
    appIcon: true,
    appIconMask: "alpha",
    signal: ["Consult", "Structure", "Review", "Record"],
  },
  {
    id: "club-fundraiser",
    category: "Independent product",
    title: "Club Fundraiser",
    summary:
      "Past project for my local club. I built a platform where clubs can launch campaigns, collect payments and email supporters without a custom website.",
    impact: fundraising.value,
    impactLabel: fundraising.label,
    description:
      "Campaign pages, payments, email and administration in one flow. It started as a practical fix for my own community and became something other clubs could reuse.",
    outcomes: [
      "Clubs can configure a fundraiser without a rebuild",
      "Organisers manage payments and campaign emails in one place",
    ],
    technologies: ["Next.js", "TypeScript", "Stripe", "Firebase", "Vercel", "Mailgun"],
    image: "/Images/Projects/Club_Fundraiser.png",
    imageAlt: "Club Fundraiser platform homepage",
    pastProject: true,
    signal: ["Campaign", "Payment", "Notify", "Report"],
  },
];

export const capabilityStages: CapabilityStage[] = [
  {
    index: "01",
    title: "Architecture and backend",
    description:
      "Design APIs, queues and integrations so individual failures can be retried independently.",
    tools: [
      "TypeScript",
      "Python",
      "PostgreSQL",
      "REST APIs",
      "WebSockets",
      "SQS",
      "Amazon Bedrock",
    ],
  },
  {
    index: "02",
    title: "Platform and reliability",
    description:
      "AWS infrastructure and production services built to be observable, repeatable and safe to change.",
    tools: ["AWS", "ECS/Fargate", "Lambda", "Terraform", "CI/CD", "OpenTelemetry", "Grafana"],
  },
  {
    index: "03",
    title: "Leadership and delivery",
    description:
      "Own discovery with transport operators, turn operational problems into technical decisions, and stay with customers through delivery and adoption while mentoring engineers.",
    tools: [
      "Architecture",
      "Mentoring",
      "Code review",
      "Incident response",
      "Product discovery",
      "Engineering standards",
    ],
  },
];

export const engineeringRoots: EngineeringRoot[] = [
  {
    title: "M2EEG-VR",
    context: "First author · Sensors · 2026",
    description:
      "We explored how combining EEG visuals and sound in virtual reality could help clinicians detect neonatal seizures.",
    href: "https://doi.org/10.3390/s26134167",
    linkLabel: "DOI 10.3390/s26134167",
  },
  {
    title: "Remote environmental monitoring",
    context: "Undergraduate project · Peatland IoT",
    description:
      "I connected peatland sensors to AWS using LoRa and an edge gateway.",
  },
];

export const courseBadges: CourseBadge[] = [
  {
    title: "Model Context Protocol: Advanced topics",
    issuer: "Claude Academy",
    image: "/Images/badges/claude-mcp-advanced.png",
    href: "https://academy.claude.com/verify/d17d5cbd7dd1070409551379ff17b3c4",
  },
  {
    title: "Introduction to Model Context Protocol",
    issuer: "Claude Academy",
    image: "/Images/badges/claude-mcp-intro.png",
    href: "https://academy.claude.com/verify/a15a8d42533f4e0359aaeec1c629f15f",
  },
  {
    title: "Introduction to evals",
    issuer: "Claude Academy",
    image: "/Images/badges/claude-evals.png",
    href: "https://academy.claude.com/verify/853f3ffa327d7166247af0b4792c68d5",
  },
  {
    title: "AI Agents Fundamentals",
    issuer: "Hugging Face",
    image: "/Images/badges/hf-agents.png",
    href: "https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/amcreed99/2025-04-12.png",
  },
  {
    title: "Machine Learning Specialisation",
    issuer: "Stanford Online · DeepLearning.AI",
    image: "/Images/badges/ml-specialisation.jpeg",
    href: "https://www.coursera.org/account/accomplishments/specialization/I5X9KLCLHIZ8",
  },
];

export const sideApps: SideApp[] = [
  {
    id: "evalgate",
    title: "evalgate",
    label: "EVALGATE",
    summary:
      "Open-source Python CLI for CI regression gating of MCP servers, tool-using agents and LLM prompts.",
    description:
      "Declarative YAML suites score tool-call accuracy, output quality (regex and LLM judge), latency and token cost, then diff every run against a git-committed baseline and fail CI on regressions. Runs live against Anthropic and OpenAI.",
    status: "Release v0.1.0",
    technologies: ["Python", "MCP", "LLM evals", "CI"],
    href: "https://github.com/amcreed1999/evalgate",
    linkLabel: "View on GitHub",
    image: "/Images/Projects/evalgate-demo.gif",
    imageAlt: "evalgate terminal demo running a Support Desk suite against a committed baseline",
  },
  {
    id: "appblocker",
    title: "AppBlocker",
    label: "APPBLOCKER",
    summary:
      "Free, open-source, offline scheduled app and website blocker for iPhone and Mac.",
    description:
      "Recurring weekly block windows using Apple’s Screen Time APIs (FamilyControls, ManagedSettings, DeviceActivity) on iPhone and a menu bar app on Mac. No account, backend or analytics.",
    technologies: ["Swift", "SwiftUI", "iOS", "macOS"],
    href: "https://github.com/amcreed1999/AppBlocker",
    linkLabel: "View on GitHub",
  },
  {
    id: "gomall",
    title: "GoMall",
    label: "GOMALL",
    summary:
      "Open-source iPhone and Apple Watch conversation coach that helps you notice fast speaking pace and long monologues.",
    description:
      "Discreet Watch haptics coach pace and monologue length while you talk. Processing is fully on-device—no backend, account or cloud inference.",
    technologies: ["Swift", "iOS", "watchOS", "on-device speech"],
    href: "https://github.com/amcreed1999/GoMall",
    linkLabel: "View on GitHub",
    image: "/Images/Projects/GoMall_AppIcon.png",
    imageAlt: "GoMall app icon — speech pebble with Morse-like pacing marks",
    appIcon: true,
  },
];

export const careerEntries: CareerEntry[] = [
  {
    period: "Jan 2026 — now",
    role: "Technical Lead",
    organisation: "FreightCyber · Melbourne",
    description:
      "I set technical direction for FreightCyber’s transport platform, hire and mentor engineers across web, mobile and backend, and serve as the primary technical point of contact for transport operators—from discovery through production AI workflows, rollout and adoption.",
  },
  {
    period: "Apr 2025 — Jan 2026",
    role: "Full Stack Developer",
    organisation: "FreightCyber · Melbourne",
    description:
      "I built invoicing, live vehicle tracking and the MYOB integration, working directly with operators on the operational problems those systems solve.",
  },
  {
    period: "Jul 2023 — Oct 2024",
    role: "Postgraduate Researcher",
    organisation: "University College Cork",
    description:
      "I built 3D EEG visualisations in Unity with the Embedded Systems Research Group—the electrical engineering and research foundation I taught myself software engineering from.",
  },
  {
    period: "Summer 2023",
    role: "R&D Engineering Intern",
    organisation: "Liebherr Ireland",
    description:
      "I worked on GPS positioning and condition monitoring for networked embedded systems.",
  },
];
