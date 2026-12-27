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
  CardContent,
  CardDescription,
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

import { ParallaxCarousel } from "../../effects/parallax-carousel";

interface ParallaxSlide {
  id: string;
  code: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  icon: LucideIcon;
  tone: "primary" | "info" | "success" | "violet" | "cyan" | "amber";
  surfaceClass: string;
}

const SLIDES: ReadonlyArray<ParallaxSlide> = [
  {
    id: "edge",
    code: "NODE-01",
    tag: "Routing",
    title: "Edge propagation",
    description:
      "Anycast ingress balances requests across distributed clusters with minimal tail latency.",
    metric: "12ms",
    metricLabel: "Median p50",
    icon: Zap,
    tone: "primary",
    surfaceClass: "bg-primary-subtle border-line",
  },
  {
    id: "tls",
    code: "NODE-02",
    tag: "Security",
    title: "Automated mutual TLS",
    description:
      "Short-lived service identities rotate transparently across internal mesh nodes.",
    metric: "100%",
    metricLabel: "Encrypted",
    icon: ShieldCheck,
    tone: "success",
    surfaceClass: "bg-success-subtle border-line",
  },
  {
    id: "compute",
    code: "NODE-03",
    tag: "Compute",
    title: "Elastic burst pools",
    description:
      "Lightweight isolates scale out automatically in response to queue pressure.",
    metric: "300ms",
    metricLabel: "Cold boot",
    icon: Cpu,
    tone: "info",
    surfaceClass: "bg-info-subtle border-line",
  },
  {
    id: "mesh",
    code: "NODE-04",
    tag: "Topology",
    title: "Multi-zone replication",
    description:
      "Consensus-backed storage spans independent failure domains with health probes.",
    metric: "99.99%",
    metricLabel: "Target SLA",
    icon: Layers,
    tone: "violet",
    surfaceClass: "bg-violet-subtle border-line",
  },
  {
    id: "telemetry",
    code: "NODE-05",
    tag: "Observability",
    title: "Streaming telemetry",
    description:
      "Live trace aggregation keeps cluster dashboards responsive under heavy load.",
    metric: "482 GB/s",
    metricLabel: "Peak ingest",
    icon: Activity,
    tone: "cyan",
    surfaceClass: "bg-cyan-subtle border-line",
  },
  {
    id: "regions",
    code: "NODE-06",
    tag: "Coverage",
    title: "Global edge footprint",
    description:
      "Eighteen active regions stay synchronized with automatic traffic failover.",
    metric: "18 / 18",
    metricLabel: "Healthy",
    icon: Globe,
    tone: "amber",
    surfaceClass: "bg-amber-subtle border-line",
  },
];

