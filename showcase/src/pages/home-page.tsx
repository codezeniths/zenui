import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Blocks,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  Layers,
  Package,
  Rocket,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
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
} from "@codezeniths/zenui/carousel";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@codezeniths/zenui/table";

import { AnimatedGradientText } from "@codezeniths/zenui/typography/animated-gradient-text";
import { BackgroundBeams } from "@codezeniths/zenui/background/background-beams";
import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { FloatingDock } from "@codezeniths/zenui/dock/floating-dock";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { MagicCard } from "@codezeniths/zenui/card/magic-card";
import { MarqueeCarousel } from "@codezeniths/zenui/carousel/marquee-carousel";
import { Progress } from "@codezeniths/zenui/progress";
import { ShimmerButton } from "@codezeniths/zenui/button/shimmer-button";
import { Typography } from "@codezeniths/zenui/typography";

import {
  CORE_RESOURCES,
  OVERVIEW_STATS,
  SERVICES,
} from "@/data/mock-world";
import { BRAND_CLI } from "@/brand";

function serviceIcon(id: string) {
  switch (id) {
    case "postgres":
      return <Database className="size-4" aria-hidden="true" />;
    case "redis":
      return <Zap className="size-4" aria-hidden="true" />;
    case "kafka":
      return <Activity className="size-4" aria-hidden="true" />;
    case "rabbitmq":
      return <Layers className="size-4" aria-hidden="true" />;
    case "storage":
      return <Package className="size-4" aria-hidden="true" />;
    case "functions":
      return <Terminal className="size-4" aria-hidden="true" />;
    case "containers":
      return <Rocket className="size-4" aria-hidden="true" />;
    case "ai":
      return <Sparkles className="size-4" aria-hidden="true" />;
    case "kubernetes":
      return <Cpu className="size-4" aria-hidden="true" />;
    case "terraform":
      return <Blocks className="size-4" aria-hidden="true" />;
    case "delivery":
      return <CheckCircle2 className="size-4" aria-hidden="true" />;
    default:
      return <Globe className="size-4" aria-hidden="true" />;
  }
}

const STEPS = [
  {
    step: "01",
    title: "Link your repository",
    description:
      "Connect Git and pick a default region. Every branch gets isolated previews and scoped secrets.",
    command: `${BRAND_CLI} init --region ap-south-1`,
  },
  {
    step: "02",
    title: "Provision your stack",
    description:
      "Declare Postgres, Redis, Kafka, queues, storage, and compute side by side over one private network.",
    command: `${BRAND_CLI} add postgres orders-db --ha`,
  },
  {
    step: "03",
    title: "Deploy with guardrails",
    description:
      "Watch live metrics, review Terraform plans, and promote builds to production when ready.",
    command: `${BRAND_CLI} deploy --env production`,
  },
] as const;

const DOCK_ITEMS = [
  {
    title: "Postgres",
    icon: <Database className="size-4" aria-hidden="true" />,
    href: "/postgres",
  },
  {
    title: "Redis",
    icon: <Zap className="size-4" aria-hidden="true" />,
    href: "/redis",
  },
  {
    title: "Kafka",
    icon: <Activity className="size-4" aria-hidden="true" />,
    href: "/kafka",
  },
  {
    title: "Containers",
    icon: <Rocket className="size-4" aria-hidden="true" />,
    href: "/containers",
  },
  {
    title: "Kubernetes",
    icon: <Cpu className="size-4" aria-hidden="true" />,
    href: "/kubernetes",
  },
  {
    title: "AI",
    icon: <Sparkles className="size-4" aria-hidden="true" />,
    href: "/ai",
  },
];

