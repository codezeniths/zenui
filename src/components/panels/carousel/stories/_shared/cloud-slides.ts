import {
  Activity,
  Bot,
  Cpu,
  Database,
  Globe,
  HardDrive,
  type LucideIcon,
  Radio,
  Zap,
} from "lucide-react";

import type { ColorRole } from "#lib/cn";

import computeClusterImg from "./assets/compute-cluster.jpg";
import dataCenterAisleImg from "./assets/data-center-aisle.jpg";
import edgeTopologyImg from "./assets/edge-topology.jpg";
import fiberSwitchImg from "./assets/fiber-switch.jpg";
import networkRackImg from "./assets/network-rack.jpg";
import neuralAbstractImg from "./assets/neural-abstract.jpg";
import serverRacksImg from "./assets/server-racks.jpg";
import storageArrayImg from "./assets/storage-array.jpg";
import telemetryOpsImg from "./assets/telemetry-ops.jpg";

export const CAROUSEL_IMAGES = {
  dataCenterAisle: dataCenterAisleImg,
  fiberSwitch: fiberSwitchImg,
  serverRacks: serverRacksImg,
  computeCluster: computeClusterImg,
  storageArray: storageArrayImg,
  networkRack: networkRackImg,
  telemetryOps: telemetryOpsImg,
  neuralAbstract: neuralAbstractImg,
  edgeTopology: edgeTopologyImg,
} as const;

export interface CarouselRoleTheme {
  iconBoxClass: string;
  accentTextClass: string;
  dotActiveClass: string;
  barActiveClass: string;
  primaryButtonClass: string;
  secondaryButtonClass: string;
}

