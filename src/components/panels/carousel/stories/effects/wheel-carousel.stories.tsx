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

import { WheelCarousel } from "../../effects/wheel-carousel";

interface WheelSlide {
  id: string;
  tag: string;
  title: string;
  metric: string;
  metricLabel: string;
  icon: LucideIcon;
  tone: "primary" | "info" | "success" | "violet" | "cyan" | "amber";
  iconClass: string;
}

const SLIDES: ReadonlyArray<WheelSlide> = [
  {
    id: "edge",
    tag: "Routing",
    title: "Edge propagation",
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
    metric: "18 / 18",
    metricLabel: "Healthy",
    icon: Globe,
    tone: "amber",
    iconClass: "bg-amber-subtle text-amber-ink border-line",
  },
];

function WheelSlideCard({ slide }: { slide: WheelSlide }) {
  const Icon = slide.icon;
  return (
    <Card
      data-slide-target
      className="border-control bg-card flex h-full min-h-40 flex-col justify-between border"
    >
      <CardHeader className="gap-2">
        <div className="flex items-center justify-between gap-2">
          <div
            className={cn(
              "flex size-8 items-center justify-center rounded-lg border",
              slide.iconClass,
            )}
          >
            <Icon aria-hidden="true" className="size-4" />
          </div>
          <Badge variant="tint" color={slide.tone} size="sm">
            {slide.tag}
          </Badge>
        </div>
        <CardTitle as="h3" className="text-base">
          {slide.title}
        </CardTitle>
      </CardHeader>
      <CardFooter className="border-line flex items-baseline justify-between gap-2 border-t pt-3">
        <Typography
          as="span"
          className="text-foreground-emphasis font-mono text-base font-bold"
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
  ...title("panels", "carousel", "Effects", "wheel-carousel"),
  component: WheelCarousel,
  tags: ["autodocs"],
  args: {
    radius: 240,
    tiltSensitivity: 10,
    perspective: 1500,
    cullBackfaces: true,
    depthShading: true,
    orientation: "horizontal",
    opts: { loop: true, dragFree: true, align: "center" },
  },
  argTypes: {
    radius: { control: { type: "range", min: 140, max: 400, step: 10 } },
    tiltSensitivity: { control: { type: "range", min: 0, max: 24, step: 2 } },
    perspective: { control: { type: "range", min: 800, max: 2400, step: 100 } },
    cullBackfaces: { control: "boolean" },
    depthShading: { control: "boolean" },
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
      subtitle="WheelCarousel"
      title="Interactive Playground"
      description="3D cylindrical drum carousel with pointer-driven vertical tilt, strict rear-hemisphere culling, and cosine atmospheric depth shading."
      specs={["data-effect=wheel", "radius", "cullBackfaces"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <div className="mx-auto w-full max-w-2xl py-6">
        <WheelCarousel
          key={`${args.radius}-${args.tiltSensitivity}-${args.perspective}-${String(args.cullBackfaces)}-${String(args.depthShading)}-${String(args.opts?.loop)}`}
          {...args}
          aria-label="Wheel carousel playground"
        >
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem key={slide.id} className="basis-3/4 sm:basis-1/2">
                <WheelSlideCard slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex w-full items-center justify-center gap-3">
            <CarouselPrevious placement="inline" size="icon-sm-full" />
            <CarouselDots variant="fraction" />
            <CarouselNext placement="inline" size="icon-sm-full" />
          </div>
        </WheelCarousel>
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
        subtitle="Default cylindrical drum"
        title="3D Drum with Pointer Vertical Tilt"
        description="Move your cursor vertically across the drum to tilt the horizon while dragging horizontally through slides."
        specs={["radius=240", "tiltSensitivity=10", "perspective=1500"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="mx-auto w-full max-w-2xl py-6">
          <WheelCarousel aria-label="Default wheel drum">
            <CarouselContent>
              {SLIDES.map((slide) => (
                <CarouselItem key={slide.id} className="basis-3/4 sm:basis-1/2">
                  <WheelSlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-8 flex w-full items-center justify-center gap-3">
              <CarouselPrevious placement="inline" size="icon-sm-full" />
              <CarouselDots variant="fraction" />
              <CarouselNext placement="inline" size="icon-sm-full" />
            </div>
          </WheelCarousel>
        </div>
      </Stage>

      <Stage
        category="Geometry"
        subtitle="Radius & depth shading presets"
        title="Compact Drum vs. Wide Unshaded Ring"
        description="Adjust drum radius and toggle atmospheric depthShading for tight dials or crisp flat-lit carousels."
        specs={["radius: 170 vs 290", "depthShading: true vs false"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Section
            title="Compact drum (radius 170, shaded)"
            description="Tighter curvature with strong cosine falloff toward the horizon."
          >
            <div className="mx-auto w-full max-w-sm py-4">
              <WheelCarousel
                radius={170}
                tiltSensitivity={6}
                depthShading
                aria-label="Compact wheel drum"
              >
                <CarouselContent>
                  {SLIDES.slice(0, 5).map((slide) => (
                    <CarouselItem key={slide.id} className="basis-2/3">
                      <WheelSlideCard slide={slide} />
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
              </WheelCarousel>
            </div>
          </Section>

          <Section
            title="Wide unshaded ring (radius 290, no shading)"
            description="Broader arc keeping side slides at uniform full brightness."
          >
            <div className="mx-auto w-full max-w-sm py-4">
              <WheelCarousel
                radius={290}
                tiltSensitivity={0}
                depthShading={false}
                aria-label="Wide unshaded wheel drum"
              >
                <CarouselContent>
                  {SLIDES.slice(0, 5).map((slide) => (
                    <CarouselItem key={slide.id} className="basis-2/3">
                      <WheelSlideCard slide={slide} />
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
              </WheelCarousel>
            </div>
          </Section>
        </Matrix>
      </Stage>

      <Stage
        category="Controls"
        subtitle="Snap mode & progress bar"
        title="Guided Wheel with Continuous Progress"
        description="Disable dragFree for crisp magnetic snapping paired with CarouselProgress."
        specs={["dragFree=false", "CarouselProgress mode='continuous'"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="mx-auto w-full max-w-xl py-6">
          <WheelCarousel
            radius={220}
            opts={{ loop: true, dragFree: false, align: "center" }}
            aria-label="Snapping wheel drum"
          >
            <CarouselContent>
              {SLIDES.map((slide) => (
                <CarouselItem key={slide.id} className="basis-3/4 sm:basis-1/2">
                  <WheelSlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3">
              <CarouselProgress mode="continuous" size="sm" showLabel />
              <div className="flex items-center justify-between">
                <CarouselDots variant="bullets" />
                <div className="flex items-center gap-2">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
            </div>
          </WheelCarousel>
        </div>
      </Stage>
    </div>
  ),
});
