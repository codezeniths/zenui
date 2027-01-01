import { ArrowRight, Mail } from "lucide-react";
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

import { AnimatedGridPattern } from "@codezeniths/zenui/background/animated-grid-pattern";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { CardsCarousel } from "@codezeniths/zenui/carousel/cards-carousel";
import { Container } from "@codezeniths/zenui/container";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { ShineBorderCard } from "@codezeniths/zenui/card/shine-border";
import { SwipeTabs } from "@codezeniths/zenui/tabs/swipe-tabs";
import { Typography } from "@codezeniths/zenui/typography";

import { CodeCard, ServiceClosingCta } from "@/sections/product-helpers";

const EXCHANGES = [
  {
    id: "direct",
    title: "Direct",
    code: `channel.assertExchange("jobs.direct", "direct", { durable: true });
channel.publish("jobs.direct", "email.welcome", Buffer.from(payload));`,
  },
  {
    id: "topic",
    title: "Topic",
    code: `channel.bindQueue("email-jobs", "events.topic", "order.*.paid");`,
  },
  {
    id: "fanout",
    title: "Fanout",
    code: `channel.assertExchange("invoices.fanout", "fanout", { durable: true });`,
  },
  {
    id: "headers",
    title: "Headers",
    code: `channel.bindQueue("priority-mail", "mail.headers", "", { "x-tier": "enterprise" });`,
  },
] as const;

const DLQ_STORY = [
  {
    step: "1 · Enqueue",
    title: "Job published to email-jobs",
    body: "checkout-api drops receipt jobs into the quorum queue with publisher confirms enabled.",
  },
  {
    step: "2 · Backoff",
    title: "Transient SMTP 429 retried",
    body: "Automatic exponential delay queues re-deliver after 10s, 60s, and 5m without blocking healthy workers.",
  },
  {
    step: "3 · Dead-letter",
    title: "Poison pills isolated",
    body: "After 5 failed deliveries, the message routes to email-jobs.dlq with full exception headers attached.",
  },
  {
    step: "4 · Replay",
    title: "One-click requeue",
    body: "Inspect payloads, fix the downstream issue, and shovel clean messages back into production.",
  },
] as const;

export function RabbitMqPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <AnimatedGridPattern
          variant="orange"
          fade="radial"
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
              <Badge variant="tint" color="orange" dot className="font-mono">
                RabbitMQ 4.0 · email-jobs · quorum
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Durable queues that never drop a job
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Quorum-replicated RabbitMQ brokers with flexible exchanges,
                delayed retries, and dead-letter inspection built right into the
                console.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link to="/app/queues" className="inline-flex items-center gap-2">
                    Open email-jobs
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/docs">AMQP reference</Link>
                </Button>
              </div>
            </div>

            <ShineBorderCard tone="orange" className="p-6">
              <div className="flex items-center justify-between gap-2 pb-4">
                <div className="flex items-center gap-2">
                  <Mail className="text-orange-ink size-4" aria-hidden="true" />
                  <Typography as="span" variant="h6" family="mono">
                    email-jobs
                  </Typography>
                </div>
                <Badge variant="tint" color="success" dot>
                  0 dead-letter
                </Badge>
              </div>
              <Grid cols={3} gap="sm">
                {[
                  ["Ready", "42"],
                  ["Unacked", "8"],
                  ["Consumers", "6"],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className="border-line bg-card-inset rounded-lg border p-3"
                  >
                    <Typography as="p" variant="fineprint" color="muted">
                      {label}
                    </Typography>
                    <Typography as="p" variant="h4" family="mono" className="tabular-nums">
                      {val}
                    </Typography>
                  </div>
                ))}
              </Grid>
              <div className="border-line mt-4 space-y-2 border-t pt-4 text-xs">
                <div className="flex justify-between font-mono">
                  <span className="text-foreground-muted">Ack rate</span>
                  <span>184 / s</span>
                </div>
                <div className="flex justify-between font-mono">
                  <span className="text-foreground-muted">Retry policy</span>
                  <span>10s → 60s → 5m → DLQ</span>
                </div>
              </div>
            </ShineBorderCard>
          </div>
        </Container>
      </section>

      {/* Exchange types with SwipeTabs */}
      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="space-y-2 text-center">
              <Typography as="h2" variant="h2">
                Route with every AMQP exchange
              </Typography>
              <Typography as="p" variant="paragraph" color="muted">
                Direct, topic, fanout, and header bindings configured declaratively.
              </Typography>
            </div>
            <SwipeTabs
              tone="orange"
              defaultValue="direct"
              items={EXCHANGES.map((ex) => ({
                id: ex.id,
                title: ex.title,
                content: <CodeCard label={`${ex.title} exchange`} code={ex.code} className="mt-4" />,
              }))}
            />
          </div>
        </Container>
      </section>

      {/* Retry & DLQ story with CardsCarousel */}
      <section className="overflow-x-clip py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="space-y-3">
              <Typography as="h2" variant="h2">
                Retry and dead-letter workflow
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Swipe through how transient failures stay isolated and poison
                messages wait cleanly for inspection.
              </Typography>
            </div>
            <div className="relative overflow-hidden sm:overflow-visible sm:px-10">
              <CardsCarousel>
                <CarouselContent>
                  {DLQ_STORY.map((s) => (
                    <CarouselItem key={s.step}>
                      <Card className="min-h-48">
                        <CardHeader>
                          <Badge variant="tint" color="orange" className="w-fit font-mono">
                            {s.step}
                          </Badge>
                          <CardTitle>{s.title}</CardTitle>
                          <CardDescription>{s.body}</CardDescription>
                        </CardHeader>
                        <CardContent />
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:inline-flex" />
                <CarouselNext className="hidden sm:inline-flex" />
              </CardsCarousel>
            </div>
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Move background jobs to quorum queues"
        primaryLabel="Create RabbitMQ broker"
        primaryTo="/app/new"
      />
    </div>
  );
}