export const CAROUSEL_ROLE_THEMES: Record<ColorRole, CarouselRoleTheme> = {
  primary: {
    iconBoxClass: "bg-primary-subtle border-primary-muted text-primary-ink",
    accentTextClass: "text-primary-ink",
    dotActiveClass: "bg-primary",
    barActiveClass: "bg-primary",
    primaryButtonClass:
      "border-primary bg-primary text-primary-foreground hover:bg-primary-emphasis active:bg-primary-emphasis",
    secondaryButtonClass:
      "border-primary-muted bg-primary-subtle text-primary-ink hover:bg-primary-muted active:bg-primary-muted",
  },
  secondary: {
    iconBoxClass:
      "bg-secondary-subtle border-secondary-muted text-secondary-ink",
    accentTextClass: "text-secondary-ink",
    dotActiveClass: "bg-secondary-ink",
    barActiveClass: "bg-secondary-ink",
    primaryButtonClass:
      "border-secondary bg-secondary text-secondary-foreground hover:bg-secondary-emphasis active:bg-secondary-emphasis",
    secondaryButtonClass:
      "border-secondary-muted bg-secondary-subtle text-secondary-ink hover:bg-secondary-muted active:bg-secondary-muted",
  },
  success: {
    iconBoxClass: "bg-success-subtle border-success-muted text-success-ink",
    accentTextClass: "text-success-ink",
    dotActiveClass: "bg-success",
    barActiveClass: "bg-success",
    primaryButtonClass:
      "border-success bg-success text-success-foreground hover:bg-success-emphasis active:bg-success-emphasis",
    secondaryButtonClass:
      "border-success-muted bg-success-subtle text-success-ink hover:bg-success-muted active:bg-success-muted",
  },
  warning: {
    iconBoxClass: "bg-warning-subtle border-warning-muted text-warning-ink",
    accentTextClass: "text-warning-ink",
    dotActiveClass: "bg-warning",
    barActiveClass: "bg-warning",
    primaryButtonClass:
      "border-warning bg-warning text-warning-foreground hover:bg-warning-emphasis active:bg-warning-emphasis",
    secondaryButtonClass:
      "border-warning-muted bg-warning-subtle text-warning-ink hover:bg-warning-muted active:bg-warning-muted",
  },
  info: {
    iconBoxClass: "bg-info-subtle border-info-muted text-info-ink",
    accentTextClass: "text-info-ink",
    dotActiveClass: "bg-info",
    barActiveClass: "bg-info",
    primaryButtonClass:
      "border-info bg-info text-info-foreground hover:bg-info-emphasis active:bg-info-emphasis",
    secondaryButtonClass:
      "border-info-muted bg-info-subtle text-info-ink hover:bg-info-muted active:bg-info-muted",
  },
  destructive: {
    iconBoxClass:
      "bg-destructive-subtle border-destructive-muted text-destructive-ink",
    accentTextClass: "text-destructive-ink",
    dotActiveClass: "bg-destructive",
    barActiveClass: "bg-destructive",
    primaryButtonClass:
      "border-destructive bg-destructive text-destructive-foreground hover:bg-destructive-emphasis active:bg-destructive-emphasis",
    secondaryButtonClass:
      "border-destructive-muted bg-destructive-subtle text-destructive-ink hover:bg-destructive-muted active:bg-destructive-muted",
  },
  rose: {
    iconBoxClass: "bg-rose-subtle border-rose-muted text-rose-ink",
    accentTextClass: "text-rose-ink",
    dotActiveClass: "bg-rose",
    barActiveClass: "bg-rose",
    primaryButtonClass:
      "border-rose bg-rose text-rose-foreground hover:bg-rose-emphasis active:bg-rose-emphasis",
    secondaryButtonClass:
      "border-rose-muted bg-rose-subtle text-rose-ink hover:bg-rose-muted active:bg-rose-muted",
  },
  orange: {
    iconBoxClass: "bg-orange-subtle border-orange-muted text-orange-ink",
    accentTextClass: "text-orange-ink",
    dotActiveClass: "bg-orange",
    barActiveClass: "bg-orange",
    primaryButtonClass:
      "border-orange bg-orange text-orange-foreground hover:bg-orange-emphasis active:bg-orange-emphasis",
    secondaryButtonClass:
      "border-orange-muted bg-orange-subtle text-orange-ink hover:bg-orange-muted active:bg-orange-muted",
  },
  amber: {
    iconBoxClass: "bg-amber-subtle border-amber-muted text-amber-ink",
    accentTextClass: "text-amber-ink",
    dotActiveClass: "bg-amber",
    barActiveClass: "bg-amber",
    primaryButtonClass:
      "border-amber bg-amber text-amber-foreground hover:bg-amber-emphasis active:bg-amber-emphasis",
    secondaryButtonClass:
      "border-amber-muted bg-amber-subtle text-amber-ink hover:bg-amber-muted active:bg-amber-muted",
  },
  gold: {
    iconBoxClass: "bg-gold-subtle border-gold-muted text-gold-ink",
    accentTextClass: "text-gold-ink",
    dotActiveClass: "bg-gold",
    barActiveClass: "bg-gold",
    primaryButtonClass:
      "border-gold bg-gold text-gold-foreground hover:bg-gold-emphasis active:bg-gold-emphasis",
    secondaryButtonClass:
      "border-gold-muted bg-gold-subtle text-gold-ink hover:bg-gold-muted active:bg-gold-muted",
  },
  olive: {
    iconBoxClass: "bg-olive-subtle border-olive-muted text-olive-ink",
    accentTextClass: "text-olive-ink",
    dotActiveClass: "bg-olive",
    barActiveClass: "bg-olive",
    primaryButtonClass:
      "border-olive bg-olive text-olive-foreground hover:bg-olive-emphasis active:bg-olive-emphasis",
    secondaryButtonClass:
      "border-olive-muted bg-olive-subtle text-olive-ink hover:bg-olive-muted active:bg-olive-muted",
  },
  emerald: {
    iconBoxClass: "bg-emerald-subtle border-emerald-muted text-emerald-ink",
    accentTextClass: "text-emerald-ink",
    dotActiveClass: "bg-emerald",
    barActiveClass: "bg-emerald",
    primaryButtonClass:
      "border-emerald bg-emerald text-emerald-foreground hover:bg-emerald-emphasis active:bg-emerald-emphasis",
    secondaryButtonClass:
      "border-emerald-muted bg-emerald-subtle text-emerald-ink hover:bg-emerald-muted active:bg-emerald-muted",
  },
  teal: {
    iconBoxClass: "bg-teal-subtle border-teal-muted text-teal-ink",
    accentTextClass: "text-teal-ink",
    dotActiveClass: "bg-teal",
    barActiveClass: "bg-teal",
    primaryButtonClass:
      "border-teal bg-teal text-teal-foreground hover:bg-teal-emphasis active:bg-teal-emphasis",
    secondaryButtonClass:
      "border-teal-muted bg-teal-subtle text-teal-ink hover:bg-teal-muted active:bg-teal-muted",
  },
  cyan: {
    iconBoxClass: "bg-cyan-subtle border-cyan-muted text-cyan-ink",
    accentTextClass: "text-cyan-ink",
    dotActiveClass: "bg-cyan",
    barActiveClass: "bg-cyan",
    primaryButtonClass:
      "border-cyan bg-cyan text-cyan-foreground hover:bg-cyan-emphasis active:bg-cyan-emphasis",
    secondaryButtonClass:
      "border-cyan-muted bg-cyan-subtle text-cyan-ink hover:bg-cyan-muted active:bg-cyan-muted",
  },
  indigo: {
    iconBoxClass: "bg-indigo-subtle border-indigo-muted text-indigo-ink",
    accentTextClass: "text-indigo-ink",
    dotActiveClass: "bg-indigo",
    barActiveClass: "bg-indigo",
    primaryButtonClass:
      "border-indigo bg-indigo text-indigo-foreground hover:bg-indigo-emphasis active:bg-indigo-emphasis",
    secondaryButtonClass:
      "border-indigo-muted bg-indigo-subtle text-indigo-ink hover:bg-indigo-muted active:bg-indigo-muted",
  },
  violet: {
    iconBoxClass: "bg-violet-subtle border-violet-muted text-violet-ink",
    accentTextClass: "text-violet-ink",
    dotActiveClass: "bg-violet",
    barActiveClass: "bg-violet",
    primaryButtonClass:
      "border-violet bg-violet text-violet-foreground hover:bg-violet-emphasis active:bg-violet-emphasis",
    secondaryButtonClass:
      "border-violet-muted bg-violet-subtle text-violet-ink hover:bg-violet-muted active:bg-violet-muted",
  },
  fuchsia: {
    iconBoxClass: "bg-fuchsia-subtle border-fuchsia-muted text-fuchsia-ink",
    accentTextClass: "text-fuchsia-ink",
    dotActiveClass: "bg-fuchsia",
    barActiveClass: "bg-fuchsia",
    primaryButtonClass:
      "border-fuchsia bg-fuchsia text-fuchsia-foreground hover:bg-fuchsia-emphasis active:bg-fuchsia-emphasis",
    secondaryButtonClass:
      "border-fuchsia-muted bg-fuchsia-subtle text-fuchsia-ink hover:bg-fuchsia-muted active:bg-fuchsia-muted",
  },
};

