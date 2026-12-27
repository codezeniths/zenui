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

import { CoverflowCarousel } from "../../effects/coverflow-carousel";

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
  ...title("panels", "carousel", "Effects", "coverflow-carousel"),
  component: CoverflowCarousel,
  tags: ["autodocs"],
  args: {
    rotate: 50,
    stretch: 0,
    depth: 100,
    modifier: 1,
    scale: 0.85,
    brightness: 0.65,
    orientation: "horizontal",
    opts: { loop: true, align: "center" },
  },
  argTypes: {
    rotate: { control: { type: "range", min: 0, max: 80, step: 5 } },
    stretch: { control: { type: "range", min: -40, max: 80, step: 5 } },
    depth: { control: { type: "range", min: 0, max: 260, step: 10 } },
    modifier: { control: { type: "range", min: 0.5, max: 2, step: 0.1 } },
    scale: { control: { type: "range", min: 0.6, max: 1, step: 0.05 } },
    brightness: { control: { type: "range", min: 0.3, max: 1, step: 0.05 } },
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
      subtitle="CoverflowCarousel"
      title="Interactive Playground"
      description="Fanned 3D perspective carousel rotating peripheral slides symmetrically around the active center item with brightness dimming."
      specs={["data-effect=coverflow", "perspective: 1200px", "rotateY + Z"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <CoverflowCarousel
        key={`${args.rotate}-${args.stretch}-${args.depth}-${args.modifier}-${args.scale}-${args.brightness}-${String(args.opts?.loop)}`}
        {...args}
        aria-label="Coverflow playground"
      >
        <CarouselContent>
          {SLIDES.map((slide) => (
            <CarouselItem
              key={slide.id}
              className="basis-4/5 sm:basis-1/2 lg:basis-2/5"
            >
              <SlideCard slide={slide} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-5 flex items-center justify-center gap-3">
          <CarouselPrevious placement="inline" size="icon-sm-full" />
          <CarouselDots variant="bullets" />
          <CarouselNext placement="inline" size="icon-sm-full" />
        </div>
      </CoverflowCarousel>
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
        subtitle="Default coverflow"
        title="Symmetric 3D Perspective Fan"
        description="Centered hero slide stands at full brightness and scale while neighboring slides angle back in depth."
        specs={["rotate=50", "depth=100", "scale=0.85"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <CoverflowCarousel aria-label="Default coverflow">
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem
                key={slide.id}
                className="basis-4/5 sm:basis-1/2 lg:basis-2/5"
              >
                <SlideCard slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-5 flex items-center justify-center gap-3">
            <CarouselPrevious placement="inline" size="icon-sm-full" />
            <CarouselDots variant="bullets" />
            <CarouselNext placement="inline" size="icon-sm-full" />
          </div>
        </CoverflowCarousel>
      </Stage>

      <Stage
        category="Depth"
        subtitle="Angle & recession presets"
        title="Gentle vs. Steep Coverflow Geometry"
        description="Compare low-angle editorial shelves against steep deep-perspective showcases."
        specs={["rotate: 22 vs 68", "depth: 60 vs 190"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Section
            title="Gentle angle (rotate 22, depth 60)"
            description="High brightness keeps adjacent cards readable for side-by-side browsing."
          >
            <CoverflowCarousel
              rotate={22}
              depth={60}
              scale={0.92}
              brightness={0.85}
              aria-label="Gentle coverflow"
            >
              <CarouselContent>
                {SLIDES.slice(0, 5).map((slide) => (
                  <CarouselItem key={slide.id} className="basis-3/4">
                    <SlideCard slide={slide} compact />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-4 flex items-center justify-between">
                <CarouselDots variant="bars" />
                <div className="flex items-center gap-1.5">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
            </CoverflowCarousel>
          </Section>

          <Section
            title="Steep fan (rotate 68, depth 190)"
            description="Strong angular falloff and darker wings focus attention on the center card."
          >
            <CoverflowCarousel
              rotate={68}
              depth={190}
              stretch={24}
              scale={0.78}
              brightness={0.5}
              aria-label="Steep coverflow"
            >
              <CarouselContent>
                {SLIDES.slice(0, 5).map((slide) => (
                  <CarouselItem key={slide.id} className="basis-3/4">
                    <SlideCard slide={slide} compact />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-4 flex items-center justify-between">
                <CarouselDots variant="bars" />
                <div className="flex items-center gap-1.5">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
            </CoverflowCarousel>
          </Section>
        </Matrix>
      </Stage>

      <Stage
        category="Controls"
        subtitle="Responsive sizing & progress"
        title="Continuous Progress & Fraction Controls"
        description="Pair responsive basis classes with continuous scroll progress and non-looping boundaries when order matters."
        specs={["basis-4/5 sm:basis-3/5 lg:basis-1/3", "opts.loop=false"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <CoverflowCarousel
          opts={{ loop: false, align: "center" }}
          aria-label="Bounded coverflow with progress"
        >
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem
                key={slide.id}
                className="basis-4/5 sm:basis-3/5 lg:basis-1/3"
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
        </CoverflowCarousel>
      </Stage>
    </div>
  ),
});
