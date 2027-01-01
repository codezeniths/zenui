import type { ColorRole } from "@/types/roles";

export type DataPanelState = "filled" | "loading" | "empty" | "error";

export type ServiceGroup = "Data" | "Compute" | "Delivery" | "Network";

export interface ServiceDefinition {
  id: string;
  name: string;
  shortName: string;
  route: string;
  group: ServiceGroup;
  accent: ColorRole;
  tagline: string;
  summary: string;
  defaultResource: string;
  region: string;
  uptime90d: string;
  latencyLabel: string;
  status: "healthy" | "degraded" | "maintenance";
}

export interface ProjectInfo {
  id: string;
  slug: string;
  name: string;
  org: string;
  region: string;
  regionLabel: string;
  environment: "production" | "staging";
  monthlySpendUsd: number;
  monthlyBudgetUsd: number;
  resourceCount: number;
}

export interface ResourceRecord {
  id: string;
  name: string;
  serviceId: string;
  serviceName: string;
  accent: ColorRole;
  region: string;
  plan: string;
  status: "healthy" | "degraded" | "provisioning";
  primaryMetric: string;
  secondaryMetric: string;
  monthlyCostUsd: number;
  detailRoute?: string;
}

export interface IncidentRecord {
  id: string;
  title: string;
  serviceId: string;
  serviceName: string;
  region: string;
  severity: "minor" | "major" | "resolved";
  status: "monitoring" | "resolved";
  startedAt: string;
  resolvedAt?: string;
  summary: string;
}

export interface DeploymentRecord {
  id: string;
  service: string;
  commit: string;
  branch: string;
  environment: "production" | "staging" | "preview";
  status: "live" | "building" | "rolled-back" | "failed";
  author: string;
  durationSec: number;
  deployedAt: string;
  region: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Engineer" | "Viewer";
  team: string;
  lastActive: string;
  mfaEnabled: boolean;
}

export interface InvoiceRecord {
  id: string;
  period: string;
  issuedAt: string;
  amountUsd: number;
  status: "paid" | "upcoming";
}

export interface ActivityEvent {
  id: string;
  actor: string;
  action: string;
  target: string;
  timeAgo: string;
  serviceId: string;
}

export const ORG = {
  id: "org_northwind",
  name: "Northwind Labs",
  slug: "northwind-labs",
  plan: "Scale",
  planPriceUsd: 199,
  domain: "northwindlabs.example",
  defaultRegion: "ap-south-1",
  defaultRegionLabel: "Mumbai (ap-south-1)",
} as const;

export const PROJECTS: readonly ProjectInfo[] = [
  {
    id: "proj_atlas_prod",
    slug: "atlas-prod",
    name: "atlas-prod",
    org: ORG.name,
    region: "ap-south-1",
    regionLabel: "Mumbai (ap-south-1)",
    environment: "production",
    monthlySpendUsd: 482,
    monthlyBudgetUsd: 750,
    resourceCount: 6,
  },
  {
    id: "proj_atlas_stage",
    slug: "atlas-staging",
    name: "atlas-staging",
    org: ORG.name,
    region: "ap-south-1",
    regionLabel: "Mumbai (ap-south-1)",
    environment: "staging",
    monthlySpendUsd: 94,
    monthlyBudgetUsd: 200,
    resourceCount: 4,
  },
];

export const REGIONS = [
  { id: "ap-south-1", label: "Mumbai", latencyMs: 11 },
  { id: "ap-southeast-1", label: "Singapore", latencyMs: 38 },
  { id: "eu-central-1", label: "Frankfurt", latencyMs: 118 },
  { id: "us-east-1", label: "Virginia", latencyMs: 192 },
  { id: "us-west-2", label: "Oregon", latencyMs: 224 },
] as const;

