import { Cpu, Layers, type LucideIcon, ShieldCheck, Zap } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { useMemo } from "react";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import {
  CarouselAutoplayToggle,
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

import { FadeCarousel } from "../../effects/fade-carousel";

interface FadeSlide {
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

const SLIDES: ReadonlyArray<FadeSlide> = [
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
  slide: FadeSlide;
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

function AutoplayFadeShowcase() {
  const plugins = useMemo(
    () => [Autoplay({ delay: 2800, stopOnInteraction: false })],
    [],
  );

  return (
    <div className="mx-auto w-full max-w-lg">
      <FadeCarousel
        plugins={plugins}
        opts={{ loop: true, duration: 35 }}
        aria-label="Autoplay fade carousel"
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <CarouselDots variant="fraction" />
          <div className="flex items-center gap-2">
            <CarouselAutoplayToggle />
            <CarouselPrevious placement="inline" size="icon-sm-full" />
            <CarouselNext placement="inline" size="icon-sm-full" />
          </div>
        </div>
        <CarouselContent>
          {SLIDES.map((slide) => (
            <CarouselItem key={slide.id}>
              <SlideCard slide={slide} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="mt-4">
          <CarouselProgress mode="steps" size="sm" showLabel />
        </div>
      </FadeCarousel>
    </div>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "fade-carousel"),
  component: FadeCarousel,
  tags: ["autodocs"],
  args: {
    orientation: "horizontal",
    opts: { loop: true, duration: 30 },
  },
  argTypes: {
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
      subtitle="FadeCarousel"
      title="Interactive Playground"
      description="Stack-pinned opacity crossfade carousel that transitions slides smoothly in place with zero lateral slide displacement."
      specs={["data-effect=fade", "loop=true", "duration=30"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <div className="mx-auto w-full max-w-lg">
        <FadeCarousel
          key={`${args.orientation}-${args.opts?.duration}-${String(args.opts?.loop)}`}
          {...args}
          aria-label="Fade carousel playground"
        >
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem key={slide.id}>
                <SlideCard slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-4 flex items-center justify-between gap-2">
            <CarouselDots variant="bars" />
            <div className="flex items-center gap-2">
              <CarouselPrevious placement="inline" size="icon-sm-full" />
              <CarouselNext placement="inline" size="icon-sm-full" />
            </div>
          </div>
        </FadeCarousel>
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
        category="Base"
        subtitle="Default crossfade"
        title="In-Place Opacity Crossfade"
        description="Slides occupy the same visual slot while opacity interpolates smoothly across drag and step transitions."
        specs={["opts.loop=true", "opts.duration=30"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="mx-auto w-full max-w-lg">
          <FadeCarousel aria-label="Default fade carousel">
            <CarouselContent>
              {SLIDES.map((slide) => (
                <CarouselItem key={slide.id}>
                  <SlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-4 flex items-center justify-between gap-2">
              <CarouselDots variant="bars" />
              <div className="flex items-center gap-2">
                <CarouselPrevious placement="inline" size="icon-sm-full" />
                <CarouselNext placement="inline" size="icon-sm-full" />
              </div>
            </div>
          </FadeCarousel>
        </div>
      </Stage>

      <Stage
        category="Timing"
        subtitle="Transition duration comparison"
        title="Snappy vs. Cinematic Crossfade"
        description="Tune Embla opts.duration to adjust crossfade velocity between quick UI swaps and relaxed hero banners."
        specs={["duration: 15 vs 55"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Section
            title="Snappy (duration 15)"
            description="Fast fade transition suited for dense utility panels."
          >
            <FadeCarousel
              opts={{ loop: true, duration: 15 }}
              aria-label="Snappy fade carousel"
            >
              <CarouselContent>
                {SLIDES.map((slide) => (
                  <CarouselItem key={slide.id}>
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
            </FadeCarousel>
          </Section>

          <Section
            title="Cinematic (duration 55)"
            description="Slower blend ideal for editorial hero announcements."
          >
            <FadeCarousel
              opts={{ loop: true, duration: 55 }}
              aria-label="Slow fade carousel"
            >
              <CarouselContent>
                {SLIDES.map((slide) => (
                  <CarouselItem key={slide.id}>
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
            </FadeCarousel>
          </Section>
        </Matrix>
      </Stage>

      <Stage
        category="Controls"
        subtitle="Autoplay & toggle"
        title="Autoplay Crossfade with Pause Control"
        description="Pair FadeCarousel with embla-carousel-autoplay and CarouselAutoplayToggle for accessible rotating spotlights."
        specs={["Autoplay", "CarouselAutoplayToggle", "CarouselProgress"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <AutoplayFadeShowcase />
      </Stage>
    </div>
  ),
});
