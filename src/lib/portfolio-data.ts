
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
  website?: string;
  pastProject?: boolean;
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

export const contactInvite = {
  eyebrow: "Melbourne, Australia",
  headline: "Let’s talk engineering.",
  supporting:
    "I’m interested in senior engineering and team lead roles where I can design systems and mentor engineers.",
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
const toothNotes = {
  value: "≈4 hours",
  label: "Saved per week for one clinician",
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
    label: "Of a 60-hour-a-week costing workflow automated, ensuring margins flow",
  },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "fcx-mcp",
    article: { path: "/work/fcx-mcp/", label: "Read the FCX MCP case study" },
    category: "Applied AI",
    title: "FCX MCP and LLM gateway",
    summary:
      "I designed and built FCX MCP, an MCP server for FreightCyber’s transport platform, and the LLM gateway behind it. About 50 people use it.",
    impact: "~50",
    impactLabel: "people using FCX MCP",
    description:
      "FCX MCP is an MCP server built with FastMCP for FreightCyber’s transport platform, FCX. I also built the LLM gateway behind it. I work directly with transport operators, talk through their problems and build AI workflows around them, FCX MCP included.",
    outcomes: [
      "About 50 people use FCX MCP",
      "The LLM gateway sits behind the MCP server",
      "AI workflows are shaped by conversations with transport operators",
    ],
    technologies: ["FastMCP", "MCP", "LLM gateway", "FCX"],
    signal: ["Listen", "Design", "Build", "Serve"],
  },
  {
    id: "driver-assignment",
    article: { path: "/work/driver-assignment/", label: "Read the driver assignment case study" },
    category: "Applied AI",
    title: "Agentic driver assignment",
    summary:
      "I built a production agentic service where the LLM makes or triggers assignment decisions, supported by scoring rules, automated tests and Amazon Bedrock explanations.",
    impact: "Agentic",
    impactLabel: "LLM-led assignment decisions",
    description:
      "In production, the LLM makes or triggers driver assignment decisions. Scoring rules and automated tests support those decisions, and Amazon Bedrock explains them to dispatchers.",
    outcomes: [
      "Assignment decisions are made or triggered by the LLM",
      "Scoring rules can be checked with automated tests",
      "Dispatchers can review Bedrock explanations alongside the decision",
    ],
    technologies: ["Amazon Bedrock", "TypeScript", "Automated testing", "Agentic systems"],
    signal: ["Score", "Decide", "Explain", "Assign"],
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
      "I strengthened testing, review practices, deployment discipline and root-cause analysis, and improved visibility with OpenTelemetry, Grafana, Prometheus and CloudWatch. In parallel I led a brownfield AWS migration to Terraform and moved workloads from predominantly Lambda toward ECS/Fargate.",
    outcomes: [
      "Engineering standards that scale beyond individual contributors",
      "Repeatable AWS infrastructure and stronger operational ownership",
      "Faster diagnosis across distributed services and integrations",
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
      `${invoicing.context} The outbox timing measures job initiation. Processing runs in the background. The related MYOB integration uses coordinated sequencing, targeted retries, database fallbacks and token-refresh locking.`,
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
      "I reworked how vehicle updates reach dispatchers over WebSockets so the live map and trip history agree.",
    impact: "WebSockets",
    impactLabel: "push vehicle updates to dispatchers",
    description:
      "I reworked the update path so dispatchers could follow vehicle movement and refer back to a consistent history.",
    outcomes: [
      "Operators see meaningful movement as it happens",
      "Live and historical views stay aligned",
      "The update path is easier to observe and debug",
    ],
    technologies: ["WebSockets", "TypeScript", "AWS", "Redis", "PostgreSQL"],
    signal: ["Vehicle", "Ingest", "State", "Dispatch"],
  },
  {
    id: "toothnotes",
    category: "Independent product",
    title: "ToothNotes",
    summary:
      "To cut the time a clinician spent on paperwork, I built ToothNotes with Amazon Bedrock. It turns consultation details into clinical notes they can edit.",
    impact: toothNotes.value,
    impactLabel: toothNotes.label,
    description:
      "ToothNotes turns consultation information into editable clinical notes. I owned the path from problem discovery and product design through AWS architecture, Amazon Bedrock and production use.",
    outcomes: [
      "Consultation details become a draft for review",
      "Editable output keeps the clinician in control",
      "Taken independently from idea to production",
    ],
    technologies: ["Amazon Bedrock", "AWS", "Python", "TypeScript", "Product discovery"],
    signal: ["Consult", "Structure", "Review", "Record"],
  },
  {
    id: "club-fundraiser",
    category: "Independent product",
    title: "Club Fundraiser",
    summary:
      "Past project for my local club. I built a platform where clubs can launch campaigns, collect payments and email supporters without a custom website. It has been taken down on purpose.",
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
      "Translate operator needs into technical decisions, review designs and mentor engineers.",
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

export const careerEntries: CareerEntry[] = [
  {
    period: "Jan 2026 — now",
    role: "Engineering Team Lead",
    organisation: "FreightCyber · Melbourne",
    description:
      "I set technical direction for FreightCyber’s transport platform, hire engineers and mentor them across web, mobile and backend.",
  },
  {
    period: "Apr 2025 — Jan 2026",
    role: "Full Stack Engineer",
    organisation: "FreightCyber · Melbourne",
    description:
      "I built the MYOB integration and live vehicle tracking.",
  },
  {
    period: "Oct 2024 — Mar 2025",
    role: "Travel / relocation",
    organisation: "Ireland → Melbourne",
  },
  {
    period: "Jul 2023 — Oct 2024",
    role: "Postgraduate Researcher",
    organisation: "University College Cork",
    description:
      "I built 3D EEG visualisations in Unity with the Embedded Systems Research Group.",
  },
  {
    period: "Summer 2023",
    role: "R&D Engineering Intern",
    organisation: "Liebherr Ireland",
    description:
      "I worked on GPS positioning and condition monitoring for networked embedded systems.",
  },
];