/** Approved ZenUI COLOR_FAMILIES accents across all 12 infrastructure services. */
export const SERVICES: readonly ServiceDefinition[] = [
  {
    id: "postgres",
    name: "Postgres",
    shortName: "Postgres",
    route: "/postgres",
    group: "Data",
    accent: "info",
    tagline: "Branchable Postgres 17 with pooled connections.",
    summary: "Copy-on-write branches, PITR backups, and PgBouncer built in.",
    defaultResource: "orders-db",
    region: "ap-south-1",
    uptime90d: "99.99%",
    latencyLabel: "2.4 ms",
    status: "healthy",
  },
  {
    id: "redis",
    name: "Redis",
    shortName: "Redis",
    route: "/redis",
    group: "Data",
    accent: "rose",
    tagline: "Sub-millisecond global caching and streams.",
    summary: "Low-latency key-value, sorted sets, and pub/sub across regions.",
    defaultResource: "session-cache",
    region: "ap-south-1",
    uptime90d: "99.98%",
    latencyLabel: "0.42 ms",
    status: "healthy",
  },
  {
    id: "kafka",
    name: "Kafka",
    shortName: "Kafka",
    route: "/kafka",
    group: "Data",
    accent: "violet",
    tagline: "Serverless event streaming without ZooKeeper.",
    summary: "Partitioned topics, schema registry, and zero-ops consumer lag.",
    defaultResource: "order-events",
    region: "ap-south-1",
    uptime90d: "99.97%",
    latencyLabel: "6.8 ms",
    status: "degraded",
  },
  {
    id: "rabbitmq",
    name: "RabbitMQ",
    shortName: "RabbitMQ",
    route: "/rabbitmq",
    group: "Data",
    accent: "orange",
    tagline: "Durable work queues with native retries.",
    summary: "Direct, topic, fanout exchanges, dead-letter policies, and traces.",
    defaultResource: "email-jobs",
    region: "ap-south-1",
    uptime90d: "99.99%",
    latencyLabel: "3.1 ms",
    status: "healthy",
  },
  {
    id: "storage",
    name: "Object Storage",
    shortName: "Storage",
    route: "/storage",
    group: "Data",
    accent: "amber",
    tagline: "S3-compatible buckets with edge CDN caching.",
    summary: "Zero-egress reads, signed URLs, and instant image transforms.",
    defaultResource: "media",
    region: "ap-south-1",
    uptime90d: "100.0%",
    latencyLabel: "19 ms",
    status: "healthy",
  },
  {
    id: "functions",
    name: "Edge Functions",
    shortName: "Functions",
    route: "/functions",
    group: "Compute",
    accent: "cyan",
    tagline: "TypeScript and Rust functions near every user.",
    summary: "Cold starts under 8 ms, cron schedules, and queue triggers.",
    defaultResource: "webhook-ingest",
    region: "global",
    uptime90d: "99.99%",
    latencyLabel: "14 ms",
    status: "healthy",
  },
  {
    id: "containers",
    name: "Containers",
    shortName: "Containers",
    route: "/containers",
    group: "Compute",
    accent: "indigo",
    tagline: "Push a Dockerfile and scale to zero.",
    summary: "Private networking, autoscaling concurrency, and instant rollbacks.",
    defaultResource: "checkout-api",
    region: "ap-south-1",
    uptime90d: "99.99%",
    latencyLabel: "18.4 ms",
    status: "healthy",
  },
  {
    id: "ai",
    name: "Vector & AI",
    shortName: "AI",
    route: "/ai",
    group: "Compute",
    accent: "fuchsia",
    tagline: "Inference endpoints and pgvector search.",
    summary: "Hosted open weights, embeddings pipelines, and token metering.",
    defaultResource: "ranker-embed",
    region: "ap-south-1",
    uptime90d: "99.95%",
    latencyLabel: "142 ms",
    status: "healthy",
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    shortName: "Kubernetes",
    route: "/kubernetes",
    group: "Compute",
    accent: "emerald",
    tagline: "Managed clusters with autoscaling node pools.",
    summary: "Upgraded control planes, Workload Identity, and live cluster maps.",
    defaultResource: "atlas-k8s-01",
    region: "ap-south-1",
    uptime90d: "99.99%",
    latencyLabel: "12 ms",
    status: "healthy",
  },
  {
    id: "terraform",
    name: "Terraform",
    shortName: "Terraform",
    route: "/terraform",
    group: "Delivery",
    accent: "gold",
    tagline: "Remote state, locking, and drift detection.",
    summary: "Git-linked plans with explicit human approval before apply.",
    defaultResource: "prod-core-stack",
    region: "ap-south-1",
    uptime90d: "99.99%",
    latencyLabel: "410 ms",
    status: "healthy",
  },
  {
    id: "delivery",
    name: "Delivery",
    shortName: "Delivery",
    route: "/delivery",
    group: "Delivery",
    accent: "teal",
    tagline: "Build pipelines, registry, and previews.",
    summary: "Signed container builds, vulnerability scans, and one-click promote.",
    defaultResource: "checkout-pipeline",
    region: "ap-south-1",
    uptime90d: "99.98%",
    latencyLabel: "22 s",
    status: "healthy",
  },
  {
    id: "network",
    name: "Network",
    shortName: "Network",
    route: "/network",
    group: "Network",
    accent: "olive",
    tagline: "DNS, TLS, CDN cache, and firewall rules.",
    summary: "Anycast routing, automatic certificates, and regional failover.",
    defaultResource: "northwindlabs.example",
    region: "global",
    uptime90d: "100.0%",
    latencyLabel: "9 ms",
    status: "healthy",
  },
];

