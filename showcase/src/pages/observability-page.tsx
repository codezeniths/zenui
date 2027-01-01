import {
  Activity,
  AlertTriangle,
  Database,
  Filter,
  Layers,
  Radio,
  Rocket,
  Server,
  Terminal,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  CollapsibleDock,
  type CollapsibleDockItem,
} from "@codezeniths/zenui/dock/collapsible-dock";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@codezeniths/zenui/drawer";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@codezeniths/zenui/popover";
import { useState } from "react";

import { Alert, AlertDescription, AlertTitle } from "@codezeniths/zenui/alert";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Checkbox } from "@codezeniths/zenui/checkbox";
import { DateTimePicker } from "@codezeniths/zenui/datetime-picker";
import { GlowToggle } from "@codezeniths/zenui/toggle/glow-toggle";
import { Label } from "@codezeniths/zenui/label";
import { MotionLoader } from "@codezeniths/zenui/spinner/motion-loader";
import { RippleHopTabs } from "@codezeniths/zenui/tabs/ripple-hop-tabs";
import { ScrollArea } from "@codezeniths/zenui/scrollable";
import { TileShiftLoader } from "@codezeniths/zenui/loader/tile-shift-loader";
import { Toggle } from "@codezeniths/zenui/toggle";
import { Typography } from "@codezeniths/zenui/typography";

import { INCIDENTS, REQUEST_SERIES_24H } from "@/data/mock-world";

interface LogEntry {
  id: string;
  ts: string;
  level: "INFO" | "WARN" | "ERROR";
  service: string;
  message: string;
  traceId: string;
  region: string;
  durationMs: number;
}

const LOG_ENTRIES: readonly LogEntry[] = [
  {
    id: "log_1",
    ts: "14:24:09.118",
    level: "INFO",
    service: "checkout-api",
    message: "POST /v1/orders 201 created order ord_90142",
    traceId: "tr_8f1c0a24b9e1",
    region: "ap-south-1",
    durationMs: 18,
  },
  {
    id: "log_2",
    ts: "14:24:08.904",
    level: "WARN",
    service: "order-events",
    message: "consumer group billing-sync lag reached 1840 on partition 7",
    traceId: "tr_7a2b9c11d4f0",
    region: "ap-south-1",
    durationMs: 412,
  },
  {
    id: "log_3",
    ts: "14:24:08.412",
    level: "INFO",
    service: "orders-db",
    message: "PgBouncer pool active=148 waiting=0 idle=102",
    traceId: "tr_6c4e2d80a1b3",
    region: "ap-south-1",
    durationMs: 2,
  },
  {
    id: "log_4",
    ts: "14:24:07.881",
    level: "ERROR",
    service: "webhook-ingest",
    message: "upstream retry exhausted for merchant_442 (HTTP 504)",
    traceId: "tr_5d9f1a02c7e4",
    region: "global",
    durationMs: 3004,
  },
  {
    id: "log_5",
    ts: "14:24:07.110",
    level: "INFO",
    service: "session-cache",
    message: "GET sess:991f hit rate 99.4% over 60s window",
    traceId: "tr_4b8e3c71f2a9",
    region: "ap-south-1",
    durationMs: 1,
  },
  {
    id: "log_6",
    ts: "14:24:06.504",
    level: "INFO",
    service: "checkout-api",
    message: "GET /v1/pricing/quote 200 cache=hit",
    traceId: "tr_3e1a7f90d6c2",
    region: "ap-south-1",
    durationMs: 6,
  },
];

const DOCK_ITEMS: CollapsibleDockItem[] = [
  {
    title: "Overview",
    icon: <Activity className="size-4" aria-hidden="true" />,
    href: "/app",
  },
  {
    title: "Databases",
    icon: <Database className="size-4" aria-hidden="true" />,
    href: "/app/databases/orders-db",
  },
  {
    title: "Queues",
    icon: <Layers className="size-4" aria-hidden="true" />,
    href: "/app/queues",
  },
  {
    title: "Deployments",
    icon: <Rocket className="size-4" aria-hidden="true" />,
    href: "/app/deployments",
  },
  {
    title: "Clusters",
    icon: <Server className="size-4" aria-hidden="true" />,
    href: "/app/clusters",
  },
];

