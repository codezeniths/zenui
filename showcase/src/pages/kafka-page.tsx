import { Activity, ArrowRight } from "lucide-react";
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

import { BackgroundPaths } from "@codezeniths/zenui/background/background-paths";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { GooeyTabs } from "@codezeniths/zenui/tabs/gooey-tabs";
import { GradientWashCard } from "@codezeniths/zenui/card/gradient-wash";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { ParallaxCarousel } from "@codezeniths/zenui/carousel/parallax-carousel";
import { Typography } from "@codezeniths/zenui/typography";

import { CodeCard, MetricTiles, ServiceClosingCta } from "@/sections/product-helpers";

const STREAM_CODE = [
  {
    id: "producer",
    title: "Producer",
    code: `await producer.send({
  topic: "order-events",
  messages: [{ key: order.id, value: JSON.stringify(order) }],
});`,
  },
  {
    id: "consumer",
    title: "Consumer",
    code: `await consumer.subscribe({ topic: "order-events", fromBeginning: false });
await consumer.run({
  eachMessage: async ({ partition, message }) => {
    await indexOrder(partition, message.value);
  },
});`,
  },
  {
    id: "streams",
    title: "Compaction",
    code: `vfy kafka topic alter order-events \\
  --partitions 12 \\
  --retention-ms 604800000 \\
  --cleanup-policy delete`,
  },
] as const;

const PATTERNS = [
  {
    title: "Event-driven orders",
    label: "14.2k msg/s",
    body: "Fan out checkout completions to billing, inventory, and notifications independently.",
  },
  {
    title: "Change data capture",
    label: "orders-db → Kafka",
    body: "Stream row changes from Postgres into partitioned Kafka topics with zero polling.",
  },
  {
    title: "Real-time analytics",
    label: "12 partitions",
    body: "Feed rolling aggregations and anomaly detectors with deterministic key ordering.",
  },
  {
    title: "Audit replay",
    label: "7-day retention",
    body: "Rewind consumer offsets safely to recover downstream services after schema fixes.",
  },
] as const;

export function KafkaPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Split/flow hero with BackgroundPaths */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <BackgroundPaths
          variant="violet"
          className="pointer-events-none absolute inset-0 size-full opacity-60"
        >
          {null}
        </BackgroundPaths>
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
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="max-w-3xl space-y-5">
              <Badge variant="tint" color="violet" dot className="font-mono">
                Kafka · order-events · 14.2k msg/s
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Event streams without broker babysitting
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Serverless Kafka topics with schema validation, elastic
                partitions, and instant consumer lag telemetry.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link to="/app/queues" className="inline-flex items-center gap-2">
                    Inspect order-events
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/docs">Kafka docs</Link>
                </Button>
              </div>
            </div>

            {/* Topic flow diagram panel with GradientWashCard */}
            <GradientWashCard tone="violet" className="p-6">
              <Grid cols={3} gap="md" className="items-center">
                <div className="border-line bg-card rounded-xl border p-4">
                  <Typography as="p" variant="fineprint" color="muted" family="mono">
                    PRODUCERS
                  </Typography>
                  <Typography as="p" variant="h6" className="mt-1 font-mono">
                    checkout-api
                  </Typography>
                  <Typography as="p" variant="caption" color="muted">
                    6–24 replicas · 14.2k events/s
                  </Typography>
                </div>
                <div className="border-violet-muted bg-violet-subtle text-violet-ink rounded-xl border p-4 text-center">
                  <div className="inline-flex items-center gap-2 font-mono text-sm font-semibold">
                    <Activity className="size-4" aria-hidden="true" />
                    order-events
                  </div>
                  <Typography as="p" variant="caption" color="inherit" className="mt-1 font-mono">
                    12 partitions · 7d retention
                  </Typography>
                </div>
                <div className="border-line bg-card rounded-xl border p-4">
                  <Typography as="p" variant="fineprint" color="muted" family="mono">
                    CONSUMERS
                  </Typography>
                  <Typography as="p" variant="h6" className="mt-1 font-mono">
                    billing · search · audit
                  </Typography>
                  <Typography as="p" variant="caption" color="muted">
                    INC-2026-142 draining lag (1,840)
                  </Typography>
                </div>
              </Grid>
            </GradientWashCard>

            <MetricTiles
              items={[
                { label: "Sustained ingress", value: "14.2k/s", hint: "ap-south-1" },
                { label: "Produce p99", value: "6.8 ms", hint: "acks=all" },
                { label: "Partitions", value: "12", hint: "Auto-balanced" },
                { label: "Active lag", value: "1,840", hint: "Partition 7" },
              ]}
            />
          </div>
        </Container>
      </section>

      {/* Producer / Consumer code with GooeyTabs */}
      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="space-y-2 text-center">
              <Typography as="h2" variant="h2">
                Produce, consume, and replay
              </Typography>
              <Typography as="p" variant="paragraph" color="muted">
                Standard Kafka wire protocol with SASL/SCRAM and mTLS.
              </Typography>
            </div>
            <GooeyTabs
              tone="violet"
              defaultValue="producer"
              items={STREAM_CODE.map((item) => ({
                id: item.id,
                title: item.title,
                content: <CodeCard label={item.title} code={item.code} className="mt-4" />,
              }))}
            />
          </div>
        </Container>
      </section>

      {/* Patterns with ParallaxCarousel */}
      <section className="py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-6xl space-y-8">
            <Typography as="h2" variant="h2">
              Streaming architectures
            </Typography>
            <div className="relative overflow-hidden sm:overflow-visible sm:px-12">
              <ParallaxCarousel>
                <CarouselContent className="-ml-4">
                  {PATTERNS.map((p) => (
                    <CarouselItem key={p.title} className="pl-4 md:basis-1/2">
                      <Card className="h-full overflow-hidden">
                        <CardHeader data-parallax-layer="">
                          <Badge variant="tint" color="violet" className="w-fit font-mono">
                            {p.label}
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
              </ParallaxCarousel>
            </div>
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Stream production events without ZooKeeper"
        primaryLabel="Create Kafka topic"
        primaryTo="/app/new"
      />
    </div>
  );
}
