export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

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
  description: string;
}

export interface EngineeringRoot {
  title: string;
  context: string;
  description: string;
  href?: string;
  linkLabel?: string;
}

export const personalArc =
  "I moved from postgraduate research and industrial R&D in Ireland to building transport software at FreightCyber in Melbourne.";

export const contactInvite = {
  eyebrow: "Open for the right problem",
  headline: "Talk to me about engineering lead roles",
  supporting:
    "I’m interested in teams where the lead stays involved in architecture, code reviews and incident response.",
  stubId: "AC/CTA.01",
};

const invoicing = {
  value: "1,000+",
  label: "Invoice jobs initiated in under six seconds",
  context: "The previous synchronous workflow took about 15 minutes for roughly 100 invoices.",
};
const myob = {
  value: "≈A$2M",
  label: "In customer invoices processed each month by the MYOB integration",
};
const toothNotes = {
  value: "≈4 hours",
  label: "Saved per week for one clinician",
};
const fundraising = {
  value: "€100k+",
  label: "In payments processed for community clubs",
};

export const impactMetrics: ImpactMetric[] = [
  invoicing,
  { ...myob, context: "The integration coordinates sequencing and targeted retries." },
  { ...toothNotes, context: "ToothNotes drafts editable dental notes for review." },
  { ...fundraising, context: "Club Fundraiser gives clubs reusable campaign pages and payment tools." },
];

export const caseStudies: CaseStudy[] = [
  {
    id: "platform-reliability",
    article: { path: "/work/reliability/", label: "Read the leadership case study" },
    category: "Production",
    title: "Repeatable AWS deployments and better incident visibility",
    summary:
      "Led the move to Terraform and mentored engineers through infrastructure reviews, testing and incident follow-up at FreightCyber.",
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
    title: "Queued invoice batches with per-job retries",
    summary:
      "Designed a PostgreSQL outbox and queue-backed workers so invoice submission can finish while individual jobs process and retry independently.",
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
    title: "Live vehicle updates aligned with fleet history",
    summary:
      "Reworked FreightCyber's vehicle tracking path to keep live and historical state consistent without making operators wait.",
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
    category: "Applied AI",
    title: "Editable dental notes from consultations",
    summary:
      "Designed and shipped ToothNotes, an AI-assisted dental documentation product shaped by feedback from a real clinician.",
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
    id: "driver-assignment",
    category: "Applied AI",
    title: "Driver assignments scored by operational rules",
    summary:
      "Built a production workflow that scores driver assignments and shows dispatchers the reasoning.",
    impact: "Rules + AI",
    impactLabel: "scoring and explanation",
    description:
      "Operational rules calculate the score, and automated tests verify the scoring. Amazon Bedrock explains the result to dispatchers.",
    outcomes: [
      "Scoring rules can be tested before release",
      "Dispatchers can review the rationale alongside the score",
    ],
    technologies: ["Amazon Bedrock", "TypeScript", "Automated testing", "Decision systems"],
    signal: ["Score", "Test", "Explain", "Assign"],
  },
  {
    id: "club-fundraiser",
    category: "Independent product",
    title: "Reusable fundraising campaigns for community clubs",
    summary:
      "A configurable fundraising platform that grew from a local-club need into a reusable product.",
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
    website: "https://www.club-fundraiser.com",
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
    context: "Sensors · MEngSc · University College Cork",
    description:
      "First-author peer-reviewed paper on multi-modal EEG visualisation and AI-assisted sonification in VR for neonatal seizure detection — Unity, C#, Python and OpenXR.",
    href: "https://doi.org/10.3390/s26134167",
    linkLabel: "Sensors · DOI",
  },
  {
    title: "Remote environmental monitoring",
    context: "Undergraduate project · Peatland IoT",
    description:
      "Connected remote sensing equipment to AWS through LoRa and an edge gateway. Context for how I think about distributed systems — not my current role.",
  },
  {
    title: "Industrial R&D",
    context: "Liebherr · GPS and condition monitoring",
    description:
      "GPS positioning and condition-monitoring work in Python, C/C++ and networked embedded systems before moving fully into production software.",
  },
];

export const careerEntries: CareerEntry[] = [
  {
    period: "Jan 2026 — now",
    role: "Engineering Team Lead",
    organisation: "FreightCyber · Melbourne",
    description:
      "Hire and mentor engineers across web, mobile and backend. Set technical direction for FCX, FreightCyber’s software for Australian transport and logistics.",
  },
  {
    period: "Apr 2025 — Jan 2026",
    role: "Full Stack Engineer",
    organisation: "FreightCyber · Melbourne",
    description:
      "Built invoicing, MYOB integration and live vehicle tracking for Australian transport operators.",
  },
  {
    period: "Oct 2024 — Mar 2025",
    role: "Travel / relocation",
    organisation: "Ireland → Melbourne",
    description:
      "Career break travelling while relocating from Ireland to Melbourne.",
  },
  {
    period: "Jul 2023 — Oct 2024",
    role: "Postgraduate Researcher",
    organisation: "University College Cork",
    description:
      "Clinician-focused 3D EEG visualisation in Unity, C#, Python and OpenXR with the Embedded Systems Research Group — published as first author in Sensors (M2EEG-VR).",
  },
  {
    period: "Summer 2023",
    role: "R&D Engineering Intern",
    organisation: "Liebherr Ireland",
    description:
      "GPS positioning, condition monitoring, software and networked embedded systems.",
  },
];
