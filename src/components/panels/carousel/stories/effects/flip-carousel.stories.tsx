import { Cpu, Layers, type LucideIcon, ShieldCheck, Zap } from "lucide-react";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import {
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselProgress,
} from "../../index";
import { Matrix, Section, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { FlipCarousel } from "../../effects/flip-carousel";

interface FlipSlide {
  id: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  icon: LucideIcon;
  tone: "primary" | "info" | "success" | "violet";
  iconClass: string;
}

const SLIDES: ReadonlyArray<FlipSlide> = [
  {
    id: "edge",
    tag: "Routing",
    title: "Edge propagation",
    description:
      "Anycast ingress balances requests across distributed clusters with minimal tail latency.",
    metric: "12ms",
    metricLabel: "Median p50",
    icon: Zap,
    tone: "primary",
    iconClass: "bg-primary-subtle text-primary-ink border-line",
  },
  {
    id: "tls",
    tag: "Security",
    title: "Automated mutual TLS",
    description:
      "Short-lived service identities rotate transparently across internal mesh nodes.",
    metric: "100%",
    metricLabel: "Encrypted",
    icon: ShieldCheck,
    tone: "success",
    iconClass: "bg-success-subtle text-success-ink border-line",
  },
  {
    id: "compute",
    tag: "Compute",
    title: "Elastic burst pools",
    description:
      "Lightweight isolates scale out automatically in response to queue pressure.",
    metric: "300ms",
    metricLabel: "Cold boot",
    icon: Cpu,
    tone: "info",
    iconClass: "bg-info-subtle text-info-ink border-line",
  },
  {
    id: "mesh",
    tag: "Topology",
    title: "Multi-zone replication",
    description:
      "Consensus-backed storage spans independent failure domains with health probes.",
    metric: "99.99%",
    metricLabel: "Target SLA",
    icon: Layers,
    tone: "violet",
    iconClass: "bg-violet-subtle text-violet-ink border-line",
  },
];

function SlideCard({
  slide,
  compact = false,
}: {
  slide: FlipSlide;
  compact?: boolean;
}) {
  const Icon = slide.icon;
  return (
    <Card
      data-slide-target
      className={cn(
        "border-control bg-card flex h-full flex-col justify-between border",
        compact ? "min-h-40" : "min-h-56",
      )}
    >
      <CardHeader className="gap-2">
        <div className="flex items-center justify-between gap-2">
          <div
            className={cn(
              "flex items-center justify-center rounded-lg border",
              compact ? "size-8" : "size-10",
              slide.iconClass,
            )}
          >
            <Icon
              aria-hidden="true"
              className={compact ? "size-4" : "size-5"}
            />
          </div>
          <Badge variant="tint" color={slide.tone} size="sm">
            {slide.tag}
          </Badge>
        </div>
        <CardTitle as="h3" className={compact ? "text-base" : "text-lg"}>
          {slide.title}
        </CardTitle>
        {!compact && (
          <CardDescription className="text-foreground-muted leading-relaxed">
            {slide.description}
          </CardDescription>
        )}
      </CardHeader>
      <CardFooter className="border-line flex items-baseline justify-between gap-2 border-t pt-3">
        <Typography
          as="span"
          className={cn(
            "text-foreground-emphasis font-mono font-bold",
            compact ? "text-base" : "text-xl",
          )}
        >
          {slide.metric}
        </Typography>
        <Typography
          as="span"
          variant="caption"
          className="text-foreground-muted"
        >
          {slide.metricLabel}
        </Typography>
      </CardFooter>
    </Card>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "flip-carousel"),
  component: FlipCarousel,
  tags: ["autodocs"],
  args: {
    axis: "y",
    glare: true,
    maxGlare: 0.5,
    lift: 40,
    shadow: true,
    orientation: "horizontal",
    opts: { loop: true, align: "center" },
  },
  argTypes: {
    axis: { control: "select", options: ["y", "x"] },
    glare: { control: "boolean" },
    maxGlare: { control: { type: "range", min: 0, max: 1, step: 0.05 } },
    lift: { control: { type: "range", min: 0, max: 90, step: 5 } },
    shadow: { control: "boolean" },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    opts: { control: "object" },
    plugins: { control: false },
    setApi: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="FlipCarousel"
      title="Interactive Playground"
      description="180-degree flipping card carousel with backface culling, dynamic Z-arc lift, semantic specular glare sheen, and floor shadow elevation."
      specs={["data-effect=flip", "perspective: 1200px", "axis: y / x"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <div className="mx-auto w-full max-w-md pb-8">
        <FlipCarousel
          key={`${args.axis}-${String(args.glare)}-${args.maxGlare}-${args.lift}-${String(args.shadow)}-${String(args.opts?.loop)}`}
          {...args}
          aria-label="Flip carousel playground"
        >
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem key={slide.id}>
                <SlideCard slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-7 flex w-full items-center justify-between gap-3">
            <CarouselDots variant="fraction" />
            <div className="flex items-center gap-2">
              <CarouselPrevious placement="inline" size="icon-sm-full" />
              <CarouselNext placement="inline" size="icon-sm-full" />
            </div>
          </div>
        </FlipCarousel>
      </div>
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Axis"
        subtitle="Horizontal & vertical flip"
        title="Y-Axis vs. X-Axis Card Flips"
        description="Flip along the Y-axis for book-page turns or along the X-axis for vertical split-flap card reveals."
        specs={["axis='y'", "axis='x'", "backface-hidden"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Section
            title="Horizontal flip (axis='y')"
            description="Rotates smoothly around the vertical center axis."
          >
            <div className="mx-auto w-full max-w-sm pb-8">
              <FlipCarousel axis="y" aria-label="Horizontal flip showcase">
                <CarouselContent>
                  {SLIDES.map((slide) => (
                    <CarouselItem key={slide.id}>
                      <SlideCard slide={slide} compact />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="mt-6 flex w-full items-center justify-between">
                  <CarouselDots variant="fraction" />
                  <div className="flex items-center gap-1.5">
                    <CarouselPrevious placement="inline" size="icon-sm-full" />
                    <CarouselNext placement="inline" size="icon-sm-full" />
                  </div>
                </div>
              </FlipCarousel>
            </div>
          </Section>

          <Section
            title="Vertical flip (axis='x')"
            description="Turns cards overhead along the horizontal center axis."
          >
            <div className="mx-auto w-full max-w-sm pb-8">
              <FlipCarousel axis="x" aria-label="Vertical flip showcase">
                <CarouselContent>
                  {SLIDES.map((slide) => (
                    <CarouselItem key={slide.id}>
                      <SlideCard slide={slide} compact />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="mt-6 flex w-full items-center justify-between">
                  <CarouselDots variant="fraction" />
                  <div className="flex items-center gap-1.5">
                    <CarouselPrevious placement="inline" size="icon-sm-full" />
                    <CarouselNext placement="inline" size="icon-sm-full" />
                  </div>
                </div>
              </FlipCarousel>
            </div>
          </Section>
        </Matrix>
      </Stage>

      <Stage
        category="Optics"
        subtitle="Glare, lift & shadow"
        title="Matte Flat Flip vs. High-Lift Specular Arc"
        description="Disable glare and shadow for crisp minimalist surfaces, or increase lift and maxGlare for tactile physical depth."
        specs={["glare: false vs true", "lift: 0 vs 72"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Section
            title="Matte flip (no glare, no shadow)"
            description="Clean flat flip without sheen overlay or floor drop shadow."
          >
            <div className="mx-auto w-full max-w-sm pb-4">
              <FlipCarousel
                glare={false}
                shadow={false}
                lift={0}
                aria-label="Matte flip showcase"
              >
                <CarouselContent>
                  {SLIDES.map((slide) => (
                    <CarouselItem key={slide.id}>
                      <SlideCard slide={slide} compact />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="mt-4 flex w-full items-center justify-between">
                  <CarouselDots variant="bars" />
                  <div className="flex items-center gap-1.5">
                    <CarouselPrevious placement="inline" size="icon-sm-full" />
                    <CarouselNext placement="inline" size="icon-sm-full" />
                  </div>
                </div>
              </FlipCarousel>
            </div>
          </Section>

          <Section
            title="High-lift specular (lift 72, maxGlare 0.85)"
            description="Elevated arc lift with brighter token-based glare sweep."
          >
            <div className="mx-auto w-full max-w-sm pb-8">
              <FlipCarousel
                glare
                maxGlare={0.85}
                lift={72}
                shadow
                aria-label="High-lift flip showcase"
              >
                <CarouselContent>
                  {SLIDES.map((slide) => (
                    <CarouselItem key={slide.id}>
                      <SlideCard slide={slide} compact />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="mt-6 flex w-full items-center justify-between">
                  <CarouselDots variant="bars" />
                  <div className="flex items-center gap-1.5">
                    <CarouselPrevious placement="inline" size="icon-sm-full" />
                    <CarouselNext placement="inline" size="icon-sm-full" />
                  </div>
                </div>
              </FlipCarousel>
            </div>
          </Section>
        </Matrix>
      </Stage>

      <Stage
        category="Controls"
        subtitle="Bounded sequence & progress"
        title="Step Progress Indicator"
        description="Pair non-looping FlipCarousel navigation with CarouselProgress for sequential walkthrough cards."
        specs={["opts.loop=false", "CarouselProgress"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="mx-auto w-full max-w-md pb-8">
          <FlipCarousel
            opts={{ loop: false, align: "center" }}
            aria-label="Bounded flip showcase"
          >
            <CarouselContent>
              {SLIDES.map((slide) => (
                <CarouselItem key={slide.id}>
                  <SlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-7 flex w-full flex-col gap-3">
              <CarouselProgress mode="steps" size="sm" showLabel />
              <div className="flex items-center justify-between">
                <CarouselDots variant="bullets" />
                <div className="flex items-center gap-2">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
            </div>
          </FlipCarousel>
        </div>
      </Stage>
    </div>
  ),
});