export const CORE_RESOURCES: readonly ResourceRecord[] = [
  {
    id: "res_orders_db",
    name: "orders-db",
    serviceId: "postgres",
    serviceName: "Postgres",
    accent: "info",
    region: "ap-south-1",
    plan: "4 vCPU · 16 GB · HA",
    status: "healthy",
    primaryMetric: "148 / 250 conns",
    secondaryMetric: "184 GB / 250 GB",
    monthlyCostUsd: 168,
    detailRoute: "/app/databases/orders-db",
  },
  {
    id: "res_session_cache",
    name: "session-cache",
    serviceId: "redis",
    serviceName: "Redis",
    accent: "rose",
    region: "ap-south-1",
    plan: "8 GB Cluster",
    status: "healthy",
    primaryMetric: "99.4% hit rate",
    secondaryMetric: "0.42 ms p99",
    monthlyCostUsd: 48,
  },
  {
    id: "res_order_events",
    name: "order-events",
    serviceId: "kafka",
    serviceName: "Kafka",
    accent: "violet",
    region: "ap-south-1",
    plan: "12 partitions",
    status: "degraded",
    primaryMetric: "14.2k msg/s",
    secondaryMetric: "1,840 lag",
    monthlyCostUsd: 92,
    detailRoute: "/app/queues",
  },
  {
    id: "res_email_jobs",
    name: "email-jobs",
    serviceId: "rabbitmq",
    serviceName: "RabbitMQ",
    accent: "orange",
    region: "ap-south-1",
    plan: "Quorum queue",
    status: "healthy",
    primaryMetric: "42 ready",
    secondaryMetric: "0 dead-letter",
    monthlyCostUsd: 26,
    detailRoute: "/app/queues",
  },
  {
    id: "res_media",
    name: "media",
    serviceId: "storage",
    serviceName: "Storage",
    accent: "amber",
    region: "ap-south-1",
    plan: "S3 Standard + CDN",
    status: "healthy",
    primaryMetric: "1.42 TB stored",
    secondaryMetric: "97.1% cache hit",
    monthlyCostUsd: 34,
  },
  {
    id: "res_checkout_api",
    name: "checkout-api",
    serviceId: "containers",
    serviceName: "Containers",
    accent: "indigo",
    region: "ap-south-1",
    plan: "6–24 replicas",
    status: "healthy",
    primaryMetric: "4,820 req/s",
    secondaryMetric: "18.4 ms p99",
    monthlyCostUsd: 114,
    detailRoute: "/app/deployments",
  },
];

export const INCIDENTS: readonly IncidentRecord[] = [
  {
    id: "INC-2026-142",
    title: "Elevated consumer lag on order-events partition 7",
    serviceId: "kafka",
    serviceName: "Kafka",
    region: "ap-south-1",
    severity: "minor",
    status: "monitoring",
    startedAt: "14:18 IST",
    summary:
      "A burst of bulk invoice exports pushed lag to 1,840 messages. Rebalance completed; draining back toward baseline.",
  },
  {
    id: "INC-2026-139",
    title: "Scheduled TLS root rotation completed",
    serviceId: "network",
    serviceName: "Network",
    region: "global",
    severity: "resolved",
    status: "resolved",
    startedAt: "Yesterday 02:00 IST",
    resolvedAt: "Yesterday 02:11 IST",
    summary: "All custom domains renewed with zero dropped handshakes.",
  },
  {
    id: "INC-2026-134",
    title: "Brief elevated p99 read latency in ap-south-1",
    serviceId: "postgres",
    serviceName: "Postgres",
    region: "ap-south-1",
    severity: "resolved",
    status: "resolved",
    startedAt: "Dec 28 19:42 IST",
    resolvedAt: "Dec 28 19:54 IST",
    summary:
      "Read replica failover rerouted traffic in 4 seconds; checkpoint tuning applied.",
  },
];

