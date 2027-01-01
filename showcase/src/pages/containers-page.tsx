import { ArrowRight, Box, Cpu, Rocket } from "lucide-react";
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

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Container } from "@codezeniths/zenui/container";
import { ExpandingTabs } from "@codezeniths/zenui/tabs/expanding-tabs";
import { Grid } from "@codezeniths/zenui/grid";
import { Interactive3DCard } from "@codezeniths/zenui/card/interactive-3d-card";
import { Interactive3DCarousel } from "@codezeniths/zenui/carousel/interactive-3d-carousel";
import { InteractiveGridPattern } from "@codezeniths/zenui/background/interactive-grid";
import { Link } from "react-router";
import { Typography } from "@codezeniths/zenui/typography";

import { CodeCard, ServiceClosingCta } from "@/sections/product-helpers";

const TEMPLATES = [
  { name: "Next.js SSR", spec: "1 vCPU · 1 GB · scale-to-zero" },
  { name: "FastAPI Worker", spec: "2 vCPU · 2 GB · GPU optional" },
  { name: "Go gRPC Service", spec: "0.5 vCPU · 512 MB · HTTP/2" },
  { name: "Node Queue Consumer", spec: "1 vCPU · 1 GB · private VPC" },
] as const;

const SCALING_MODES = [
  {
    id: "autoscale",
    title: "Autoscale",
    icon: <Rocket className="size-4" aria-hidden="true" />,
    code: `scale:\n  min_replicas: 6\n  max_replicas: 24\n  target_concurrency: 80`,
  },
  {
    id: "zero",
    title: "Scale to zero",
    icon: <Box className="size-4" aria-hidden="true" />,
    code: `scale:\n  min_replicas: 0\n  idle_timeout: 5m\n  cold_start: ~240ms`,
  },
  {
    id: "dedicated",
    title: "Dedicated CPU",
    icon: <Cpu className="size-4" aria-hidden="true" />,
    code: `compute:\n  cpu: 4\n  memory: 8Gi\n  region: ap-south-1`,
  },
] as const;

export function ContainersPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-16 sm:py-24">
        <InteractiveGridPattern
          variant="indigo"
          className="pointer-events-none absolute inset-0 size-full opacity-45"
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
              <Badge variant="tint" color="indigo" dot className="font-mono">
                Containers · checkout-api · 6–24 replicas
              </Badge>
              <Typography as="h1" variant="display" className="text-balance">
                Push a Dockerfile, get a private-networked URL
              </Typography>
              <Typography as="p" variant="lead" color="muted">
                Zero-downtime rolling deploys, autoscaling concurrency, and
                seamless upgrade path to managed Kubernetes whenever you need it.
              </Typography>
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="primary">
                  <Link to="/app/deployments" className="inline-flex items-center gap-2">
                    View checkout-api
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/kubernetes">Compare with Kubernetes</Link>
                </Button>
              </div>
            </div>

            <Interactive3DCard className="border-line bg-card shadow-float rounded-2xl border p-6">
              <div className="flex items-center justify-between pb-4">
                <Typography as="span" variant="h5" family="mono">
                  checkout-api
                </Typography>
                <Badge variant="tint" color="success" dot>
                  12 / 24 active
                </Badge>
              </div>
              <Grid cols={2} gap="sm">
                {[
                  ["Ingress", "4,820 req/s"],
                  ["p99 latency", "18.4 ms"],
                  ["CPU avg", "42%"],
                  ["Region", "ap-south-1"],
                ].map(([k, v]) => (
                  <div key={k} className="border-line bg-card-inset rounded-lg border p-3">
                    <Typography as="p" variant="fineprint" color="muted">
                      {k}
                    </Typography>
                    <Typography as="p" variant="h6" family="mono" className="tabular-nums">
                      {v}
                    </Typography>
                  </div>
                ))}
              </Grid>
            </Interactive3DCard>
          </div>
        </Container>
      </section>

      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-4xl space-y-6">
            <Typography as="h2" variant="h2" align="center">
              Elastic scaling modes
            </Typography>
            <ExpandingTabs
              tone="indigo"
              defaultValue="autoscale"
              items={SCALING_MODES.map((m) => ({
                id: m.id,
                title: m.title,
                icon: m.icon,
                content: <CodeCard label={m.title} code={m.code} className="mt-4" />,
              }))}
            />
          </div>
        </Container>
      </section>

      <section className="overflow-x-clip py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-6xl space-y-10">
            <Grid cols={3} gap="md">
              {[
                ["01 · Push", "Build from Dockerfile or Nixpacks on every push to main."],
                ["02 · Verify", "Run health probes and preview URLs before shifting traffic."],
                ["03 · Route", "Automatic TLS, HTTP/2, and private DNS across atlas-prod."],
              ].map(([title, desc]) => (
                <Card key={title}>
                  <CardHeader>
                    <CardTitle className="font-mono text-base">{title}</CardTitle>
                    <CardDescription>{desc}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </Grid>

            <div className="space-y-6">
              <Typography as="h2" variant="h2" align="center">
                Starter templates
              </Typography>
              <div className="relative overflow-hidden sm:overflow-visible sm:px-12">
                <Interactive3DCarousel>
                  <CarouselContent className="-ml-4">
                    {TEMPLATES.map((t) => (
                      <CarouselItem key={t.name} className="pl-4 md:basis-1/2">
                        <Card>
                          <CardHeader>
                            <Badge variant="tint" color="indigo" className="w-fit font-mono">
                              Template
                            </Badge>
                            <CardTitle>{t.name}</CardTitle>
                            <CardDescription className="font-mono text-xs">
                              {t.spec}
                            </CardDescription>
                          </CardHeader>
                          <CardContent />
                        </Card>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="hidden sm:inline-flex" />
                  <CarouselNext className="hidden sm:inline-flex" />
                </Interactive3DCarousel>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ServiceClosingCta
        title="Deploy your container image in under a minute"
        primaryLabel="Launch container"
        primaryTo="/app/new"
      />
    </div>
  );
}
