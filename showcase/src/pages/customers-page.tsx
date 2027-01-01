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
import { Rating, RatingItems } from "@codezeniths/zenui/rating";

import { Badge } from "@codezeniths/zenui/badge";
import { Container } from "@codezeniths/zenui/container";
import { FlipCarousel } from "@codezeniths/zenui/carousel/flip-carousel";
import { GradientButton } from "@codezeniths/zenui/button/gradient-button";
import { GradientHoverCard } from "@codezeniths/zenui/card/gradient-hover-border";
import { Grid } from "@codezeniths/zenui/grid";
import { Link } from "react-router";
import { MaskContainer } from "@codezeniths/zenui/background/mask-container";
import { TextAnimate } from "@codezeniths/zenui/typography/text-animate";
import { Typography } from "@codezeniths/zenui/typography";

const STORIES = [
  {
    company: "Northwind Labs",
    metric: "-41% infra spend",
    quote: "Consolidating Postgres, Redis, and Kafka under one control plane removed three pager rotations overnight.",
    author: "Aarav Mehta · Platform Lead",
  },
  {
    company: "Kestrel Freight",
    metric: "18 ms p99",
    quote: "Edge functions beside ap-south-1 cut customs webhook latency in half during peak port traffic.",
    author: "Meera Joshi · Staff Engineer",
  },
  {
    company: "Redwood Ledger",
    metric: "99.99% uptime",
    quote: "Copy-on-write branches let every finance migration rehearse on real shapes before touching prod.",
    author: "Kabir Rao · VP Engineering",
  },
] as const;

export function CustomersPage() {
  return (
    <div className="bg-background text-foreground">
      <section className="py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-5xl space-y-8 text-center">
            <MaskContainer
              variant="primary"
              className="border-line flex h-64 items-center justify-center rounded-2xl border p-8"
              revealText={
                <Typography as="p" variant="h2" color="inherit">
                  Built by engineers who hate brittle glue code.
                </Typography>
              }
            >
              <Typography as="h1" variant="display" className="text-balance">
                Calm operations at scale
              </Typography>
            </MaskContainer>
            <TextAnimate
              once
              className="text-foreground-muted mx-auto max-w-2xl text-lg"
            >
              Fictional engineering teams running critical databases, streams,
              and containers from a single account.
            </TextAnimate>
          </div>
        </Container>
      </section>

      <section className="border-line bg-section border-y py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-7xl space-y-8">
            <Grid cols={3} gap="lg">
              {STORIES.map((s) => (
                <GradientHoverCard key={s.company} className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <Typography as="h2" variant="h5">
                        {s.company}
                      </Typography>
                      <Badge variant="tint" color="success" className="font-mono">
                        {s.metric}
                      </Badge>
                    </div>
                    <Rating value={5} readOnly>
                      <RatingItems />
                    </Rating>
                    <Typography as="p" variant="caption" color="muted">
                      &ldquo;{s.quote}&rdquo;
                    </Typography>
                    <Typography as="p" variant="fineprint" family="mono" color="muted">
                      {s.author}
                    </Typography>
                  </div>
                </GradientHoverCard>
              ))}
            </Grid>
          </div>
        </Container>
      </section>

      <section className="overflow-x-clip py-16 sm:py-24">
        <Container size="full" gutter="default" align="center" containerQuery={false}>
          <div className="mx-auto max-w-4xl space-y-10 text-center">
            <Typography as="h2" variant="h2">
              Team snapshots
            </Typography>
            <div className="relative overflow-hidden sm:overflow-visible sm:px-12">
              <FlipCarousel>
                <CarouselContent>
                  {STORIES.map((s) => (
                    <CarouselItem key={s.company}>
                      <Card>
                        <CardHeader>
                          <CardTitle>{s.company}</CardTitle>
                          <CardDescription>&ldquo;{s.quote}&rdquo;</CardDescription>
                        </CardHeader>
                        <CardContent className="font-mono text-xs text-foreground-muted">
                          {s.author}
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:inline-flex" />
                <CarouselNext className="hidden sm:inline-flex" />
              </FlipCarousel>
            </div>
            <div className="pt-2">
              <GradientButton asChild size="lg">
                <Link to="/sign-up">Start your workspace</Link>
              </GradientButton>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
