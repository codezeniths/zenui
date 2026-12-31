import {
  Activity,
  Database,
  Layers,
  Radio,
  Settings,
  ShieldCheck,
} from "lucide-react";

import type {
  TabEffectDisplayMode,
  TabEffectItem,
} from "../../effects/_shared/shared";
import { Card } from "#components/panels/card";
import type { TabsSize } from "../../types";
import { Typography } from "#components/primitives/typography";

export const TAB_DISPLAY_OPTIONS = [
  { value: "both", label: "Both" },
  { value: "icon", label: "Icon" },
  { value: "text", label: "Text" },
] as const satisfies ReadonlyArray<{
  value: TabEffectDisplayMode;
  label: string;
}>;

export const TAB_SIZE_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
] as const satisfies ReadonlyArray<{ value: TabsSize; label: string }>;

function PanelCard({
  heading,
  detail,
  meta,
}: {
  heading: string;
  detail: string;
  meta: string;
}) {
  return (
    <Card
      radius="xl"
      className="border-line bg-card mt-4 flex flex-col gap-1 border p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Typography as="span" variant="label" color="heading">
          {heading}
        </Typography>
        <Typography as="span" variant="fineprint" family="mono" color="muted">
          {meta}
        </Typography>
      </div>
      <Typography as="span" variant="subtext" color="muted">
        {detail}
      </Typography>
    </Card>
  );
}

export function getCloudTabItems(includeDisabled = false): TabEffectItem[] {
  const base: TabEffectItem[] = [
    {
      id: "overview",
      title: "Overview",
      icon: <Activity aria-hidden="true" className="size-4" />,
      content: (
        <PanelCard
          heading="Cluster health"
          meta="99.98% uptime"
          detail="24 / 24 API fleet nodes healthy across us-east-1 with 18.4ms P99 latency."
        />
      ),
    },
    {
      id: "clusters",
      title: "Clusters",
      icon: <Layers aria-hidden="true" className="size-4" />,
      content: (
        <PanelCard
          heading="Kubernetes pools"
          meta="318 / 320 pods"
          detail="4 hardened pools running v1.31 with eBPF mesh networking and automatic node repair."
        />
      ),
    },
    {
      id: "data",
      title: "Databases",
      icon: <Database aria-hidden="true" className="size-4" />,
      content: (
        <PanelCard
          heading="aurora-orders-primary"
          meta="0.4ms lag"
          detail="PostgreSQL 16 HA cluster serving 14.2k QPS with synchronous multi-AZ standby."
        />
      ),
    },
    {
      id: "streams",
      title: "Streams",
      icon: <Radio aria-hidden="true" className="size-4" />,
      content: (
        <PanelCard
          heading="events-ingestion-bus"
          meta="98k msg/s"
          detail="128 partitions draining peak clickstream bursts across 6 regional Kafka brokers."
        />
      ),
    },
    {
      id: "settings",
      title: "Settings",
      icon: <Settings aria-hidden="true" className="size-4" />,
      content: (
        <PanelCard
          heading="Rollout policy"
          meta="Blue/Green"
          detail="Automated canary checks with instant rollback on elevated 5xx error budgets."
        />
      ),
    },
  ];

  if (!includeDisabled) return base;
  return [
    ...base.slice(0, 4),
    {
      id: "audit",
      title: "Audit",
      icon: <ShieldCheck aria-hidden="true" className="size-4" />,
      disabled: true,
    },
    base[4]!,
  ];
}