export interface CloudSlideMetric {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface CloudCarouselSlide {
  id: string;
  category: string;
  name: string;
  summary: string;
  region: string;
  status: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  metrics: readonly [CloudSlideMetric, CloudSlideMetric, CloudSlideMetric];
  primaryAction: string;
  secondaryAction: string;
}

export const CLOUD_CAROUSEL_SLIDES: ReadonlyArray<CloudCarouselSlide> = [
  {
    id: "postgres-ha",
    category: "Managed Database",
    name: "pg-ledger-primary",
    summary:
      "Multi-AZ PostgreSQL 17 cluster with synchronous standby failover, point-in-time recovery, and automatic connection pooling.",
    region: "us-east-1 · 3 AZs",
    status: "Healthy",
    image: dataCenterAisleImg,
    imageAlt: "Dark high-density storage library aisle inside a data center",
    icon: Database,
    metrics: [
      { label: "IOPS", value: "64k", highlight: true },
      { label: "Replica Lag", value: "1.8 ms" },
      { label: "Storage", value: "4.2 TB" },
    ],
    primaryAction: "Open console",
    secondaryAction: "Snapshots",
  },
  {
    id: "redis-mesh",
    category: "In-Memory Cache",
    name: "redis-session-edge",
    summary:
      "Sharded Redis cluster with active-active geo-replication, sub-millisecond reads, and automated memory tiering.",
    region: "eu-central-1 · 2 AZs",
    status: "Active",
    image: networkRackImg,
    imageAlt:
      "Close-up of blue and silver network patch cables on a rack panel",
    icon: Zap,
    metrics: [
      { label: "Hit Rate", value: "99.4%", highlight: true },
      { label: "P99 Read", value: "0.42 ms" },
      { label: "Ops / sec", value: "418k" },
    ],
    primaryAction: "Inspect keys",
    secondaryAction: "Flush TTL",
  },
  {
    id: "kafka-stream",
    category: "Event Streaming",
    name: "kafka-telemetry-bus",
    summary:
      "Distributed Apache Kafka mesh ingesting real-time audit events, clickstreams, and service traces with schema enforcement.",
    region: "us-west-2 · 3 AZs",
    status: "Streaming",
    image: fiberSwitchImg,
    imageAlt: "Blue-illuminated liquid-cooled high-density compute rack doors",
    icon: Radio,
    metrics: [
      { label: "Throughput", value: "1.8 GB/s", highlight: true },
      { label: "Partitions", value: "256" },
      { label: "Consumer Lag", value: "12 ms" },
    ],
    primaryAction: "View topics",
    secondaryAction: "Schema registry",
  },
  {
    id: "gpu-training",
    category: "Model Training",
    name: "h200-train-fleet",
    summary:
      "Dedicated liquid-cooled GPU fabric interconnected over non-blocking RDMA for distributed foundation model training runs.",
    region: "us-central-1 · Pod 04",
    status: "Training",
    image: computeClusterImg,
    imageAlt:
      "Frontier exascale supercomputer aisle with symmetrical black racks",
    icon: Cpu,
    metrics: [
      { label: "GPUs", value: "512 H200", highlight: true },
      { label: "Utilization", value: "94.2%" },
      { label: "Interconnect", value: "400 Gb/s" },
    ],
    primaryAction: "Monitor job",
    secondaryAction: "Checkpoints",
  },
  {
    id: "object-storage",
    category: "Object Storage",
    name: "vault-blob-global",
    summary:
      "S3-compatible immutable object store with erasure coding, zero-egress internal peering, and automated lifecycle archiving.",
    region: "ap-northeast-1",
    status: "Replicated",
    image: storageArrayImg,
    imageAlt: "Rows of Fugaku blue-gradient rack bays inside a compute hall",
    icon: HardDrive,
    metrics: [
      { label: "Objects", value: "84.6 M", highlight: true },
      { label: "Durability", value: "11 nines" },
      { label: "Capacity", value: "1.4 PB" },
    ],
    primaryAction: "Browse buckets",
    secondaryAction: "Lifecycle rules",
  },
  {
    id: "edge-frontends",
    category: "Edge Frontends",
    name: "web-storefront-prod",
    summary:
      "Global SSR and static asset delivery across 38 edge PoPs with instant atomic rollbacks and preview deployments per branch.",
    region: "Global · 38 PoPs",
    status: "Deployed",
    image: edgeTopologyImg,
    imageAlt:
      "Deep blue layered wave contours representing global edge routing",
    icon: Globe,
    metrics: [
      { label: "TTFB", value: "24 ms", highlight: true },
      { label: "Cache Hit", value: "97.1%" },
      { label: "Req / min", value: "2.3 M" },
    ],
    primaryAction: "Deployments",
    secondaryAction: "Edge logs",
  },
  {
    id: "ai-agents",
    category: "AI Agents",
    name: "orchestrator-v3",
    summary:
      "Stateful multi-step agent runtime with sandboxed tool execution, structured trace replay, and per-tenant token budgets.",
    region: "eu-west-1 · Serverless",
    status: "Online",
    image: neuralAbstractImg,
    imageAlt: "Luminous purple, blue, and amber curved abstract waves",
    icon: Bot,
    metrics: [
      { label: "Runs / hr", value: "148k", highlight: true },
      { label: "Tool Success", value: "99.1%" },
      { label: "Avg Steps", value: "4.6" },
    ],
    primaryAction: "Open studio",
    secondaryAction: "Trace viewer",
  },
  {
    id: "observability",
    category: "Observability",
    name: "pulse-metrics-core",
    summary:
      "Unified OpenTelemetry ingestion pipeline backing real-time SLO alerts, flamegraphs, and anomaly detection across every region.",
    region: "us-east-2 · Dedicated",
    status: "Live",
    image: telemetryOpsImg,
    imageAlt: "Dark ultrawide signal telemetry display showing live waveforms",
    icon: Activity,
    metrics: [
      { label: "Spans / s", value: "920k", highlight: true },
      { label: "Retention", value: "90 days" },
      { label: "SLO Health", value: "99.98%" },
    ],
    primaryAction: "Dashboards",
    secondaryAction: "Alert rules",
  },
];