function ParallaxSlideCard({
  slide,
  compact = false,
  factor,
}: {
  slide: ParallaxSlide;
  compact?: boolean;
  factor?: string;
}) {
  const Icon = slide.icon;
  return (
    <Card
      data-slide-target
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border",
        compact ? "min-h-44" : "min-h-56",
        slide.surfaceClass,
      )}
    >
      <div
        aria-hidden="true"
        data-parallax-layer
        data-parallax-factor={factor}
        className="pointer-events-none absolute inset-0 flex items-center justify-end pr-8 opacity-25"
      >
        <Icon
          className={cn("text-foreground", compact ? "size-28" : "size-36")}
        />
      </div>
      <CardHeader className="z-raised relative gap-2">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="surface" size="sm" className="font-mono">
            {slide.code}
          </Badge>
          <Badge variant="tint" color={slide.tone} size="sm">
            {slide.tag}
          </Badge>
        </div>
        <div data-parallax={compact ? "-28" : "-45"}>
          <CardTitle
            as="h3"
            className={cn(
              "text-foreground-emphasis",
              compact ? "text-base" : "text-xl",
            )}
          >
            {slide.title}
          </CardTitle>
        </div>
        {!compact && (
          <div data-parallax="-25">
            <CardDescription className="text-foreground-muted max-w-md">
              {slide.description}
            </CardDescription>
          </div>
        )}
      </CardHeader>
      <CardContent className="z-raised relative pt-0">
        <div data-parallax="-15" className="flex items-baseline gap-2">
          <Typography
            as="span"
            className={cn(
              "text-foreground-emphasis font-mono font-bold",
              compact ? "text-lg" : "text-2xl",
            )}
          >
            {slide.metric}
          </Typography>
          <Typography as="span" variant="caption" color="muted">
            {slide.metricLabel}
          </Typography>
        </div>
      </CardContent>
    </Card>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "parallax-carousel"),
  component: ParallaxCarousel,
  tags: ["autodocs"],
  args: {
    parallaxFactor: 0.2,
    selector: "[data-parallax-layer]",
    orientation: "horizontal",
    opts: { loop: true, dragFree: true, align: "center" },
  },
  argTypes: {
    parallaxFactor: {
      control: { type: "range", min: 0.05, max: 0.6, step: 0.05 },
    },
    selector: { control: "text" },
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
      subtitle="ParallaxCarousel"
      title="Interactive Playground"
      description="Multi-layer spatial parallax where background icons, titles, and metrics translate at independent velocities during drag and step transitions."
      specs={["data-effect=parallax", "data-parallax-layer", "data-parallax"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <ParallaxCarousel
        key={`${args.parallaxFactor}-${args.selector}-${String(args.opts?.loop)}`}
        {...args}
        aria-label="Parallax carousel playground"
      >
        <CarouselContent>
          {SLIDES.map((slide) => (
            <CarouselItem key={slide.id}>
              <ParallaxSlideCard slide={slide} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-4 flex items-center justify-between gap-3">
          <CarouselProgress mode="continuous" size="sm" showLabel />
          <div className="flex shrink-0 items-center gap-2">
            <CarouselPrevious placement="inline" size="icon-sm-full" />
            <CarouselNext placement="inline" size="icon-sm-full" />
          </div>
        </div>
      </ParallaxCarousel>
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
        subtitle="Multi-speed parallax layers"
        title="Layered Depth During Scroll"
        description="Background glyphs use data-parallax-layer while titles and metrics carry distinct data-parallax pixel speeds."
        specs={["parallaxFactor=0.2", "data-parallax=-45/-25/-15"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <ParallaxCarousel aria-label="Default parallax carousel">
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem key={slide.id}>
                <ParallaxSlideCard slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-4 flex items-center justify-between gap-3">
            <CarouselProgress mode="continuous" size="sm" showLabel />
            <div className="flex shrink-0 items-center gap-2">
              <CarouselPrevious placement="inline" size="icon-sm-full" />
              <CarouselNext placement="inline" size="icon-sm-full" />
            </div>
          </div>
        </ParallaxCarousel>
      </Stage>

      <Stage
        category="Velocity"
        subtitle="Factor comparison"
        title="Subtle vs. Aggressive Parallax Panning"
        description="Tune parallaxFactor to control background drift speed relative to the foreground card frame."
        specs={["parallaxFactor: 0.1 vs 0.45"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Section
            title="Subtle pan (factor 0.1)"
            description="Gentle atmospheric background drift."
          >
            <ParallaxCarousel
              parallaxFactor={0.1}
              aria-label="Subtle parallax carousel"
            >
              <CarouselContent>
                {SLIDES.slice(0, 4).map((slide) => (
                  <CarouselItem key={slide.id}>
                    <ParallaxSlideCard slide={slide} compact />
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
            </ParallaxCarousel>
          </Section>

          <Section
            title="Strong pan (factor 0.45)"
            description="Wide velocity separation across layered slides."
          >
            <ParallaxCarousel
              parallaxFactor={0.45}
              aria-label="Strong parallax carousel"
            >
              <CarouselContent>
                {SLIDES.slice(0, 4).map((slide) => (
                  <CarouselItem key={slide.id}>
                    <ParallaxSlideCard slide={slide} compact />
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
            </ParallaxCarousel>
          </Section>
        </Matrix>
      </Stage>

      <Stage
        category="Layout"
        subtitle="Multi-slide & snap mode"
        title="Responsive Multi-Card Parallax Strip"
        description="Pair basis-4/5 sm:basis-1/2 with per-slide data-parallax-factor overrides and discrete snap navigation."
        specs={["basis-4/5 sm:basis-1/2", "dragFree=false", "fraction dots"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <ParallaxCarousel
          opts={{ loop: false, dragFree: false, align: "start" }}
          aria-label="Multi-slide parallax carousel"
        >
          <CarouselContent>
            {SLIDES.map((slide, idx) => (
              <CarouselItem key={slide.id} className="basis-4/5 sm:basis-1/2">
                <ParallaxSlideCard
                  slide={slide}
                  compact
                  factor={idx % 2 === 0 ? "0.28" : "0.14"}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-4 flex items-center justify-between">
            <CarouselDots variant="fraction" />
            <div className="flex items-center gap-2">
              <CarouselPrevious placement="inline" size="icon-sm-full" />
              <CarouselNext placement="inline" size="icon-sm-full" />
            </div>
          </div>
        </ParallaxCarousel>
      </Stage>
    </div>
  ),
});