export function ObservabilityPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    () => new Date(),
  );
  const [liveTail, setLiveTail] = useState(true);
  const [errorsOnly, setErrorsOnly] = useState(false);
  const [includeInfo, setIncludeInfo] = useState(true);
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);

  const visibleLogs = LOG_ENTRIES.filter((entry) => {
    if (errorsOnly) return entry.level === "ERROR";
    if (!includeInfo && entry.level === "INFO") return false;
    return true;
  });

  const activeIncident = INCIDENTS[0];
  const maxRps = Math.max(...REQUEST_SERIES_24H.map((p) => p.rps));

  const tabs = [
    {
      id: "logs",
      title: "Live logs",
      icon: <Terminal className="size-4" aria-hidden="true" />,
      content: (
        <div className="space-y-4 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <GlowToggle
                color="emerald"
                glowIntensity="subtle"
                pressed={liveTail}
                onPressedChange={setLiveTail}
                size="sm"
              >
                <Radio className="mr-1.5 size-3.5" aria-hidden="true" />
                {liveTail ? "Live tail on" : "Paused"}
              </GlowToggle>
              <Toggle
                variant="outline"
                size="sm"
                pressed={errorsOnly}
                onPressedChange={setErrorsOnly}
              >
                <AlertTriangle className="mr-1.5 size-3.5" aria-hidden="true" />
                Errors only
              </Toggle>
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  leftIcon={<Filter className="size-3.5" aria-hidden="true" />}
                >
                  Levels
                </Button>
              </PopoverTrigger>
              <PopoverContent align="end" className="w-52 space-y-3">
                <Typography as="p" variant="label" color="heading">
                  Log levels
                </Typography>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="obs-include-info"
                    checked={includeInfo}
                    onCheckedChange={(v) => setIncludeInfo(v === true)}
                  />
                  <Label htmlFor="obs-include-info">Include INFO</Label>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <Card className="overflow-hidden">
            <CardHeader className="flex-row items-center justify-between space-y-0 pb-3">
              <div className="flex items-center gap-2.5">
                {liveTail ? (
                  <MotionLoader
                    variant="dots"
                    size={20}
                    color="emerald"
                    label="Streaming logs"
                  />
                ) : null}
                <CardTitle className="text-sm font-medium">
                  atlas-prod log stream ({visibleLogs.length} lines)
                </CardTitle>
              </div>
              <Typography as="span" variant="fineprint" family="mono" color="muted">
                Click any line for trace details
              </Typography>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[320px] border-t border-line">
                <div className="divide-line divide-y font-mono text-xs">
                  {visibleLogs.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setSelectedLog(entry)}
                      className="hover:bg-inset flex w-full flex-wrap items-baseline gap-x-3 gap-y-1 px-4 py-2.5 text-left transition-colors"
                    >
                      <span className="text-foreground-muted tabular-nums">
                        {entry.ts}
                      </span>
                      <Badge
                        variant="tint"
                        color={
                          entry.level === "ERROR"
                            ? "destructive"
                            : entry.level === "WARN"
                              ? "warning"
                              : "emerald"
                        }
                        size="sm"
                      >
                        {entry.level}
                      </Badge>
                      <span className="text-foreground-heading font-medium">
                        {entry.service}
                      </span>
                      <span className="text-foreground-muted min-w-0 flex-1 truncate">
                        {entry.message}
                      </span>
                      <span className="text-foreground-muted tabular-nums">
                        {entry.durationMs}ms
                      </span>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      ),
    },
    {
      id: "metrics",
      title: "Metrics",
      icon: <Activity className="size-4" aria-hidden="true" />,
      content: (
        <div className="space-y-4 pt-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Requests per second (24h)</CardTitle>
                <CardDescription>
                  Peak 5,190 req/s at 12:00 IST in ap-south-1
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex h-48 items-end gap-2 pt-4">
                  {REQUEST_SERIES_24H.map((point) => {
                    const pct = Math.max(12, Math.round((point.rps / maxRps) * 100));
                    return (
                      <div
                        key={point.hour}
                        className="flex flex-1 flex-col items-center gap-1.5"
                      >
                        <div
                          className="bg-emerald/75 w-full rounded-t-sm transition-all"
                          style={{ height: `${pct}%` }}
                          title={`${point.hour}: ${point.rps} req/s`}
                        />
                        <Typography
                          as="span"
                          variant="fineprint"
                          family="mono"
                          color="muted"
                          className="hidden sm:inline"
                        >
                          {point.hour.slice(0, 2)}
                        </Typography>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Telemetry ingestion</CardTitle>
                <CardDescription>
                  Collector lag under 120 ms across all zones.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center gap-3 py-6">
                <TileShiftLoader
                  size="sm"
                  finish="matte"
                  color="emerald"
                  label="Aggregating telemetry"
                />
                <Typography
                  as="p"
                  variant="caption"
                  family="mono"
                  color="muted"
                >
                  42.8k spans / min
                </Typography>
              </CardContent>
            </Card>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Typography as="h1" variant="h2">
            Observability
          </Typography>
          <Typography as="p" variant="paragraph" color="muted" className="mt-1">
            Inspect metrics, active incidents, and structured logs across your
            production workloads.
          </Typography>
        </div>

        <DateTimePicker
          selected={selectedDate}
          onSelect={setSelectedDate}
          placeholder="Select time window"
        />
      </div>

      {activeIncident ? (
        <Alert color="warning">
          <AlertTitle>{activeIncident.title}</AlertTitle>
          <AlertDescription>{activeIncident.summary}</AlertDescription>
        </Alert>
      ) : null}

      <RippleHopTabs items={tabs} defaultValue="logs" tone="emerald" />

      <div className="flex items-center justify-between pt-2">
        <Typography as="span" variant="caption" color="muted">
          Quick jump between workspace services:
        </Typography>
        <CollapsibleDock
          items={DOCK_ITEMS}
          orientation="horizontal"
          expandSide="left"
          triggerLabel="Open quick navigation"
        />
      </div>

      <Drawer
        open={selectedLog !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedLog(null);
        }}
      >
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle className="font-mono">
              {selectedLog?.service} · {selectedLog?.traceId}
            </DrawerTitle>
            <DrawerDescription>
              {selectedLog?.ts} · {selectedLog?.region} ·{" "}
              {selectedLog?.durationMs} ms
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody className="space-y-3">
            <pre className="border-line bg-card-inset overflow-x-auto rounded-lg border p-4 font-mono text-xs leading-relaxed">
              <code>
                {selectedLog ? JSON.stringify(selectedLog, null, 2) : ""}
              </code>
            </pre>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button type="button" variant="outline" size="sm">
                Close
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