export const DEPLOYMENTS: readonly DeploymentRecord[] = [
  {
    id: "dep_91f4c2",
    service: "checkout-api",
    commit: "91f4c2a",
    branch: "main",
    environment: "production",
    status: "live",
    author: "Aarav Mehta",
    durationSec: 46,
    deployedAt: "12m ago",
    region: "ap-south-1",
  },
  {
    id: "dep_84b1d9",
    service: "checkout-api",
    commit: "84b1d9e",
    branch: "feat/tax-round",
    environment: "preview",
    status: "building",
    author: "Nisha Kulkarni",
    durationSec: 28,
    deployedAt: "3m ago",
    region: "ap-south-1",
  },
  {
    id: "dep_77a0f1",
    service: "webhook-ingest",
    commit: "77a0f1c",
    branch: "main",
    environment: "staging",
    status: "live",
    author: "Rohan Desai",
    durationSec: 19,
    deployedAt: "1h ago",
    region: "global",
  },
  {
    id: "dep_65e2a8",
    service: "checkout-api",
    commit: "65e2a8b",
    branch: "main",
    environment: "production",
    status: "rolled-back",
    author: "Priya Nair",
    durationSec: 41,
    deployedAt: "Yesterday",
    region: "ap-south-1",
  },
];

export const TEAM_MEMBERS: readonly TeamMember[] = [
  {
    id: "usr_aarav",
    name: "Aarav Mehta",
    email: "aarav@northwindlabs.example",
    role: "Owner",
    team: "Platform",
    lastActive: "Now",
    mfaEnabled: true,
  },
  {
    id: "usr_nisha",
    name: "Nisha Kulkarni",
    email: "nisha@northwindlabs.example",
    role: "Admin",
    team: "Payments",
    lastActive: "8m ago",
    mfaEnabled: true,
  },
  {
    id: "usr_rohan",
    name: "Rohan Desai",
    email: "rohan@northwindlabs.example",
    role: "Engineer",
    team: "Data Infra",
    lastActive: "1h ago",
    mfaEnabled: true,
  },
  {
    id: "usr_priya",
    name: "Priya Nair",
    email: "priya@northwindlabs.example",
    role: "Engineer",
    team: "SRE",
    lastActive: "3h ago",
    mfaEnabled: false,
  },
];

export const INVOICES: readonly InvoiceRecord[] = [
  {
    id: "INV-2026-12",
    period: "Dec 2026",
    issuedAt: "Jan 1, 2027",
    amountUsd: 482,
    status: "upcoming",
  },
  {
    id: "INV-2026-11",
    period: "Nov 2026",
    issuedAt: "Dec 1, 2026",
    amountUsd: 448,
    status: "paid",
  },
  {
    id: "INV-2026-10",
    period: "Oct 2026",
    issuedAt: "Nov 1, 2026",
    amountUsd: 412,
    status: "paid",
  },
  {
    id: "INV-2026-09",
    period: "Sep 2026",
    issuedAt: "Oct 1, 2026",
    amountUsd: 389,
    status: "paid",
  },
];

export const ACTIVITY_FEED: readonly ActivityEvent[] = [
  {
    id: "evt_1",
    actor: "Aarav Mehta",
    action: "promoted",
    target: "checkout-api@91f4c2a to production",
    timeAgo: "12m ago",
    serviceId: "containers",
  },
  {
    id: "evt_2",
    actor: "Nisha Kulkarni",
    action: "created branch",
    target: "orders-db/feat-gst-split",
    timeAgo: "34m ago",
    serviceId: "postgres",
  },
  {
    id: "evt_3",
    actor: "System",
    action: "detected lag on",
    target: "order-events (partition 7)",
    timeAgo: "48m ago",
    serviceId: "kafka",
  },
  {
    id: "evt_4",
    actor: "Rohan Desai",
    action: "applied stack",
    target: "prod-core-stack (2 added, 0 destroyed)",
    timeAgo: "2h ago",
    serviceId: "terraform",
  },
  {
    id: "evt_5",
    actor: "Priya Nair",
    action: "rotated secret",
    target: "STRIPE_WEBHOOK_SECRET",
    timeAgo: "5h ago",
    serviceId: "network",
  },
];

