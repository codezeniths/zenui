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

import { OpacityCarousel } from "../../effects/opacity-carousel";

interface FocusSlide {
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

const SLIDES: ReadonlyArray<FocusSlide> = [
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
  slide: FocusSlide;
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
  ...title("panels", "carousel", "Effects", "opacity-carousel"),
  component: OpacityCarousel,
  tags: ["autodocs"],
  args: {
    minOpacity: 0.2,
    tweenFactor: 0.84,
    curve: "liquid",
    orientation: "horizontal",
    opts: { loop: true, align: "center", duration: 30 },
  },
  argTypes: {
    minOpacity: { control: { type: "range", min: 0.05, max: 0.9, step: 0.05 } },
    tweenFactor: { control: { type: "range", min: 0.2, max: 2, step: 0.05 } },
    curve: { control: "select", options: ["liquid", "linear"] },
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
      subtitle="OpacityCarousel"
      title="Interactive Playground"
      description="Center-focused opacity carousel dimming peripheral slides using either a smooth Hermite liquid curve or linear interpolation."
      specs={["data-effect=opacity", "curve: liquid / linear", "minOpacity"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <OpacityCarousel
        key={`${args.orientation}-${args.minOpacity}-${args.tweenFactor}-${args.curve}-${String(args.opts?.loop)}`}
        {...args}
        aria-label="Opacity carousel playground"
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
      </OpacityCarousel>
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
        subtitle="Default liquid focus"
        title="Smooth Hermite Opacity Falloff"
        description="The liquid curve eases velocity to zero at both the active center and resting wings for organic dimming."
        specs={["curve='liquid'", "minOpacity=0.2", "tweenFactor=0.84"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <OpacityCarousel aria-label="Default liquid opacity carousel">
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
        </OpacityCarousel>
      </Stage>

      <Stage
        category="Curves"
        subtitle="Liquid vs. linear interpolation"
        title="Falloff Curve & Minimum Opacity Comparison"
        description="Compare steep liquid spotlight dimming against gentle linear falloff for multi-card browsing."
        specs={["curve: liquid vs linear", "minOpacity: 0.15 vs 0.55"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Section
            title="Liquid spotlight (minOpacity 0.15)"
            description="Strong contrast draws immediate focus to the centered card."
          >
            <OpacityCarousel
              curve="liquid"
              minOpacity={0.15}
              tweenFactor={1.1}
              aria-label="Liquid opacity comparison"
            >
              <CarouselContent>
                {SLIDES.slice(0, 5).map((slide) => (
                  <CarouselItem key={slide.id} className="basis-2/3">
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
            </OpacityCarousel>
          </Section>

          <Section
            title="Linear gentle (minOpacity 0.55)"
            description="Proportional fade keeps neighboring cards easily legible."
          >
            <OpacityCarousel
              curve="linear"
              minOpacity={0.55}
              tweenFactor={0.75}
              aria-label="Linear opacity comparison"
            >
              <CarouselContent>
                {SLIDES.slice(0, 5).map((slide) => (
                  <CarouselItem key={slide.id} className="basis-2/3">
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
            </OpacityCarousel>
          </Section>
        </Matrix>
      </Stage>

      <Stage
        category="Orientation"
        subtitle="Vertical stack & progress"
        title="Vertical Orientation with Continuous Progress"
        description="OpacityCarousel operates identically along the vertical axis with zero 3D transform conflict."
        specs={["orientation='vertical'", "CarouselProgress"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="mx-auto w-full max-w-md">
          <OpacityCarousel
            orientation="vertical"
            minOpacity={0.3}
            opts={{ loop: false, align: "center" }}
            aria-label="Vertical opacity carousel"
          >
            <CarouselContent viewportClassName="h-72">
              {SLIDES.slice(0, 4).map((slide) => (
                <CarouselItem key={slide.id} className="basis-3/4">
                  <SlideCard slide={slide} compact />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-4 flex flex-col gap-3">
              <CarouselProgress mode="steps" size="sm" showLabel />
              <div className="flex items-center justify-between">
                <CarouselDots variant="fraction" />
                <div className="flex items-center gap-2">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
            </div>
          </OpacityCarousel>
        </div>
      </Stage>
    </div>
  ),
});
