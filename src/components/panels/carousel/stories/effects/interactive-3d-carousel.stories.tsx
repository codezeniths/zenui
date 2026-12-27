import {
  Activity,
  Cpu,
  Globe,
  Layers,
  type LucideIcon,
  ShieldCheck,
  Zap,
} from "lucide-react";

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

import { Interactive3DCarousel } from "../../effects/interactive-3d-carousel";

interface DeckSlide {
  id: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  icon: LucideIcon;
  tone: "primary" | "info" | "success" | "violet" | "cyan" | "amber";
  iconClass: string;
}

const SLIDES: ReadonlyArray<DeckSlide> = [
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
  {
    id: "telemetry",
    tag: "Observability",
    title: "Streaming telemetry",
    description:
      "Live trace aggregation keeps cluster dashboards responsive under heavy load.",
    metric: "482 GB/s",
    metricLabel: "Peak ingest",
    icon: Activity,
    tone: "cyan",
    iconClass: "bg-cyan-subtle text-cyan-ink border-line",
  },
  {
    id: "regions",
    tag: "Coverage",
    title: "Global edge footprint",
    description:
      "Eighteen active regions stay synchronized with automatic traffic failover.",
    metric: "18 / 18",
    metricLabel: "Healthy",
    icon: Globe,
    tone: "amber",
    iconClass: "bg-amber-subtle text-amber-ink border-line",
  },
];

function SlideCard({
  slide,
  compact = false,
}: {
  slide: DeckSlide;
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
  ...title("panels", "carousel", "Effects", "interactive-3d-carousel"),
  component: Interactive3DCarousel,
  tags: ["autodocs"],
  args: {
    depth: 250,
    maxRotation: 14,
    scale: 0.86,
    opacity: 0.5,
    edgeClearance: 16,
    peekPercent: 55,
    orientation: "horizontal",
    opts: { loop: true, align: "center" },
  },
  argTypes: {
    depth: { control: { type: "range", min: 60, max: 420, step: 20 } },
    maxRotation: { control: { type: "range", min: 0, max: 35, step: 2 } },
    scale: { control: { type: "range", min: 0.6, max: 1, step: 0.02 } },
    opacity: { control: { type: "range", min: 0.15, max: 1, step: 0.05 } },
    edgeClearance: { control: { type: "range", min: 0, max: 64, step: 4 } },
    peekPercent: { control: { type: "range", min: 20, max: 85, step: 5 } },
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
      subtitle="Interactive3DCarousel"
      title="Interactive Playground"
      description="Auto-adaptive 3D perspective deck that dynamically clamps side-slide peek offset to preserve viewport edge clearance on any screen width."
      specs={["data-effect=interactive-3d", "perspective: 1500px", "peek"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Interactive3DCarousel
        key={`${args.depth}-${args.maxRotation}-${args.scale}-${args.opacity}-${args.edgeClearance}-${args.peekPercent}-${String(args.opts?.loop)}`}
        {...args}
        aria-label="Interactive 3D playground"
      >
        <CarouselContent>
          {SLIDES.map((slide) => (
            <CarouselItem key={slide.id} className="basis-4/5 sm:basis-3/5">
              <SlideCard slide={slide} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-5 flex items-center justify-center gap-3">
          <CarouselPrevious placement="inline" size="icon-sm-full" />
          <CarouselDots variant="bars" />
          <CarouselNext placement="inline" size="icon-sm-full" />
        </div>
      </Interactive3DCarousel>
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Base"
        subtitle="Default adaptive 3D deck"
        title="Viewport-Aware Perspective Peek"
        description="ResizeObserver recalculates safe peek offset automatically so wing cards never clip outside the container."
        specs={["depth=250", "maxRotation=14", "edgeClearance=16"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Interactive3DCarousel aria-label="Default interactive 3D deck">
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem key={slide.id} className="basis-4/5 sm:basis-3/5">
                <SlideCard slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-5 flex items-center justify-center gap-3">
            <CarouselPrevious placement="inline" size="icon-sm-full" />
            <CarouselDots variant="bars" />
            <CarouselNext placement="inline" size="icon-sm-full" />
          </div>
        </Interactive3DCarousel>
      </Stage>

      <Stage
        category="Depth"
        subtitle="Tight vs. wide peek geometry"
        title="Subtle Fan vs. Deep Wing Recession"
        description="Compare low-rotation editorial peek decks against high-depth dramatic perspective stacks."
        specs={["maxRotation: 6 vs 26", "peekPercent: 35 vs 75"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Section
            title="Subtle peek (rotation 6, peek 35%)"
            description="Minimal angle keeps adjacent previews tightly tucked behind the center card."
          >
            <Interactive3DCarousel
              depth={140}
              maxRotation={6}
              peekPercent={35}
              scale={0.92}
              opacity={0.7}
              aria-label="Subtle interactive 3D deck"
            >
              <CarouselContent>
                {SLIDES.slice(0, 5).map((slide) => (
                  <CarouselItem key={slide.id} className="basis-3/4">
                    <SlideCard slide={slide} compact />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-4 flex items-center justify-between">
                <CarouselDots variant="bullets" />
                <div className="flex items-center gap-1.5">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
            </Interactive3DCarousel>
          </Section>

          <Section
            title="Deep wings (rotation 26, peek 75%)"
            description="Pronounced perspective swing and lower wing opacity spotlight the active item."
          >
            <Interactive3DCarousel
              depth={360}
              maxRotation={26}
              peekPercent={75}
              scale={0.78}
              opacity={0.35}
              aria-label="Deep interactive 3D deck"
            >
              <CarouselContent>
                {SLIDES.slice(0, 5).map((slide) => (
                  <CarouselItem key={slide.id} className="basis-3/4">
                    <SlideCard slide={slide} compact />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-4 flex items-center justify-between">
                <CarouselDots variant="bullets" />
                <div className="flex items-center gap-1.5">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
            </Interactive3DCarousel>
          </Section>
        </Matrix>
      </Stage>

      <Stage
        category="Controls"
        subtitle="Bounded deck & continuous progress"
        title="Responsive Sizing with Progress Bar"
        description="Combine basis-4/5 sm:basis-1/2 lg:basis-2/5 with continuous progress tracking for bounded feature tours."
        specs={["opts.loop=false", "CarouselProgress mode='continuous'"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Interactive3DCarousel
          opts={{ loop: false, align: "center" }}
          aria-label="Bounded interactive 3D deck"
        >
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem
                key={slide.id}
                className="basis-4/5 sm:basis-1/2 lg:basis-2/5"
              >
                <SlideCard slide={slide} compact />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mx-auto mt-5 flex max-w-md flex-col gap-3">
            <CarouselProgress mode="continuous" size="sm" showLabel />
            <div className="flex items-center justify-between">
              <CarouselDots variant="fraction" />
              <div className="flex items-center gap-2">
                <CarouselPrevious placement="inline" size="icon-sm-full" />
                <CarouselNext placement="inline" size="icon-sm-full" />
              </div>
            </div>
          </div>
        </Interactive3DCarousel>
      </Stage>
    </div>
  ),
});