export function HomePage() {
  return (
    <div className="bg-background text-foreground relative">
      {/* Hero section with fading beams */}
      <section className="relative overflow-hidden pt-20 pb-16 sm:pt-28 sm:pb-24">
        <BackgroundBeams
          variant="primary"
          pathOpacity={0.16}
          className="pointer-events-none absolute inset-0 size-full"
        />
        <div
          aria-hidden="true"
          className="from-background via-background/40 pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t to-transparent"
        />

        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
          className="z-raised relative"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <Badge
              variant="tint"
              color="primary"
              dot
              className="h-auto max-w-full py-1 whitespace-normal text-center font-mono sm:h-6 sm:whitespace-nowrap"
            >
              ap-south-1 · Postgres 17 GA · zero-egress storage
            </Badge>

            <Typography
              as="h1"
              variant="display"
              className="text-balance tracking-tight"
            >
              One calm control plane for{" "}
              <AnimatedGradientText as="span" variant="display" preset="horizon">
                modern infrastructure
              </AnimatedGradientText>
            </Typography>

            <Typography
              as="p"
              variant="lead"
              color="muted"
              className="max-w-2xl text-pretty"
            >
              Run Postgres, Redis, Kafka, RabbitMQ, storage, functions,
              containers, Kubernetes, Terraform, delivery, network, and AI under
              a single account and private network.
            </Typography>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <ShimmerButton asChild size="lg" variant="primary" tone="primary">
                <Link to="/sign-up" className="inline-flex items-center gap-2">
                  Start building
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </ShimmerButton>
              <Button asChild size="lg" variant="outline">
                <Link to="/app">Explore console</Link>
              </Button>
            </div>
          </div>

          {/* Live-built console preview frame using real ZenUI components */}
          <div className="mx-auto mt-14 max-w-6xl">
            <Card className="border-line bg-card shadow-float overflow-hidden rounded-2xl border">
              <div className="border-line bg-section flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <Typography
                    as="span"
                    variant="caption"
                    family="mono"
                    weight="semibold"
                  >
                    northwind-labs / atlas-prod
                  </Typography>
                  <Badge variant="tint" color="info" className="font-mono">
                    ap-south-1
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="tint" color="success" dot>
                    5 healthy
                  </Badge>
                  <Badge variant="tint" color="warning" dot>
                    1 monitoring
                  </Badge>
                </div>
              </div>

              <CardContent className="space-y-6 p-5 sm:p-6">
                <Grid cols={4} gap="md">
                  {OVERVIEW_STATS.map((stat) => (
                    <div
                      key={stat.id}
                      className="border-line bg-card-inset rounded-xl border p-4"
                    >
                      <Typography as="p" variant="caption" color="muted">
                        {stat.label}
                      </Typography>
                      <div className="mt-1 flex items-baseline justify-between gap-2">
                        <Typography
                          as="p"
                          variant="h4"
                          family="mono"
                          className="tabular-nums"
                        >
                          {stat.value}
                        </Typography>
                        <Typography
                          as="span"
                          variant="fineprint"
                          family="mono"
                          color="muted"
                        >
                          {stat.delta}
                        </Typography>
                      </div>
                    </div>
                  ))}
                </Grid>

                <div className="border-line overflow-x-auto rounded-xl border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Resource</TableHead>
                        <TableHead>Service</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Throughput</TableHead>
                        <TableHead className="text-right">Spend</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {CORE_RESOURCES.slice(0, 4).map((res) => (
                        <TableRow key={res.id}>
                          <TableCell className="font-mono text-sm font-medium">
                            {res.name}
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
                          <TableCell className="text-right font-mono text-xs tabular-nums">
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

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <div className="w-full max-w-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Typography as="span" variant="caption" color="muted">
                        Monthly budget
                      </Typography>
                      <Typography
                        as="span"
                        variant="caption"
                        family="mono"
                        className="tabular-nums"
                      >
                        $482 / $750
                      </Typography>
                    </div>
                    <Progress value={64} aria-label="Monthly budget usage" />
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link to="/app">Open live workspace</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </Container>
      </section>

      {/* Quiet service/protocol marquee strip */}
      <section className="border-line bg-section border-y py-8">
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto max-w-7xl space-y-4">
            <Typography
              as="p"
              variant="caption"
              color="muted"
              align="center"
              transform="uppercase"
              className="tracking-widest"
            >
              Twelve managed primitives on one private backbone
            </Typography>
            <MarqueeCarousel speed={0.8} startDelay={400}>
              <CarouselContent className="-ml-3">
                {SERVICES.map((svc) => (
                  <CarouselItem
                    key={svc.id}
                    className="basis-auto pl-3"
                  >
                    <Link
                      to={svc.route}
                      className="border-line bg-card hover:bg-highlight flex items-center gap-2.5 rounded-full border px-4 py-2 transition-colors"
                    >
                      <Badge variant="tint" color={svc.accent} dot>
                        {serviceIcon(svc.id)}
                        <span>{svc.shortName}</span>
                      </Badge>
                      <Typography
                        as="span"
                        variant="fineprint"
                        family="mono"
                        color="muted"
                      >
                        {svc.latencyLabel}
                      </Typography>
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </MarqueeCarousel>
          </div>
        </Container>
      </section>

      {/* Service grid with MagicCard and one featured card */}
      <section className="py-16 sm:py-24">
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="max-w-2xl space-y-3">
              <Typography as="h2" variant="h2">
                Every layer your production stack expects
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Start with a single database or container. Add queues, clusters,
                Terraform state, and inference endpoints without stitching
                vendors together.
              </Typography>
            </div>

            <Grid
              cols="none"
              gap="md"
              className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
            >
              {SERVICES.map((svc, idx) => {
                const featured = idx === 0;
                return (
                  <Link
                    key={svc.id}
                    to={svc.route}
                    className={
                      featured
                        ? "group block focus-visible:outline-none sm:col-span-2"
                        : "group block focus-visible:outline-none"
                    }
                  >
                    <MagicCard
                      tone={svc.accent}
                      className="flex h-full flex-col justify-between p-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="tint" color={svc.accent} dot>
                            {svc.shortName}
                          </Badge>
                          <Typography
                            as="span"
                            variant="fineprint"
                            family="mono"
                            color="muted"
                          >
                            {svc.uptime90d}
                          </Typography>
                        </div>

                        <div className="space-y-1.5">
                          <Typography
                            as="h3"
                            variant={featured ? "h4" : "h6"}
                          >
                            {svc.tagline}
                          </Typography>
                          <Typography
                            as="p"
                            variant="caption"
                            color="muted"
                          >
                            {svc.summary}
                          </Typography>
                        </div>
                      </div>

                      <div className="border-line mt-5 flex items-center justify-between border-t pt-3">
                        <Typography
                          as="span"
                          variant="fineprint"
                          family="mono"
                          color="muted"
                        >
                          {svc.defaultResource}
                        </Typography>
                        <ArrowRight
                          className="text-foreground-muted size-3.5 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </div>
                    </MagicCard>
                  </Link>
                );
              })}
            </Grid>
          </div>
        </Container>
      </section>

      {/* Deploy in three steps */}
      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto max-w-7xl space-y-10">
            <div className="max-w-xl space-y-3">
              <Typography as="h2" variant="h2">
                From empty repo to production in three steps
              </Typography>
              <Typography as="p" variant="paragraph" color="muted">
                Every primitive shares one CLI, one RBAC model, and one audit
                log.
              </Typography>
            </div>

            <Grid cols={3} gap="lg">
              {STEPS.map((item) => (
                <Card key={item.step} className="flex flex-col justify-between">
                  <CardHeader>
                    <Typography
                      as="span"
                      variant="caption"
                      family="mono"
                      color="muted"
                    >
                      STEP {item.step}
                    </Typography>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border-line bg-card-inset rounded-lg border px-3 py-2.5">
                      <Typography
                        as="code"
                        variant="code"
                        family="mono"
                        className="text-xs"
                      >
                        $ {item.command}
                      </Typography>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </Grid>
          </div>
        </Container>
      </section>

      {/* Closing call to action */}
      <section className="py-20 sm:py-28">
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
            <Typography as="h2" variant="h1" className="text-balance">
              Ready to simplify your infrastructure bill?
            </Typography>
            <Typography as="p" variant="lead" color="muted">
              Spin up atlas-grade Postgres, queues, and edge compute in under a
              minute.
            </Typography>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" variant="primary">
                <Link to="/sign-up">Create workspace</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/pricing">View pricing</Link>
              </Button>
            </div>
          </div>

          <div className="mt-14 flex justify-center">
            <FloatingDock items={DOCK_ITEMS} />
          </div>
        </Container>
      </section>
    </div>
  );
}