export const REQUEST_SERIES_24H = [
  { hour: "00:00", rps: 2140, errors: 4 },
  { hour: "02:00", rps: 1820, errors: 2 },
  { hour: "04:00", rps: 1690, errors: 2 },
  { hour: "06:00", rps: 2480, errors: 3 },
  { hour: "08:00", rps: 3620, errors: 5 },
  { hour: "10:00", rps: 4510, errors: 9 },
  { hour: "12:00", rps: 5190, errors: 12 },
  { hour: "14:00", rps: 4820, errors: 7 },
  { hour: "16:00", rps: 4640, errors: 6 },
  { hour: "18:00", rps: 4380, errors: 8 },
  { hour: "20:00", rps: 3910, errors: 5 },
  { hour: "22:00", rps: 2940, errors: 3 },
] as const;

export const OVERVIEW_STATS = [
  {
    id: "stat_rps",
    label: "Requests / sec",
    value: "4,820",
    delta: "+8.4%",
    hint: "ap-south-1 · 24h peak 5,190",
  },
  {
    id: "stat_p99",
    label: "API p99 latency",
    value: "18.4 ms",
    delta: "-2.1 ms",
    hint: "checkout-api · 12 replicas active",
  },
  {
    id: "stat_err",
    label: "Error rate",
    value: "0.08%",
    delta: "-0.02%",
    hint: "Within 0.25% SLO budget",
  },
  {
    id: "stat_spend",
    label: "Month-to-date spend",
    value: "$482",
    delta: "64% of $750",
    hint: "Next invoice INV-2026-12",
  },
] as const;

export const DOCS_TREE = [
  {
    heading: "Getting Started",
    items: [
      { label: "Documentation Home", to: "/docs" },
      { label: "Postgres Quickstart", to: "/docs/postgres-quickstart" },
    ],
  },
  {
    heading: "Core Services",
    items: [
      { label: "Postgres", to: "/postgres" },
      { label: "Redis", to: "/redis" },
      { label: "Kafka", to: "/kafka" },
      { label: "RabbitMQ", to: "/rabbitmq" },
      { label: "Object Storage", to: "/storage" },
      { label: "Edge Functions", to: "/functions" },
      { label: "Containers", to: "/containers" },
      { label: "Vector & AI", to: "/ai" },
    ],
  },
  {
    heading: "Platform Engineering",
    items: [
      { label: "Kubernetes", to: "/kubernetes" },
      { label: "Terraform", to: "/terraform" },
      { label: "Delivery", to: "/delivery" },
      { label: "Network", to: "/network" },
    ],
  },
] as const;

export const CONSOLE_NAV = [
  {
    heading: "Workspace",
    items: [
      { label: "Overview", to: "/app", icon: "layout-dashboard" },
      { label: "Databases", to: "/app/databases/orders-db", icon: "database" },
      { label: "Queues", to: "/app/queues", icon: "layers" },
      { label: "Deployments", to: "/app/deployments", icon: "rocket" },
      { label: "Observability", to: "/app/observability", icon: "activity" },
    ],
  },
  {
    heading: "Platform",
    items: [
      { label: "Clusters", to: "/app/clusters", icon: "cpu" },
      { label: "Infrastructure", to: "/app/infrastructure", icon: "blocks" },
      { label: "Registry", to: "/app/registry", icon: "package" },
      { label: "Domains", to: "/app/domains", icon: "globe" },
      { label: "Secrets", to: "/app/secrets", icon: "key-round" },
    ],
  },
  {
    heading: "Organization",
    items: [
      { label: "Team", to: "/app/team", icon: "users" },
      { label: "Billing", to: "/app/billing", icon: "credit-card" },
      { label: "Settings", to: "/app/settings", icon: "settings" },
    ],
  },
] as const;

export const SERVICES_BY_GROUP: Record<ServiceGroup, ServiceDefinition[]> = {
  Data: SERVICES.filter((s) => s.group === "Data"),
  Compute: SERVICES.filter((s) => s.group === "Compute"),
  Delivery: SERVICES.filter((s) => s.group === "Delivery"),
  Network: SERVICES.filter((s) => s.group === "Network"),
};
