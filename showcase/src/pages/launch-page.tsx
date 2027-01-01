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
import { lazy, Suspense } from "react";

import { Badge } from "@codezeniths/zenui/badge";
import { CometCard } from "@codezeniths/zenui/card/comet-card";
import { Container } from "@codezeniths/zenui/container";
import { CubeCarousel } from "@codezeniths/zenui/carousel/cube-carousel";
import { Link } from "react-router";
import { PulsatingButton } from "@codezeniths/zenui/button/pulsating-button";
import { TearButton } from "@codezeniths/zenui/button/tear-button";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";
import { VideoText } from "@codezeniths/zenui/typography/video-text";

const RetroGrid = lazy(() =>
  import("@codezeniths/zenui/background/retro-grid").then((m) => ({
    default: m.RetroGrid,
  })),
);

const DAYS = [
  { day: "Day 1", title: "Branchable Postgres 17 GA", body: "Copy-on-write forks in 1.8 seconds with PITR included." },
  { day: "Day 2", title: "Serverless Kafka", body: "Zero-ZooKeeper streaming with instant partition rebalancing." },
  { day: "Day 3", title: "Private AI Inference", body: "Hosted Llama and embedding endpoints next to pgvector." },
  { day: "Day 4", title: "Managed Kubernetes 1.32", body: "Clean upgrade path from Containers with autoscaling pools." },
] as const;

export function LaunchPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden py-20 sm:py-28">
        <Suspense fallback={null}>
          <div className="pointer-events-none absolute inset-0 size-full opacity-55">
            <RetroGrid variant="primary" />
          </div>
        </Suspense>
        <div
          aria-hidden="true"
          className="from-background via-background/30 pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t to-transparent"
        />
        <Container
          size="full"
          gutter="default"
          align="center"
          containerQuery={false}
          className="z-raised relative"
        >
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
            <Badge variant="tint" color="primary" dot className="font-mono">
              Launch Week · Jan 2027
            </Badge>
            <Typography as="h1" variant="display" className="text-balance">
              Five days of shipping infrastructure
            </Typography>
            <Typography as="p" variant="lead" color="muted" className="max-w-2xl">
              Follow every release from branchable Postgres to private inference
              endpoints live with the engineering team.
            </Typography>
            <PulsatingButton asChild size="lg" variant="primary">
              <Link to="/status">Join live stream</Link>
            </PulsatingButton>
          </div>
        </Container>
      </section>

      {/* Film-style headline with VideoText */}
      <section className="border-line bg-section overflow-x-clip border-y py-14">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto h-40 max-w-5xl sm:h-64">
            <VideoText src="https://cdn.magicui.design/ocean-small.webm" fontSize={18}>
              SHIP
            </VideoText>
          </div>
        </Container>
      </section>

      {/* Day-by-day CubeCarousel */}
      <section className="overflow-x-clip py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="relative overflow-hidden sm:overflow-visible sm:px-10">
              <CubeCarousel>
                <CarouselContent>
                  {DAYS.map((d) => (
                    <CarouselItem key={d.day}>
                      <Card className="flex min-h-56 flex-col justify-center p-4">
                        <CardHeader>
                          <Badge variant="tint" color="primary" className="w-fit font-mono">
                            {d.day}
                          </Badge>
                          <CardTitle>{d.title}</CardTitle>
                          <CardDescription>{d.body}</CardDescription>
                        </CardHeader>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:inline-flex" />
                <CarouselNext className="hidden sm:inline-flex" />
              </CubeCarousel>
            </div>

            <CometCard className="border-line bg-card rounded-2xl border p-8 text-center">
              <div className="space-y-4">
                <Typography as="h2" variant="h3">
                  Early-access credit
                </Typography>
                <Typography as="p" variant="caption" color="muted">
                  Tear the ticket stub below to reveal $100 in launch credits for
                  atlas-prod experiments.
                </Typography>
                <div className="flex justify-center pt-2">
                  <TearButton
                    label="LAUNCH WEEK • $100 CREDIT"
                    stubLabel="TEAR"
                    couponCode="LAUNCH-100"
                    onTear={() => toast.success("Launch credit code revealed")}
                  />
                </div>
              </div>
            </CometCard>
          </div>
        </Container>
      </section>
    </div>
  );
}
