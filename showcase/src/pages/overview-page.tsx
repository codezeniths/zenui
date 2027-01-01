import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@codezeniths/zenui/alert";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Inbox,
  Plus,
  RefreshCw,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@codezeniths/zenui/table";
import { useEffect, useState } from "react";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Grid } from "@codezeniths/zenui/grid";
import { GyroLoader } from "@codezeniths/zenui/loader/gyro-loader";
import { Link } from "react-router";
import { Progress } from "@codezeniths/zenui/progress";
import { Skeleton } from "@codezeniths/zenui/skeleton";
import { Typography } from "@codezeniths/zenui/typography";

import {
  ACTIVITY_FEED,
  CORE_RESOURCES,
  type DataPanelState,
  INCIDENTS,
  INVOICES,
  ORG,
  OVERVIEW_STATS,
  REQUEST_SERIES_24H,
} from "@/data/mock-world";

const MAX_RPS = Math.max(...REQUEST_SERIES_24H.map((d) => d.rps));

export function OverviewPage() {
  const [booting, setBooting] = useState(true);
  const [panelState, setPanelState] = useState<DataPanelState>("filled");

  useEffect(() => {
    const timer = window.setTimeout(() => setBooting(false), 450);
    return () => window.clearTimeout(timer);
  }, []);

  if (booting) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <GyroLoader
          title="Loading atlas-prod..."
          subtitle="Fetching live metrics from ap-south-1"
          color="primary"
        />
      </div>
    );
  }

  const activeIncident = INCIDENTS.find((i) => i.status === "monitoring");
  const upcomingInvoice = INVOICES[0];

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      {/* Page header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Typography as="h1" variant="h3">
              atlas-prod
            </Typography>
            <Badge variant="tint" color="info" className="font-mono">
              {ORG.defaultRegion}
            </Badge>
            <Badge variant="tint" color="success" dot>
              Operational
            </Badge>
          </div>
          <Typography as="p" variant="caption" color="muted">
            {ORG.name} · {CORE_RESOURCES.length} active resources · updated just
            now
          </Typography>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="border-line bg-section inline-flex items-center rounded-lg border p-0.5"
            role="group"
            aria-label="Data view state"
          >
            {(["filled", "loading", "empty", "error"] as const).map((st) => (
              <Button
                key={st}
                type="button"
                variant={panelState === st ? "primary" : "ghost"}
                size="xs"
                onClick={() => setPanelState(st)}
                className="capitalize"
              >
                {st}
              </Button>
            ))}
          </div>
          <Button asChild size="sm" variant="primary" className="gap-1.5">
            <Link to="/app/new">
              <Plus className="size-4" aria-hidden="true" />
              New resource
            </Link>
          </Button>
        </div>
      </div>

      {/* Incident notice when present */}
      {activeIncident && panelState === "filled" ? (
        <Alert color="warning">
          <AlertTitle className="flex flex-wrap items-center gap-2">
            <span>{activeIncident.title}</span>
            <Badge variant="tint" color="warning" className="font-mono">
              {activeIncident.id}
            </Badge>
          </AlertTitle>
          <AlertDescription>{activeIncident.summary}</AlertDescription>
        </Alert>
      ) : null}

      {/* Four stat cards */}
      <Grid cols={4} gap="md">
        {panelState === "loading"
          ? OVERVIEW_STATS.map((stat) => (
              <Card key={stat.id}>
                <CardContent className="space-y-2.5 p-4">
                  <Skeleton className="h-3.5 w-24" />
                  <Skeleton className="h-7 w-20" />
                  <Skeleton className="h-3 w-36" />
                </CardContent>
              </Card>
            ))
          : OVERVIEW_STATS.map((stat) => (
              <Card key={stat.id}>
                <CardContent className="space-y-1.5 p-4">
                  <Typography as="p" variant="caption" color="muted">
                    {stat.label}
                  </Typography>
                  <div className="flex items-baseline justify-between gap-2">
                    <Typography
                      as="p"
                      variant="h3"
                      family="mono"
                      className="tabular-nums"
                    >
                      {panelState === "empty" ? "—" : stat.value}
                    </Typography>
                    {panelState === "filled" ? (
                      <Badge variant="tint" color="secondary" className="font-mono">
                        {stat.delta}
                      </Badge>
                    ) : null}
                  </div>
                  <Typography
                    as="p"
                    variant="fineprint"
                    family="mono"
                    color="muted"
                  >
                    {stat.hint}
                  </Typography>
                </CardContent>
              </Card>
            ))}
      </Grid>

      {/* Request chart + Monthly spend */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="text-base">Request volume (24h)</CardTitle>
                <CardDescription>
                  Combined edge and container ingress · ap-south-1
                </CardDescription>
              </div>
              <Badge variant="tint" color="info" className="font-mono">
                Peak 5,190 rps
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {panelState === "loading" ? (
              <Skeleton className="h-44 w-full rounded-lg" />
            ) : panelState === "error" ? (
              <Alert color="destructive">
                <AlertTitle>Metrics query timed out</AlertTitle>
                <AlertDescription className="flex flex-wrap items-center justify-between gap-3">
                  <span>Telemetry collector returned HTTP 504 (ap-south-1).</span>
                  <Button
                    type="button"
                    size="xs"
                    variant="outline"
                    onClick={() => setPanelState("filled")}
                    className="gap-1.5"
                  >
                    <RefreshCw className="size-3.5" aria-hidden="true" />
                    Retry
                  </Button>
                </AlertDescription>
              </Alert>
            ) : panelState === "empty" ? (
              <div className="border-line bg-card-inset flex h-44 flex-col items-center justify-center gap-2 rounded-lg border border-dashed text-center">
                <Inbox
                  className="text-foreground-muted size-5"
                  aria-hidden="true"
                />
                <Typography as="p" variant="caption" color="muted">
                  No ingress traffic recorded yet.
                </Typography>
              </div>
            ) : (
              <div className="space-y-2">
                <div
                  className="border-line bg-card-inset flex h-44 items-end gap-2 rounded-lg border px-4 pt-6 pb-3"
                  role="img"
                  aria-label="Bar chart showing 24-hour request volume peaking at 5,190 requests per second at 12:00"
                >
                  {REQUEST_SERIES_24H.map((point) => {
                    const heightPct = Math.round((point.rps / MAX_RPS) * 100);
                    return (
                      <div
                        key={point.hour}
                        className="flex flex-1 flex-col items-center gap-1.5"
                      >
                        <div className="flex h-28 w-full items-end">
                          <div
                            title={`${point.hour}: ${point.rps.toLocaleString()} rps`}
                            className="bg-primary/80 hover:bg-primary w-full rounded-t-sm transition-colors"
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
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
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Monthly spend</CardTitle>
            <CardDescription>
              {upcomingInvoice
                ? `Next invoice ${upcomingInvoice.id} · ${upcomingInvoice.issuedAt}`
                : "Current billing period"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {panelState === "loading" ? (
              <div className="space-y-3">
                <Skeleton className="h-8 w-28" />
                <Skeleton className="h-2.5 w-full" />
                <Skeleton className="h-20 w-full" />
              </div>
            ) : (
              <>
                <div className="flex items-baseline justify-between">
                  <Typography
                    as="p"
                    variant="h2"
                    family="mono"
                    className="tabular-nums"
                  >
                    ${panelState === "empty" ? "0" : "482"}
                  </Typography>
                  <Typography
                    as="span"
                    variant="caption"
                    family="mono"
                    color="muted"
                    className="tabular-nums"
                  >
                    of $750 budget
                  </Typography>
                </div>
                <Progress
                  value={panelState === "empty" ? 0 : 64}
                  aria-label="Monthly budget progress"
                />
                <div className="border-line space-y-2 border-t pt-3">
                  {CORE_RESOURCES.slice(0, 3).map((res) => (
                    <div
                      key={res.id}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="text-foreground-muted font-mono">
                        {res.name}
                      </span>
                      <span className="font-mono tabular-nums">
                        ${panelState === "empty" ? "0" : res.monthlyCostUsd}
                      </span>
                    </div>
                  ))}
                </div>
                <Button asChild variant="outline" size="sm" className="w-full">
                  <Link to="/app/billing">Open billing</Link>
                </Button>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Resource table + Activity feed */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Resources</CardTitle>
            <CardDescription>
              Provisioned databases, caches, streams, storage, and services
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {panelState === "loading" ? (
              <div className="space-y-3 p-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-9 w-full" />
                ))}
              </div>
            ) : panelState === "error" ? (
              <div className="p-5">
                <Alert color="destructive">
                  <AlertTitle>Unable to load resources</AlertTitle>
                  <AlertDescription>
                    Control plane API did not respond. Retry in a moment.
                  </AlertDescription>
                </Alert>
              </div>
            ) : panelState === "empty" ? (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                <Inbox
                  className="text-foreground-muted size-6"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <Typography as="p" variant="paragraph" weight="medium">
                    No resources in this project
                  </Typography>
                  <Typography as="p" variant="caption" color="muted">
                    Create your first database, cache, or container service.
                  </Typography>
                </div>
                <Button asChild size="sm" variant="primary">
                  <Link to="/app/new">Create resource</Link>
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Service</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Usage</TableHead>
                      <TableHead className="text-right">Cost</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {CORE_RESOURCES.map((res) => (
                      <TableRow key={res.id}>
                        <TableCell className="font-mono text-sm font-medium">
                          {res.detailRoute ? (
                            <Link
                              to={res.detailRoute}
                              className="hover:text-primary-ink inline-flex items-center gap-1 transition-colors"
                            >
                              {res.name}
                              <ArrowUpRight
                                className="text-foreground-muted size-3.5"
                                aria-hidden="true"
                              />
                            </Link>
                          ) : (
                            res.name
                          )}
                        </TableCell>
                        <TableCell>
                          <Badge variant="tint" color={res.accent} dot>
                            {res.serviceName}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {res.status === "healthy" ? (
                            <span className="text-success-ink inline-flex items-center gap-1.5 text-xs font-medium">
                              <CheckCircle2
                                className="size-3.5"
                                aria-hidden="true"
                              />
                              Healthy
                            </span>
                          ) : (
                            <span className="text-warning-ink inline-flex items-center gap-1.5 text-xs font-medium">
                              <AlertTriangle
                                className="size-3.5"
                                aria-hidden="true"
                              />
                              Monitoring
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="font-mono text-xs tabular-nums">
                          {res.primaryMetric}
                        </TableCell>
                        <TableCell className="text-right font-mono text-xs tabular-nums">
                          ${res.monthlyCostUsd}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent activity</CardTitle>
            <CardDescription>Audit events across atlas-prod</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3.5">
            {panelState === "loading"
              ? Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-10 w-full" />
                ))
              : panelState === "empty"
                ? (
                    <Typography as="p" variant="caption" color="muted">
                      No recent activity yet.
                    </Typography>
                  )
                : ACTIVITY_FEED.map((event) => (
                    <div
                      key={event.id}
                      className="border-line flex flex-col gap-0.5 border-b pb-3 last:border-b-0 last:pb-0"
                    >
                      <Typography as="p" variant="caption">
                        <span className="font-medium">{event.actor}</span>{" "}
                        <span className="text-foreground-muted">
                          {event.action}
                        </span>{" "}
                        <span className="font-mono text-xs">
                          {event.target}
                        </span>
                      </Typography>
                      <Typography
                        as="p"
                        variant="fineprint"
                        family="mono"
                        color="muted"
                      >
                        {event.timeAgo}
                      </Typography>
                    </div>
                  ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
