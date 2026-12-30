import {
  Activity,
  Bell,
  Boxes,
  Cloud,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  type LucideIcon,
  Network,
  Radio,
  Search,
  Server,
  ShieldCheck,
} from "lucide-react";

import type { CardEffectTone } from "../../effects/_shared/tone-utils";

export interface CloudServiceMetric {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CloudServiceRoleTheme {
  iconBoxClass: string;
  accentTextClass: string;
  primaryButtonClass: string;
  secondaryButtonClass: string;
}

export interface CloudServiceCardData {
  tone: CardEffectTone;
  secondaryTone: CardEffectTone;
  serviceKind: string;
  title: string;
  description: string;
  region: string;
  statusLabel: string;
  icon: LucideIcon;
  metrics: readonly [
    CloudServiceMetric,
    CloudServiceMetric,
    CloudServiceMetric,
  ];
  primaryAction: string;
  secondaryAction: string;
  theme: CloudServiceRoleTheme;
}

export const CLOUD_SERVICES: Record<CardEffectTone, CloudServiceCardData> = {
  primary: {
    tone: "primary",
    secondaryTone: "indigo",
    serviceKind: "Compute Fleet",
    title: "prod-api-fleet-04",
    description:
      "Autoscaling stateless API containers behind multi-AZ load balancing with zero-downtime blue/green rollouts.",
    region: "us-east-1 · 3 AZs",
    statusLabel: "Healthy",
    icon: Server,
    metrics: [
      { label: "Nodes", value: "24 / 24", highlight: true },
      { label: "P99 Latency", value: "18.4 ms" },
      { label: "CPU Avg", value: "42%" },
    ],
    primaryAction: "Scale fleet",
    secondaryAction: "View logs",
    theme: {
      iconBoxClass: "bg-primary-subtle border-primary-muted text-primary-ink",
      accentTextClass: "text-primary-ink",
      primaryButtonClass:
        "border-primary bg-primary text-primary-foreground hover:bg-primary-emphasis active:bg-primary-emphasis",
      secondaryButtonClass:
        "border-primary-muted bg-primary-subtle text-primary-ink hover:bg-primary-muted active:bg-primary-muted",
    },
  },
  secondary: {
    tone: "secondary",
    secondaryTone: "primary",
    serviceKind: "Internal Registry",
    title: "oci-artifacts-core",
    description:
      "Private signed container registry with immutable digests, CVE scanning, and regional pull-through mirrors.",
    region: "eu-central-1",
    statusLabel: "Synced",
    icon: Boxes,
    metrics: [
      { label: "Images", value: "1,482", highlight: true },
      { label: "Storage", value: "618 GB" },
      { label: "Pull Rate", value: "3.1k / min" },
    ],
    primaryAction: "Inspect tags",
    secondaryAction: "Policies",
    theme: {
      iconBoxClass:
        "bg-secondary-subtle border-secondary-muted text-secondary-ink",
      accentTextClass: "text-secondary-ink",
      primaryButtonClass:
        "border-line bg-secondary text-secondary-foreground hover:bg-secondary-emphasis active:bg-secondary-emphasis",
      secondaryButtonClass:
        "border-secondary-muted bg-secondary-subtle text-secondary-ink hover:bg-secondary-muted active:bg-secondary-muted",
    },
  },
  success: {
    tone: "success",
    secondaryTone: "emerald",
    serviceKind: "PostgreSQL",
    title: "aurora-orders-primary",
    description:
      "Managed HA Postgres 16 cluster with synchronous standby replication and continuous point-in-time recovery.",
    region: "us-west-2 · Multi-AZ",
    statusLabel: "Online",
    icon: Database,
    metrics: [
      { label: "QPS", value: "14.2k", highlight: true },
      { label: "Repl. Lag", value: "0.4 ms" },
      { label: "Connections", value: "312 / 500" },
    ],
    primaryAction: "Query console",
    secondaryAction: "Snapshots",
    theme: {
      iconBoxClass: "bg-success-subtle border-success-muted text-success-ink",
      accentTextClass: "text-success-ink",
      primaryButtonClass:
        "border-success bg-success text-success-foreground hover:bg-success-emphasis active:bg-success-emphasis",
      secondaryButtonClass:
        "border-success-muted bg-success-subtle text-success-ink hover:bg-success-muted active:bg-success-muted",
    },
  },
  warning: {
    tone: "warning",
    secondaryTone: "amber",
    serviceKind: "Kafka Stream",
    title: "events-ingestion-bus",
    description:
      "High-throughput partitioned event broker draining burst clickstream traffic during peak regional rollout.",
    region: "ap-south-1 · 6 Brokers",
    statusLabel: "Elevated lag",
    icon: Radio,
    metrics: [
      { label: "Throughput", value: "98k / s", highlight: true },
      { label: "Consumer Lag", value: "4,820" },
      { label: "Partitions", value: "128" },
    ],
    primaryAction: "Rebalance",
    secondaryAction: "Inspect topics",
    theme: {
      iconBoxClass: "bg-warning-subtle border-warning-muted text-warning-ink",
      accentTextClass: "text-warning-ink",
      primaryButtonClass:
        "border-warning bg-warning text-warning-foreground hover:bg-warning-emphasis active:bg-warning-emphasis",
      secondaryButtonClass:
        "border-warning-muted bg-warning-subtle text-warning-ink hover:bg-warning-muted active:bg-warning-muted",
    },
  },
  info: {
    tone: "info",
    secondaryTone: "cyan",
    serviceKind: "Edge CDN",
    title: "web-storefront-edge",
    description:
      "Global static and SSR asset network serving cached storefronts across 320 points of presence with TLS 1.3.",
    region: "Global · 320 PoPs",
    statusLabel: "Propagating",
    icon: Globe,
    metrics: [
      { label: "Cache Hit", value: "98.7%", highlight: true },
      { label: "Bandwidth", value: "4.6 TB/d" },
      { label: "TTFB", value: "21 ms" },
    ],
    primaryAction: "Purge cache",
    secondaryAction: "Origins",
    theme: {
      iconBoxClass: "bg-info-subtle border-info-muted text-info-ink",
      accentTextClass: "text-info-ink",
      primaryButtonClass:
        "border-info bg-info text-info-foreground hover:bg-info-emphasis active:bg-info-emphasis",
      secondaryButtonClass:
        "border-info-muted bg-info-subtle text-info-ink hover:bg-info-muted active:bg-info-muted",
    },
  },
  destructive: {
    tone: "destructive",
    secondaryTone: "rose",
    serviceKind: "Redis Cluster",
    title: "session-cache-eu-02",
    description:
      "In-memory key-value shard experienced an eviction spike after TTL misconfiguration on session namespace.",
    region: "eu-west-1 · 3 Shards",
    statusLabel: "Degraded",
    icon: Activity,
    metrics: [
      { label: "Memory", value: "96%", highlight: true },
      { label: "Evictions", value: "1.9k / s" },
      { label: "Hit Ratio", value: "71.2%" },
    ],
    primaryAction: "Flush shard",
    secondaryAction: "Diagnostics",
    theme: {
      iconBoxClass:
        "bg-destructive-subtle border-destructive-muted text-destructive-ink",
      accentTextClass: "text-destructive-ink",
      primaryButtonClass:
        "border-destructive bg-destructive text-destructive-foreground hover:bg-destructive-emphasis active:bg-destructive-emphasis",
      secondaryButtonClass:
        "border-destructive-muted bg-destructive-subtle text-destructive-ink hover:bg-destructive-muted active:bg-destructive-muted",
    },
  },
  rose: {
    tone: "rose",
    secondaryTone: "fuchsia",
    serviceKind: "Webhook Relay",
    title: "billing-hooks-dispatch",
    description:
      "Durable outbound webhook delivery queue with exponential retries, HMAC signatures, and dead-letter replay.",
    region: "us-east-1",
    statusLabel: "Active",
    icon: Bell,
    metrics: [
      { label: "Delivered", value: "99.92%", highlight: true },
      { label: "Rate", value: "840 / min" },
      { label: "Retries", value: "12" },
    ],
    primaryAction: "Replay DLQ",
    secondaryAction: "Endpoints",
    theme: {
      iconBoxClass: "bg-rose-subtle border-rose-muted text-rose-ink",
      accentTextClass: "text-rose-ink",
      primaryButtonClass:
        "border-rose bg-rose text-rose-foreground hover:bg-rose-emphasis active:bg-rose-emphasis",
      secondaryButtonClass:
        "border-rose-muted bg-rose-subtle text-rose-ink hover:bg-rose-muted active:bg-rose-muted",
    },
  },
  orange: {
    tone: "orange",
    secondaryTone: "amber",
    serviceKind: "CI Runners",
    title: "build-pool-arm64",
    description:
      "Ephemeral ARM64 build workers with NVMe layer caching, isolated microVMs, and artifact signing.",
    region: "us-west-2 · Spot",
    statusLabel: "Busy",
    icon: GitBranch,
    metrics: [
      { label: "Active Jobs", value: "42", highlight: true },
      { label: "Avg Build", value: "1m 18s" },
      { label: "Queue Wait", value: "6 s" },
    ],
    primaryAction: "Add runners",
    secondaryAction: "Build queue",
    theme: {
      iconBoxClass: "bg-orange-subtle border-orange-muted text-orange-ink",
      accentTextClass: "text-orange-ink",
      primaryButtonClass:
        "border-orange bg-orange text-orange-foreground hover:bg-orange-emphasis active:bg-orange-emphasis",
      secondaryButtonClass:
        "border-orange-muted bg-orange-subtle text-orange-ink hover:bg-orange-muted active:bg-orange-muted",
    },
  },
  amber: {
    tone: "amber",
    secondaryTone: "gold",
    serviceKind: "Object Storage",
    title: "media-vault-prod",
    description:
      "S3-compatible geo-redundant bucket storing user uploads with lifecycle tiering and signed URL access.",
    region: "eu-central-1",
    statusLabel: "Tiering",
    icon: HardDrive,
    metrics: [
      { label: "Objects", value: "84.3M", highlight: true },
      { label: "Capacity", value: "18.4 TB" },
      { label: "Egress", value: "920 GB/d" },
    ],
    primaryAction: "Browse files",
    secondaryAction: "Lifecycle",
    theme: {
      iconBoxClass: "bg-amber-subtle border-amber-muted text-amber-ink",
      accentTextClass: "text-amber-ink",
      primaryButtonClass:
        "border-amber bg-amber text-amber-foreground hover:bg-amber-emphasis active:bg-amber-emphasis",
      secondaryButtonClass:
        "border-amber-muted bg-amber-subtle text-amber-ink hover:bg-amber-muted active:bg-amber-muted",
    },
  },
  gold: {
    tone: "gold",
    secondaryTone: "amber",
    serviceKind: "Secrets Vault",
    title: "kms-prod-keyring",
    description:
      "Hardware-backed envelope encryption and automatic 90-day rotation for database credentials and API tokens.",
    region: "us-east-1 · FIPS",
    statusLabel: "Rotated",
    icon: KeyRound,
    metrics: [
      { label: "Secrets", value: "384", highlight: true },
      { label: "Next Rotate", value: "14 days" },
      { label: "Audit Events", value: "12.9k" },
    ],
    primaryAction: "Rotate keys",
    secondaryAction: "Access log",
    theme: {
      iconBoxClass: "bg-gold-subtle border-gold-muted text-gold-ink",
      accentTextClass: "text-gold-ink",
      primaryButtonClass:
        "border-gold bg-gold text-gold-foreground hover:bg-gold-emphasis active:bg-gold-emphasis",
      secondaryButtonClass:
        "border-gold-muted bg-gold-subtle text-gold-ink hover:bg-gold-muted active:bg-gold-muted",
    },
  },
  olive: {
    tone: "olive",
    secondaryTone: "emerald",
    serviceKind: "Backup Vault",
    title: "cold-archive-glacier",
    description:
      "Immutable compliance snapshots with cross-account replication, checksum verification, and WORM retention.",
    region: "eu-north-1",
    statusLabel: "Verified",
    icon: ShieldCheck,
    metrics: [
      { label: "Snapshots", value: "1,204", highlight: true },
      { label: "Archived", value: "64.2 TB" },
      { label: "Retention", value: "7 yrs" },
    ],
    primaryAction: "Restore point",
    secondaryAction: "Schedules",
    theme: {
      iconBoxClass: "bg-olive-subtle border-olive-muted text-olive-ink",
      accentTextClass: "text-olive-ink",
      primaryButtonClass:
        "border-olive bg-olive text-olive-foreground hover:bg-olive-emphasis active:bg-olive-emphasis",
      secondaryButtonClass:
        "border-olive-muted bg-olive-subtle text-olive-ink hover:bg-olive-muted active:bg-olive-muted",
    },
  },
  emerald: {
    tone: "emerald",
    secondaryTone: "teal",
    serviceKind: "Kubernetes",
    title: "eks-platform-west",
    description:
      "Hardened Kubernetes 1.31 control plane running production microservices with eBPF mesh networking.",
    region: "us-west-2 · 4 Pools",
    statusLabel: "Optimal",
    icon: Layers,
    metrics: [
      { label: "Pods", value: "318 / 320", highlight: true },
      { label: "Deployments", value: "48" },
      { label: "Uptime", value: "99.99%" },
    ],
    primaryAction: "Open cluster",
    secondaryAction: "Node pools",
    theme: {
      iconBoxClass: "bg-emerald-subtle border-emerald-muted text-emerald-ink",
      accentTextClass: "text-emerald-ink",
      primaryButtonClass:
        "border-emerald bg-emerald text-emerald-foreground hover:bg-emerald-emphasis active:bg-emerald-emphasis",
      secondaryButtonClass:
        "border-emerald-muted bg-emerald-subtle text-emerald-ink hover:bg-emerald-muted active:bg-emerald-muted",
    },
  },
  teal: {
    tone: "teal",
    secondaryTone: "cyan",
    serviceKind: "Observability",
    title: "otel-traces-pipeline",
    description:
      "Unified traces, structured logs, and golden-signal metrics ingested with tail-based error sampling.",
    region: "us-east-1",
    statusLabel: "Streaming",
    icon: Gauge,
    metrics: [
      { label: "Spans / s", value: "215k", highlight: true },
      { label: "Retention", value: "30 days" },
      { label: "Alerts", value: "0 firing" },
    ],
    primaryAction: "Explore traces",
    secondaryAction: "Dashboards",
    theme: {
      iconBoxClass: "bg-teal-subtle border-teal-muted text-teal-ink",
      accentTextClass: "text-teal-ink",
      primaryButtonClass:
        "border-teal bg-teal text-teal-foreground hover:bg-teal-emphasis active:bg-teal-emphasis",
      secondaryButtonClass:
        "border-teal-muted bg-teal-subtle text-teal-ink hover:bg-teal-muted active:bg-teal-muted",
    },
  },
  cyan: {
    tone: "cyan",
    secondaryTone: "info",
    serviceKind: "DNS Routing",
    title: "anycast-dns-zones",
    description:
      "Geo-steered authoritative DNS with sub-second health-check failover and automatic DNSSEC signing.",
    region: "Global · Anycast",
    statusLabel: "Healthy",
    icon: Network,
    metrics: [
      { label: "Queries / s", value: "640k", highlight: true },
      { label: "Zones", value: "29" },
      { label: "Avg Lookup", value: "4.1 ms" },
    ],
    primaryAction: "Manage records",
    secondaryAction: "Health checks",
    theme: {
      iconBoxClass: "bg-cyan-subtle border-cyan-muted text-cyan-ink",
      accentTextClass: "text-cyan-ink",
      primaryButtonClass:
        "border-cyan bg-cyan text-cyan-foreground hover:bg-cyan-emphasis active:bg-cyan-emphasis",
      secondaryButtonClass:
        "border-cyan-muted bg-cyan-subtle text-cyan-ink hover:bg-cyan-muted active:bg-cyan-muted",
    },
  },
  indigo: {
    tone: "indigo",
    secondaryTone: "violet",
    serviceKind: "Search Index",
    title: "catalog-hybrid-search",
    description:
      "Low-latency lexical and dense vector search engine with zero-downtime alias swaps and typo tolerance.",
    region: "eu-west-1 · 5 Nodes",
    statusLabel: "Indexed",
    icon: Search,
    metrics: [
      { label: "Docs", value: "12.8M", highlight: true },
      { label: "P95 Search", value: "11.2 ms" },
      { label: "Shards", value: "10 green" },
    ],
    primaryAction: "Test query",
    secondaryAction: "Mappings",
    theme: {
      iconBoxClass: "bg-indigo-subtle border-indigo-muted text-indigo-ink",
      accentTextClass: "text-indigo-ink",
      primaryButtonClass:
        "border-indigo bg-indigo text-indigo-foreground hover:bg-indigo-emphasis active:bg-indigo-emphasis",
      secondaryButtonClass:
        "border-indigo-muted bg-indigo-subtle text-indigo-ink hover:bg-indigo-muted active:bg-indigo-muted",
    },
  },
  violet: {
    tone: "violet",
    secondaryTone: "indigo",
    serviceKind: "Vector DB",
    title: "embeddings-hnsw-01",
    description:
      "Partitioned HNSW similarity store backing semantic retrieval, recommendations, and real-time reranking.",
    region: "us-east-1 · GPU",
    statusLabel: "Serving",
    icon: Cpu,
    metrics: [
      { label: "Vectors", value: "148.2M", highlight: true },
      { label: "Recall@10", value: "98.4%" },
      { label: "Lookup", value: "2.3 ms" },
    ],
    primaryAction: "Inspect index",
    secondaryAction: "Compaction",
    theme: {
      iconBoxClass: "bg-violet-subtle border-violet-muted text-violet-ink",
      accentTextClass: "text-violet-ink",
      primaryButtonClass:
        "border-violet bg-violet text-violet-foreground hover:bg-violet-emphasis active:bg-violet-emphasis",
      secondaryButtonClass:
        "border-violet-muted bg-violet-subtle text-violet-ink hover:bg-violet-muted active:bg-violet-muted",
    },
  },
  fuchsia: {
    tone: "fuchsia",
    secondaryTone: "rose",
    serviceKind: "Serverless Edge",
    title: "checkout-workers-v3",
    description:
      "Globally distributed V8 isolate functions executing auth, pricing, and personalization in under 5ms.",
    region: "Global · Edge",
    statusLabel: "Deployed",
    icon: Cloud,
    metrics: [
      { label: "Invocations", value: "1.4M/hr", highlight: true },
      { label: "Cold Start", value: "0.0 ms" },
      { label: "Error Rate", value: "0.01%" },
    ],
    primaryAction: "Deploy version",
    secondaryAction: "Live tail",
    theme: {
      iconBoxClass: "bg-fuchsia-subtle border-fuchsia-muted text-fuchsia-ink",
      accentTextClass: "text-fuchsia-ink",
      primaryButtonClass:
        "border-fuchsia bg-fuchsia text-fuchsia-foreground hover:bg-fuchsia-emphasis active:bg-fuchsia-emphasis",
      secondaryButtonClass:
        "border-fuchsia-muted bg-fuchsia-subtle text-fuchsia-ink hover:bg-fuchsia-muted active:bg-fuchsia-muted",
    },
  },
};

export function getCloudService(tone: CardEffectTone): CloudServiceCardData {
  return CLOUD_SERVICES[tone] ?? CLOUD_SERVICES.primary;
}
