import {
  Card,
  CardContent,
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

import { ArrowRight } from "lucide-react";
import { BackgroundRippleEffect } from "@codezeniths/zenui/background/background-ripple-effect";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { CardSpotlight } from "@codezeniths/zenui/card/card-spotlight";
import { Container } from "@codezeniths/zenui/container";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { OpacityCarousel } from "@codezeniths/zenui/carousel/opacity-carousel";
import { SpotlightTabs } from "@codezeniths/zenui/tabs/spotlight-tabs";
import { Typography } from "@codezeniths/zenui/typography";

import { CodeCard, ServiceClosingCta } from "@/sections/product-helpers";
import { REGIONS } from "@/data/mock-world";

const DATA_STRUCTURES = [
  {
    id: "strings",
    title: "Strings",
    code: `await redis.set("session:usr_aarav", JSON.stringify(payload), { ex: 3600 });
const raw = await redis.get("session:usr_aarav");`,
  },
  {
    id: "hashes",
    title: "Hashes",
    code: `await redis.hSet("cart:ord_921", { sku: "scale-node", qty: "2" });
const cart = await redis.hGetAll("cart:ord_921");`,
  },
  {
    id: "sorted",
    title: "Sorted Sets",
    code: `await redis.zAdd("leaderboard:ap-south-1", [{ score: 4820, value: "checkout-api" }]);
const top = await redis.zRangeWithScores("leaderboard:ap-south-1", 0, 5, { REV: true });`,
  },
  {
    id: "streams",
    title: "Streams",
    code: `await redis.xAdd("stream:ticks", "*", { service: "orders-db", lagMs: "2.4" });`,
  },
] as const;

const PATTERNS = [
  {
    title: "Sliding-window rate limits",
    metric: "0.38 ms",
    body: "Enforce per-API-key quotas right beside your edge workers with atomic Lua scripts.",
  },
  {
    title: "Session store",
    metric: "99.4% hit",
    body: "Active-passive session cache (session-cache) keeps checkout auth sub-millisecond.",
  },
  {
    title: "Hot-row read cache",
    metric: "14x fewer DB reads",
    body: "Cache read-heavy catalog queries with TTL jitter and instant invalidation channels.",
  },
  {
    title: "Distributed locks",
    metric: "Atomic SET NX",
    body: "Guard scheduled cron jobs and billing reconciliation against duplicate execution.",
  },
] as const;

export function RedisPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Centered Hero with BackgroundRippleEffect + latency table */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <BackgroundRippleEffect
          variant="rose"
          className="pointer-events-none absolute inset-0 size-full opacity-55"
        />
        <div
          aria-hidden="true"
          className="from-background via-background/30 pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t to-transparent"
        />
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
          className="z-raised relative"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <Badge variant="tint" color="rose" dot className="font-mono">
              Redis 7.4 · session-cache · 0.42 ms p99
            </Badge>
            <Typography as="h1" variant="display" className="text-balance">
              Cache at memory speed in every region
            </Typography>
            <Typography as="p" variant="lead" color="muted" className="max-w-2xl">
              Durable, low-latency Redis clusters for sessions, rate limits,
              leaderboards, and streaming queues with zero shard babysitting.
            </Typography>
            <div className="flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="primary">
                <Link to="/app/new" className="inline-flex items-center gap-2">
                  Provision Redis
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/docs">View client guides</Link>
              </Button>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-3xl">
            <Card className="border-line bg-card shadow-float overflow-hidden rounded-2xl border">
              <CardHeader className="border-line bg-section border-b px-5 py-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-mono text-sm">
                    Latency by region (GET 256B)
                  </CardTitle>
                  <Badge variant="tint" color="rose" className="font-mono">
                    p99 read
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Region</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead className="text-right">Local p99</TableHead>
                        <TableHead className="text-right">From Mumbai</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {REGIONS.map((r) => (
                        <TableRow key={r.id}>
                          <TableCell className="font-mono text-xs">
                            {r.id}
                          </TableCell>
                          <TableCell>{r.label}</TableCell>
                          <TableCell className="text-right font-mono text-xs tabular-nums">
                            0.42 ms
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs tabular-nums">
                            {r.latencyMs} ms
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* Capabilities with CardSpotlight (rose, max 3 cards) */}
      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-7xl space-y-8">
            <div className="max-w-2xl space-y-2">
              <Typography as="h2" variant="h2">
                Built for hot keys and traffic bursts
              </Typography>
              <Typography as="p" variant="paragraph" color="muted">
                Automatic failover, AOF persistence, and live keyspace telemetry.
              </Typography>
            </div>
            <Grid cols={3} gap="lg">
              {[
                {
                  title: "Automatic persistence",
                  body: "Dual AOF + RDB snapshots keep session state intact across node upgrades.",
                },
                {
                  title: "Private VPC peering",
                  body: "Talk directly from checkout-api and orders-db without crossing the public internet.",
                },
                {
                  title: "Eviction insights",
                  body: "Inspect hit rates, memory fragmentation, and top key prefixes in real time.",
                },
              ].map((item) => (
                <CardSpotlight key={item.title} tone="rose" className="p-6">
                  <Typography as="h3" variant="h5">
                    {item.title}
                  </Typography>
                  <Typography as="p" variant="caption" color="muted" className="mt-2">
                    {item.body}
                  </Typography>
                </CardSpotlight>
              ))}
            </Grid>
          </div>
        </Container>
      </section>

      {/* Data structure snippets with SpotlightTabs */}
      <section className="py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="space-y-2 text-center">
              <Typography as="h2" variant="h2">
                Native data structures
              </Typography>
              <Typography as="p" variant="paragraph" color="muted">
                Works with ioredis, node-redis, redis-py, and go-redis unchanged.
              </Typography>
            </div>
            <SpotlightTabs
              tone="rose"
              defaultValue="strings"
              items={DATA_STRUCTURES.map((ds) => ({
                id: ds.id,
                title: ds.title,
                content: <CodeCard label={ds.title} code={ds.code} className="mt-4" />,
              }))}
            />
          </div>
        </Container>
      </section>

      {/* Use cases with OpacityCarousel */}
      <section className="border-line bg-section border-t py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-6xl space-y-8">
            <Typography as="h2" variant="h2">
              Common caching patterns
            </Typography>
            <div className="relative overflow-hidden sm:overflow-visible sm:px-12">
              <OpacityCarousel>
                <CarouselContent className="-ml-4">
                  {PATTERNS.map((p) => (
                    <CarouselItem key={p.title} className="pl-4 md:basis-1/2">
                      <Card className="h-full">
                        <CardHeader>
                          <Badge variant="tint" color="rose" className="w-fit font-mono">
                            {p.metric}
                          </Badge>
                          <CardTitle>{p.title}</CardTitle>
                          <CardDescription>{p.body}</CardDescription>
                        </CardHeader>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:inline-flex" />
                <CarouselNext className="hidden sm:inline-flex" />
              </OpacityCarousel>
            </div>
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Cut p99 API latency under a millisecond"
        primaryLabel="Launch Redis cluster"
        primaryTo="/app/new"
      />
    </div>
  );
}
