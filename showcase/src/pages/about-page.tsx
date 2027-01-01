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

import { AmbientGlowCard } from "@codezeniths/zenui/card/ambient-glow";
import { Badge } from "@codezeniths/zenui/badge";
import { Container } from "@codezeniths/zenui/container";
import { DiaTextReveal } from "@codezeniths/zenui/typography/dia-text-reveal";
import { Grid } from "@codezeniths/zenui/grid";
import { ShapeHero } from "@codezeniths/zenui/background/shape-hero";
import { Typography } from "@codezeniths/zenui/typography";
import { WheelCarousel } from "@codezeniths/zenui/carousel/wheel-carousel";

const TIMELINE = [
  { year: "2024", title: "Private VPC foundation", body: "First regional control plane went live in Mumbai." },
  { year: "2025", title: "Data & messaging layer", body: "Added managed Postgres, Redis, Kafka, and RabbitMQ." },
  { year: "2026", title: "Platform engineering suite", body: "Shipped Kubernetes, Terraform state, and registry signing." },
  { year: "2027", title: "Unified AI inference", body: "Private open-weight models co-located next to pgvector." },
] as const;

export function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <div className="h-[520px] w-full overflow-hidden">
        <ShapeHero
          title="Infrastructure should feel quiet"
          description="Built by a small team obsessed with predictable latency, clear defaults, and honest interfaces."
        />
      </div>

      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-5xl space-y-10">
            <DiaTextReveal once text="Clarity over cleverness." />
            <Grid cols={3} gap="lg">
              {[
                {
                  title: "One control plane",
                  body: "Fewer vendor dashboards mean fewer failure modes during incidents.",
                },
                {
                  title: "Explicit safety rails",
                  body: "Human confirmation for destructive applies and reversible grace windows everywhere else.",
                },
                {
                  title: "Respect user focus",
                  body: "No blinking alerts when systems are green; signal only when action matters.",
                },
              ].map((p) => (
                <AmbientGlowCard key={p.title} className="p-6">
                  <Typography as="h2" variant="h5">
                    {p.title}
                  </Typography>
                  <Typography as="p" variant="caption" color="muted" className="mt-2">
                    {p.body}
                  </Typography>
                </AmbientGlowCard>
              ))}
            </Grid>
          </div>
        </Container>
      </section>

      <section className="overflow-x-clip py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-4xl space-y-8">
            <Typography as="h2" variant="h2" align="center">
              Timeline
            </Typography>
            <div className="relative overflow-hidden sm:overflow-visible sm:px-12">
              <WheelCarousel>
                <CarouselContent>
                  {TIMELINE.map((item) => (
                    <CarouselItem key={item.year}>
                      <Card className="mx-auto max-w-md">
                        <CardHeader>
                          <Badge variant="tint" color="primary" className="w-fit font-mono">
                            {item.year}
                          </Badge>
                          <CardTitle>{item.title}</CardTitle>
                          <CardDescription>{item.body}</CardDescription>
                        </CardHeader>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:inline-flex" />
                <CarouselNext className="hidden sm:inline-flex" />
              </WheelCarousel>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
