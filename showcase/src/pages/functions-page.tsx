import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@codezeniths/zenui/carousel";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@codezeniths/zenui/table";

import { ArrowRight, Clock } from "lucide-react";
import { Badge } from "@codezeniths/zenui/badge";
import { Container } from "@codezeniths/zenui/container";
import { FadeCarousel } from "@codezeniths/zenui/carousel/fade-carousel";
import { InteractiveHoverButton } from "@codezeniths/zenui/button/interactive-hover-button";
import { LightRays } from "@codezeniths/zenui/background/light-rays";
import { Link } from "react-router";
import { NeonWaveTabs } from "@codezeniths/zenui/tabs/neon-wave-tabs";
import { Typography } from "@codezeniths/zenui/typography";

import { CodeCard, MetricTiles, ServiceClosingCta } from "@/sections/product-helpers";
import { REGIONS } from "@/data/mock-world";

const TRIGGERS = [
  {
    id: "http",
    title: "HTTP",
    code: `export default async function handler(req: Request) {
  const { orderId } = await req.json();
  return Response.json({ ok: true, region: "ap-south-1", orderId });
}`,
  },
  {
    id: "cron",
    title: "Scheduled",
    code: `// Runs daily at 02:00 IST across ap-south-1
export const schedule = "30 20 * * *";

export async function run() {
  await pruneExpiredSessions();
}`,
  },
  {
    id: "queue",
    title: "Queue",
    code: `export async function onMessage(msg: { id: string; to: string }) {
  await sendReceipt(msg.id, msg.to);
}`,
  },
  {
    id: "storage",
    title: "Storage",
    code: `export async function onUpload(objectKey: string) {
  await generateThumbnails(objectKey, [320, 960]);
}`,
  },
] as const;

const LIMITS = [
  ["Cold start (p50)", "6.4 ms"],
  ["Execution timeout", "60 s (HTTP) · 15 m (cron)"],
  ["Memory per isolate", "128 MB – 2 GB"],
  ["Request payload", "10 MB"],
  ["Concurrent isolates", "10,000 / project"],
] as const;

export function FunctionsPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <LightRays
          variant="cyan"
          count={5}
          className="pointer-events-none absolute inset-0 size-full opacity-55"
        />
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
          className="z-raised relative"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <Badge variant="tint" color="cyan" dot className="font-mono">
                Edge Functions · cron &amp; triggers · 14 ms global
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Run TypeScript and Rust beside every user
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Zero-config HTTP handlers, scheduled cron jobs, and queue
                consumers running in isolated V8 sandboxes near your traffic.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <InteractiveHoverButton asChild>
                  <Link to="/app/new" className="inline-flex items-center gap-2">
                    Deploy function
                  </Link>
                </InteractiveHoverButton>
              </div>
            </div>

            <CodeCard label="webhook-ingest.ts" code={TRIGGERS[0].code} />
          </div>

          <div className="mx-auto mt-12 max-w-7xl">
            <MetricTiles
              items={[
                { label: "Cold start", value: "6.4 ms", hint: "V8 isolate" },
                { label: "Edge PoPs", value: String(REGIONS.length), hint: "Active regions" },
                { label: "Cron accuracy", value: "< 1 s", hint: "Scheduled jobs" },
                { label: "Invocations", value: "1.8M/d", hint: "atlas-prod" },
              ]}
            />
          </div>
        </Container>
      </section>

      <section className="border-line bg-section overflow-x-clip border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="space-y-2 text-center">
              <Typography as="h2" variant="h2">
                HTTP, cron schedules, and event triggers
              </Typography>
              <Typography as="p" variant="paragraph" color="muted">
                Every scheduled job gets retries, run history, and structured logs.
              </Typography>
            </div>
            <NeonWaveTabs
              tone="cyan"
              defaultValue="http"
              items={TRIGGERS.map((t) => ({
                id: t.id,
                title: t.title,
                content: <CodeCard label={`${t.title} handler`} code={t.code} className="mt-4" />,
              }))}
            />
          </div>
        </Container>
      </section>

      <section className="overflow-x-clip py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <Typography as="h2" variant="h2">
                Runtime examples
              </Typography>
              <div className="relative overflow-hidden sm:overflow-visible sm:px-10">
                <FadeCarousel>
                  <CarouselContent>
                    {[
                      {
                        title: "Nightly invoice sweep",
                        body: "Scheduled cron runs at 02:00 IST, queries orders-db, and publishes email-jobs.",
                      },
                      {
                        title: "Signed webhook verifier",
                        body: "Validate HMAC signatures in 14 ms at the edge before forwarding to Kafka.",
                      },
                      {
                        title: "On-demand image resize",
                        body: "React to media bucket uploads and cache AVIF derivatives globally.",
                      },
                    ].map((ex) => (
                      <CarouselItem key={ex.title}>
                        <Card className="min-w-0 overflow-hidden">
                          <CardHeader>
                            <div className="text-cyan-ink inline-flex items-center gap-1.5 font-mono text-xs">
                              <Clock className="size-3.5" aria-hidden="true" />
                              Production pattern
                            </div>
                            <CardTitle>{ex.title}</CardTitle>
                            <CardDescription>{ex.body}</CardDescription>
                          </CardHeader>
                        </Card>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden sm:inline-flex" />
                  <CarouselNext className="hidden sm:inline-flex" />
                </FadeCarousel>
              </div>
            </div>

            <Card className="min-w-0 overflow-hidden">
              <CardHeader>
                <CardTitle>Runtime limits</CardTitle>
                <CardDescription>Default Scale plan quotas</CardDescription>
              </CardHeader>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Constraint</TableHead>
                    <TableHead className="text-right">Limit</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {LIMITS.map(([label, val]) => (
                    <TableRow key={label}>
                      <TableCell>{label}</TableCell>
                      <TableCell className="text-right font-mono text-xs">
                        {val}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Ship edge endpoints and cron jobs in seconds"
        primaryLabel="Create function"
        primaryTo="/app/new"
        secondaryLabel="Check limits docs"
      />
      <span className="sr-only">
        <ArrowRight aria-hidden="true" />
      </span>
    </div>
  );
}
