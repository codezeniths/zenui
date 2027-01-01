import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import { type DockTool, ToolDock } from "@codezeniths/zenui/dock/tool-dock";
import {
  Eye,
  Filter,
  Layers,
  MousePointer2,
  Pause,
  Play,
  RefreshCw,
  Send,
} from "lucide-react";
import { useState } from "react";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { PulseArcSpinner } from "@codezeniths/zenui/spinner/pulse-arc-spinner";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";

interface QueueDef {
  id: string;
  name: string;
  engine: "Kafka" | "RabbitMQ";
  accent: "violet" | "orange";
  status: "healthy" | "degraded";
  rate: string;
  lag: string;
  consumers: number;
  partitions: string;
  samplePayload: string;
}

const QUEUES: readonly QueueDef[] = [
  {
    id: "order-events",
    name: "order-events",
    engine: "Kafka",
    accent: "violet",
    status: "degraded",
    rate: "14.2k msg/s",
    lag: "1,840",
    consumers: 12,
    partitions: "12 partitions",
    samplePayload:
      '{\n  "event": "order.captured",\n  "orderId": "ord_90142",\n  "partition": 7,\n  "amountUsd": 148.00,\n  "region": "ap-south-1"\n}',
  },
  {
    id: "email-jobs",
    name: "email-jobs",
    engine: "RabbitMQ",
    accent: "orange",
    status: "healthy",
    rate: "380 msg/s",
    lag: "42",
    consumers: 6,
    partitions: "Quorum queue",
    samplePayload:
      '{\n  "template": "receipt_v3",\n  "to": "meera.iyer@example.com",\n  "attempt": 1,\n  "priority": "normal"\n}',
  },
];

const INSPECTOR_TOOLS: DockTool[] = [
  { id: "select", label: "Inspect", icon: MousePointer2, shortcut: "V" },
  { id: "filter", label: "Filter", icon: Filter, shortcut: "F" },
  { id: "replay", label: "Replay", icon: RefreshCw, shortcut: "R" },
  { id: "peek", label: "Payload", icon: Eye, shortcut: "P" },
  { id: "publish", label: "Publish test", icon: Send, shortcut: "T" },
];

export function QueuesPage() {
  const [selectedId, setSelectedId] = useState<string>("order-events");
  const [activeTool, setActiveTool] = useState<string>("select");
  const [paused, setPaused] = useState(false);

  const selected = QUEUES.find((q) => q.id === selectedId) ?? QUEUES[0]!;

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Typography as="h1" variant="h2">
            Queues &amp; Topics
          </Typography>
          <Typography as="p" variant="paragraph" color="muted" className="mt-1">
            Monitor throughput, consumer lag, and inspect live message payloads
            across streaming topics and durable work queues.
          </Typography>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          leftIcon={
            paused ? (
              <Play className="size-3.5" aria-hidden="true" />
            ) : (
              <Pause className="size-3.5" aria-hidden="true" />
            )
          }
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? "Resume tail" : "Pause tail"}
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {QUEUES.map((q) => {
          const active = q.id === selectedId;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setSelectedId(q.id)}
              className={`rounded-xl border p-4 text-left transition-colors ${
                active
                  ? "border-primary bg-primary/5"
                  : "border-line bg-card hover:bg-inset"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Layers className="size-4" aria-hidden="true" />
                  <Typography as="span" variant="label" family="mono">
                    {q.name}
                  </Typography>
                </div>
                <Badge
                  variant="tint"
                  color={q.status === "healthy" ? "success" : "warning"}
                  size="sm"
                >
                  {q.status === "healthy" ? "Healthy" : "Draining lag"}
                </Badge>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2">
                <div>
                  <Typography as="p" variant="fineprint" color="muted">
                    Rate
                  </Typography>
                  <Typography
                    as="p"
                    variant="caption"
                    family="mono"
                    className="tabular-nums"
                  >
                    {q.rate}
                  </Typography>
                </div>
                <div>
                  <Typography as="p" variant="fineprint" color="muted">
                    Lag / Ready
                  </Typography>
                  <Typography
                    as="p"
                    variant="caption"
                    family="mono"
                    className="tabular-nums"
                  >
                    {q.lag}
                  </Typography>
                </div>
                <div>
                  <Typography as="p" variant="fineprint" color="muted">
                    Consumers
                  </Typography>
                  <Typography
                    as="p"
                    variant="caption"
                    family="mono"
                    className="tabular-nums"
                  >
                    {q.consumers} active
                  </Typography>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 space-y-0">
          <div>
            <CardTitle className="flex items-center gap-2.5 font-mono">
              {selected.name}
              {!paused ? (
                <PulseArcSpinner
                  color={selected.accent}
                  mode="inline"
                  size={18}
                  label="Streaming live queue telemetry"
                />
              ) : null}
            </CardTitle>
            <CardDescription>
              {selected.engine} · {selected.partitions} · Active tool:{" "}
              <span className="font-mono">{activeTool}</span>
            </CardDescription>
          </div>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() =>
              toast.success(`Published test message to ${selected.name}`)
            }
          >
            Publish test event
          </Button>
        </CardHeader>
        <CardContent>
          <ToolDock
            tools={INSPECTOR_TOOLS}
            value={activeTool}
            onValueChange={setActiveTool}
            defaultEdge="bottom"
            ariaLabel="Message inspector tools"
            className="border-line bg-card-inset min-h-[340px] rounded-xl border"
          >
            <div className="mx-auto flex h-full w-full max-w-2xl flex-col justify-center gap-4 p-6 pb-20">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="tint" color={selected.accent} size="sm">
                  {selected.engine} stream
                </Badge>
                <Typography
                  as="span"
                  variant="fineprint"
                  family="mono"
                  color="muted"
                >
                  offset 4,812,094 · partition 7
                </Typography>
              </div>
              <pre className="border-line bg-card overflow-x-auto rounded-lg border p-4 font-mono text-xs leading-relaxed">
                <code>{selected.samplePayload}</code>
              </pre>
              <Typography as="p" variant="caption" color="muted">
                Drag the floating dock to any edge or use single-key shortcuts
                (V, F, R, P, T) while focused inside the inspector canvas.
              </Typography>
            </div>
          </ToolDock>
        </CardContent>
      </Card>
    </div>
  );
}
