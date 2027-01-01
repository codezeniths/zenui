import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  type LucideIcon,
  Server,
  ShieldCheck,
  Zap,
} from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { useMemo } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import {
  Carousel,
  CarouselAutoplayToggle,
  CarouselContent,
  CarouselDots,
  type CarouselDotsVariant,
  CarouselItem,
  type CarouselNavPlacement,
  CarouselNext,
  CarouselPrevious,
  CarouselProgress,
  type CarouselProgressColor,
  type CarouselProgressMode,
  type CarouselProgressSize,
  CarouselThumb,
  CarouselThumbs,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

interface FeatureSlide {
  id: string;
  icon: LucideIcon;
  tag: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
}

interface MetricSlide {
  id: string;
  icon: LucideIcon;
  label: string;
  value: string;
  change: string;
  detail: string;
}

interface RegionSlide {
  id: string;
  code: string;
  title: string;
  zone: string;
  latency: string;
  accent: string;
}

const FEATURES: ReadonlyArray<FeatureSlide> = [
  {
    id: "edge-routing",
    icon: Zap,
    tag: "High Velocity",
    title: "Instant edge propagation",
    description:
      "Anycast edge routing balances traffic automatically across distributed regional clusters with minimal jitter.",
    stat: "12ms",
    statLabel: "Median response",
  },
  {
    id: "security",
    icon: ShieldCheck,
    tag: "Hardened",
    title: "Automated mutual TLS",
    description:
      "Zero-trust service identities rotate short-lived session certificates transparently between internal nodes.",
    stat: "100%",
    statLabel: "Encrypted traffic",
  },
  {
    id: "scaling",
    icon: Cpu,
    tag: "Elastic",
    title: "Autonomous burst scaling",
    description:
      "Compute pools provision lightweight isolates in response to queue depth and live request pressure.",
    stat: "300ms",
    statLabel: "Scale response",
  },
  {
    id: "replication",
    icon: Layers,
    tag: "Resilient",
    title: "Multi-zone state replication",
    description:
      "Consensus-backed storage spans independent failure domains with automated health checks and failover.",
    stat: "99.99%",
    statLabel: "Target uptime",
  },
];

const METRICS: ReadonlyArray<MetricSlide> = [
  {
    id: "nodes",
    icon: Server,
    label: "Active nodes",
    value: "1,429",
    change: "+14.2%",
    detail: "vs previous cycle",
  },
  {
    id: "throughput",
    icon: Activity,
    label: "Throughput",
    value: "482 GB/s",
    change: "+8.1%",
    detail: "peak sustained",
  },
  {
    id: "success",
    icon: CheckCircle2,
    label: "Success rate",
    value: "99.994%",
    change: "+0.02%",
    detail: "rolling 24 hours",
  },
  {
    id: "memory",
    icon: Cpu,
    label: "Memory used",
    value: "42.8%",
    change: "-3.4%",
    detail: "cluster average",
  },
  {
    id: "health",
    icon: ShieldCheck,
    label: "Security posture",
    value: "Verified",
    change: "0 alerts",
    detail: "last audit passed",
  },
  {
    id: "regions",
    icon: Globe,
    label: "Healthy regions",
    value: "18 / 18",
    change: "Nominal",
    detail: "global mesh active",
  },
];

const REGIONS: ReadonlyArray<RegionSlide> = [
  {
    id: "east",
    code: "EAST-1",
    title: "Eastern edge cluster",
    zone: "Zone A",
    latency: "9ms p50",
    accent: "bg-primary-subtle border-line text-primary-ink",
  },
  {
    id: "central",
    code: "CENT-2",
    title: "Central compute hub",
    zone: "Zone B",
    latency: "14ms p50",
    accent: "bg-info-subtle border-line text-info-ink",
  },
  {
    id: "west",
    code: "WEST-1",
    title: "Western ingress node",
    zone: "Zone C",
    latency: "11ms p50",
    accent: "bg-success-subtle border-line text-success-ink",
  },
  {
    id: "north",
    code: "NORT-3",
    title: "Northern archive ring",
    zone: "Zone D",
    latency: "18ms p50",
    accent: "bg-violet-subtle border-line text-violet-ink",
  },
];

const PROGRESS_COLORS: ReadonlyArray<{
  tone: CarouselProgressColor;
  label: string;
}> = [
  { tone: "primary", label: "Primary" },
  { tone: "secondary", label: "Secondary" },
  { tone: "success", label: "Success" },
  { tone: "warning", label: "Warning" },
  { tone: "info", label: "Info" },
  { tone: "destructive", label: "Destructive" },
  { tone: "rose", label: "Rose" },
  { tone: "orange", label: "Orange" },
  { tone: "amber", label: "Amber" },
  { tone: "gold", label: "Gold" },
  { tone: "olive", label: "Olive" },
  { tone: "emerald", label: "Emerald" },
  { tone: "teal", label: "Teal" },
  { tone: "cyan", label: "Cyan" },
  { tone: "indigo", label: "Indigo" },
  { tone: "violet", label: "Violet" },
  { tone: "fuchsia", label: "Fuchsia" },
  { tone: "neutral", label: "Neutral" },
];

const PROGRESS_SIZES: ReadonlyArray<CarouselProgressSize> = ["sm", "md", "lg"];

function FeatureCard({ slide }: { slide: FeatureSlide }) {
  const IconComponent = slide.icon;
  return (
    <Card className="border-control bg-card flex h-full flex-col justify-between border">
      <CardHeader className="gap-3">
        <div className="flex items-center justify-between gap-2">
          <div className="bg-primary-subtle text-primary-ink border-line flex size-10 items-center justify-center rounded-xl border">
            <IconComponent aria-hidden="true" className="size-5" />
          </div>
          <Badge variant="surface" size="sm">
            {slide.tag}
          </Badge>
        </div>
        <CardTitle as="h3" className="text-foreground-emphasis text-lg">
          {slide.title}
        </CardTitle>
        <CardDescription className="text-foreground-muted text-sm leading-relaxed">
          {slide.description}
        </CardDescription>
      </CardHeader>
      <CardFooter className="border-line flex items-center justify-between gap-3 border-t pt-4">
        <div className="flex flex-col">
          <Typography
            as="span"
            className="text-foreground-emphasis font-mono text-xl font-bold"
          >
            {slide.stat}
          </Typography>
          <Typography
            as="span"
            variant="caption"
            className="text-foreground-muted text-xs"
          >
            {slide.statLabel}
          </Typography>
        </div>
        <Button variant="primary-tint" size="sm" className="gap-1.5">
          Inspect
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Button>
      </CardFooter>
    </Card>
  );
}

function MetricCard({ metric }: { metric: MetricSlide }) {
  const IconComponent = metric.icon;
  return (
    <Card variant="elevated" className="h-full">
      <CardHeader className="gap-2 pb-2">
        <div className="flex items-center justify-between gap-2">
          <Typography
            as="span"
            variant="subtext"
            className="text-foreground-muted text-xs font-medium"
          >
            {metric.label}
          </Typography>
          <IconComponent
            aria-hidden="true"
            className="text-foreground-subtle size-4"
          />
        </div>
        <CardTitle
          as="h4"
          className="text-foreground-emphasis font-mono text-xl font-bold"
        >
          {metric.value}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center gap-1.5 pt-0">
        <Badge variant="outline" size="xs" className="font-mono">
          {metric.change}
        </Badge>
        <Typography
          as="span"
          variant="caption"
          className="text-foreground-subtle text-xs"
        >
          {metric.detail}
        </Typography>
      </CardContent>
    </Card>
  );
}

interface PlaygroundArgs {
  orientation: "horizontal" | "vertical";
  loop: boolean;
  dragFree: boolean;
  align: "start" | "center" | "end";
  navPlacement: CarouselNavPlacement;
  dotsVariant: CarouselDotsVariant;
  showProgress: boolean;
  progressMode: CarouselProgressMode;
  autoplay: boolean;
}

function PlaygroundCarousel(args: PlaygroundArgs) {
  const plugins = useMemo(
    () =>
      args.autoplay
        ? [Autoplay({ delay: 2800, stopOnInteraction: false })]
        : [],
    [args.autoplay],
  );
  const isVertical = args.orientation === "vertical";
  const showOutsidePad = !isVertical && args.navPlacement === "outside";

  return (
    <div
      className={
        isVertical
          ? "mx-auto w-full max-w-md pt-14 pb-16"
          : showOutsidePad
            ? "mx-auto w-full max-w-2xl px-14 sm:px-16"
            : "mx-auto w-full max-w-2xl"
      }
    >
      <Carousel
        key={`${args.orientation}-${String(args.autoplay)}-${String(args.loop)}-${String(args.dragFree)}-${args.align}`}
        orientation={args.orientation}
        opts={{
          loop: args.loop,
          dragFree: args.dragFree,
          align: args.align,
        }}
        plugins={plugins}
        aria-label="Platform capabilities"
      >
        {args.navPlacement === "inline" && (
          <div className="mb-4 flex items-center justify-between gap-2">
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs"
            >
              Inline controls
            </Typography>
            <div className="flex items-center gap-2">
              {args.autoplay && <CarouselAutoplayToggle />}
              <CarouselPrevious placement="inline" size="icon-sm-full" />
              <CarouselNext placement="inline" size="icon-sm-full" />
            </div>
          </div>
        )}

        <div className={isVertical ? "relative h-80" : "relative"}>
          <CarouselContent viewportClassName={isVertical ? "h-80" : undefined}>
            {FEATURES.map((slide) => (
              <CarouselItem
                key={slide.id}
                className={isVertical ? "h-80" : undefined}
              >
                <FeatureCard slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>

          {args.navPlacement !== "inline" && (
            <>
              <CarouselPrevious placement={args.navPlacement} />
              <CarouselNext placement={args.navPlacement} />
            </>
          )}
        </div>

        <div
          className={
            isVertical && args.navPlacement === "outside"
              ? "mt-16 flex flex-col items-center gap-3"
              : "mt-5 flex flex-col items-center gap-3"
          }
        >
          {args.showProgress && (
            <CarouselProgress mode={args.progressMode} showLabel />
          )}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <CarouselDots variant={args.dotsVariant} />
            {args.autoplay && args.navPlacement !== "inline" && (
              <CarouselAutoplayToggle />
            )}
          </div>
        </div>
      </Carousel>
    </div>
  );
}

function MultiSlideCarousel({
  label,
  itemClassName,
  showProgress = false,
}: {
  label: string;
  itemClassName: string;
  showProgress?: boolean;
}) {
  return (
    <Carousel opts={{ align: "start" }} aria-label={label}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <Typography
          as="span"
          className="text-foreground-muted font-mono text-xs"
        >
          {itemClassName}
        </Typography>
        <div className="flex items-center gap-2">
          <CarouselPrevious placement="inline" size="icon-sm-full" />
          <CarouselNext placement="inline" size="icon-sm-full" />
        </div>
      </div>

      <CarouselContent>
        {METRICS.map((metric) => (
          <CarouselItem key={metric.id} className={itemClassName}>
            <MetricCard metric={metric} />
          </CarouselItem>
        ))}
      </CarouselContent>

      {showProgress ? (
        <div className="mt-5">
          <CarouselProgress mode="steps" showLabel />
        </div>
      ) : (
        <div className="mt-4 flex justify-center">
          <CarouselDots variant="bullets" />
        </div>
      )}
    </Carousel>
  );
}

function AutoplayCarouselDemo() {
  const plugins = useMemo(
    () => [Autoplay({ delay: 2600, stopOnInteraction: false })],
    [],
  );

  return (
    <div className="mx-auto w-full max-w-2xl">
      <Carousel
        opts={{ loop: true, align: "start" }}
        plugins={plugins}
        aria-label="Autoplay highlights"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <CarouselDots variant="fraction" />
          <div className="flex items-center gap-2">
            <CarouselAutoplayToggle />
            <CarouselPrevious placement="inline" size="icon-sm-full" />
            <CarouselNext placement="inline" size="icon-sm-full" />
          </div>
        </div>

        <CarouselContent>
          {FEATURES.map((slide) => (
            <CarouselItem key={slide.id}>
              <FeatureCard slide={slide} />
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-5">
          <CarouselProgress mode="steps" showLabel />
        </div>
      </Carousel>
    </div>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Base"),
  component: Carousel,
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    opts: { control: false },
    plugins: { control: false },
    setApi: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Default carousel"
      title="Interactive Carousel Playground"
      description="Accessible Embla-powered carousel with centered viewport arrows, keyboard arrow support, dots, progress tracking, and optional autoplay toggle."
      specs={["data-slot=carousel", "loop", "orientation", "autoplay"]}
      surface="ambient"
      align="stretch"
      height="medium"
    >
      <PlaygroundCarousel
        orientation={args.orientation ?? "horizontal"}
        loop
        dragFree={false}
        align="center"
        navPlacement="outside"
        dotsVariant="bullets"
        showProgress={false}
        progressMode="steps"
        autoplay={false}
      />
    </Stage>
  ),
});

export const MultiSlidePerView = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Multi-slide"
        subtitle="2 slides per view"
        title="Two-column slide track"
        description="Ideal for side-by-side comparison cards and split feature highlights with clean start alignment."
        specs={["basis-full sm:basis-1/2", "align='start'", "inline nav"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <MultiSlideCarousel
          label="Two slides per view"
          itemClassName="basis-full sm:basis-1/2"
        />
      </Stage>

      <Stage
        category="Multi-slide"
        subtitle="3 slides per view"
        title="Three-column metric stream"
        description="Balanced KPI row adapting from one card on small viewports to three equal columns on desktop."
        specs={[
          "basis-full sm:basis-1/2 lg:basis-1/3",
          "align='start'",
          "progress steps",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <MultiSlideCarousel
          label="Three slides per view"
          itemClassName="basis-full sm:basis-1/2 lg:basis-1/3"
          showProgress
        />
      </Stage>

      <Stage
        category="Multi-slide"
        subtitle="4 slides per view"
        title="Four-column compact shelf"
        description="Dense catalog layout showing four compact telemetry tiles simultaneously across wide viewports."
        specs={[
          "basis-full sm:basis-1/2 lg:basis-1/4",
          "align='start'",
          "CarouselDots",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <MultiSlideCarousel
          label="Four slides per view"
          itemClassName="basis-full sm:basis-1/2 lg:basis-1/4"
        />
      </Stage>
    </div>
  ),
});

export const ProgressBar = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <Stage
        category="Progress"
        subtitle="Step vs continuous modes"
        title="Carousel progress bar modes"
        description="Steps mode fills proportionally per snap (1/4 = 25%) so the bar never appears empty on load. Continuous mode tracks live drag and scroll offset."
        specs={["mode='steps'", "mode='continuous'", "showLabel"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex flex-col gap-6">
          <div className="border-line bg-card rounded-xl border p-5">
            <Carousel opts={{ align: "start" }} aria-label="Step progress">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <Typography
                    as="span"
                    className="text-foreground text-sm font-medium"
                  >
                    Step progress (default)
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    mode=&apos;steps&apos; · showLabel
                  </Typography>
                </div>
                <div className="flex items-center gap-2">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
              <CarouselContent>
                {METRICS.slice(0, 4).map((metric) => (
                  <CarouselItem key={metric.id} className="basis-full">
                    <MetricCard metric={metric} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-4">
                <CarouselProgress mode="steps" size="md" showLabel />
              </div>
            </Carousel>
          </div>

          <div className="border-line bg-card rounded-xl border p-5">
            <Carousel
              opts={{ dragFree: true, align: "start" }}
              aria-label="Continuous progress"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <Typography
                    as="span"
                    className="text-foreground text-sm font-medium"
                  >
                    Continuous scroll progress
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    mode=&apos;continuous&apos; · dragFree
                  </Typography>
                </div>
                <div className="flex items-center gap-2">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
              <CarouselContent>
                {METRICS.map((metric) => (
                  <CarouselItem
                    key={metric.id}
                    className="basis-full sm:basis-1/2"
                  >
                    <MetricCard metric={metric} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-4">
                <CarouselProgress mode="continuous" size="md" showLabel />
              </div>
            </Carousel>
          </div>
        </div>
      </Stage>

      <Stage
        category="Progress"
        subtitle="Semantic colors & sizes"
        title="Progress bar tokens and scales"
        description="Compare every semantic indicator color on the shared inset track alongside sm, md, and lg height steps."
        specs={["7 semantic colors", "sm / md / lg"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card overflow-hidden rounded-xl border">
          <Carousel aria-label="Progress tokens">
            <div className="border-line bg-section flex flex-wrap items-center justify-between gap-3 border-b px-6 py-3">
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
              >
                Step through slides to preview all bars live
              </Typography>
              <div className="flex items-center gap-2">
                <CarouselDots variant="fraction" />
                <CarouselPrevious placement="inline" size="icon-sm-full" />
                <CarouselNext placement="inline" size="icon-sm-full" />
              </div>
            </div>

            <CarouselContent className="p-6 pb-2">
              {FEATURES.map((slide) => (
                <CarouselItem key={slide.id} className="pl-0">
                  <div className="border-line bg-section rounded-lg border px-4 py-3">
                    <Typography
                      as="span"
                      className="text-foreground text-sm font-medium"
                    >
                      {slide.title}
                    </Typography>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="divide-line divide-y px-6 pb-4">
              {PROGRESS_COLORS.map(({ tone, label }) => (
                <Grid
                  cols="none"
                  gap="none"
                  key={tone}
                  className="grid-cols-1 items-center gap-3 py-3 sm:grid-cols-12"
                >
                  <Typography
                    as="span"
                    className="text-foreground-muted font-mono text-xs sm:col-span-3"
                  >
                    {label}
                  </Typography>
                  <div className="sm:col-span-9">
                    <CarouselProgress
                      color={tone}
                      mode="steps"
                      size="md"
                      showLabel
                    />
                  </div>
                </Grid>
              ))}
              {PROGRESS_SIZES.map((size) => (
                <Grid
                  cols="none"
                  gap="none"
                  key={size}
                  className="grid-cols-1 items-center gap-3 py-3 sm:grid-cols-12"
                >
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs sm:col-span-3"
                  >
                    size=&apos;{size}&apos;
                  </Typography>
                  <div className="sm:col-span-9">
                    <CarouselProgress mode="steps" size={size} />
                  </div>
                </Grid>
              ))}
            </div>
          </Carousel>
        </div>
      </Stage>
    </div>
  ),
});

export const IndicatorsAndNavigation = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <Stage
        category="Navigation"
        subtitle="Arrow placements"
        title="Outside, inside, and inline controls"
        description="Choose outside arrows centered on the viewport, inside arrows overlaid on full-bleed slides, or inline buttons inside headers and toolbars."
        specs={["outside", "inside", "inline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex flex-col gap-6">
          <div className="border-line bg-card rounded-xl border p-5">
            <Typography
              as="span"
              className="text-foreground-subtle mb-3 block font-mono text-xs"
            >
              placement=&apos;inside&apos;
            </Typography>
            <Carousel opts={{ loop: true }} aria-label="Inside navigation">
              <div className="relative">
                <CarouselContent>
                  {REGIONS.map((region) => (
                    <CarouselItem key={region.id}>
                      <div
                        className={cn(
                          "flex h-40 flex-col justify-center rounded-xl border px-16",
                          region.accent,
                        )}
                      >
                        <Typography
                          as="span"
                          className="font-mono text-xs font-semibold"
                        >
                          {region.code}
                        </Typography>
                        <Typography
                          as="h4"
                          className="text-foreground-emphasis mt-1 text-lg font-semibold"
                        >
                          {region.title}
                        </Typography>
                        <Typography
                          as="span"
                          className="text-foreground-muted mt-0.5 text-xs"
                        >
                          {region.zone} · {region.latency}
                        </Typography>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious placement="inside" variant="secondary" />
                <CarouselNext placement="inside" variant="secondary" />
              </div>
              <div className="mt-4 flex justify-center">
                <CarouselDots variant="bars" />
              </div>
            </Carousel>
          </div>

          <div className="border-line bg-card rounded-xl border p-5">
            <Carousel opts={{ loop: true }} aria-label="Inline indicators">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  placement=&apos;inline&apos; · bullets / bars / fraction
                </Typography>
                <div className="flex items-center gap-2">
                  <CarouselDots variant="fraction" />
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
              <CarouselContent>
                {FEATURES.map((slide) => (
                  <CarouselItem key={slide.id}>
                    <FeatureCard slide={slide} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
                <CarouselDots variant="bullets" />
                <CarouselDots variant="bars" />
              </div>
            </Carousel>
          </div>
        </div>
      </Stage>

      <Stage
        category="Navigation"
        subtitle="Synchronized thumbnails"
        title="Thumbnail navigation strip"
        description="Bind a compact strip of clickable thumbnail tabs directly to the main viewport selection state."
        specs={["CarouselThumbs", "CarouselThumb index={i}"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-xl px-14 sm:px-16">
          <Carousel opts={{ loop: true }} aria-label="Region gallery">
            <div className="relative">
              <CarouselContent>
                {REGIONS.map((region) => (
                  <CarouselItem key={region.id}>
                    <div
                      className={cn(
                        "flex h-52 flex-col justify-end rounded-2xl border p-6",
                        region.accent,
                      )}
                    >
                      <Badge variant="surface" size="sm" className="mb-2 w-fit">
                        {region.zone}
                      </Badge>
                      <Typography
                        as="h3"
                        className="text-foreground-emphasis text-xl font-bold"
                      >
                        {region.title}
                      </Typography>
                      <Typography
                        as="span"
                        variant="subtext"
                        className="text-foreground-muted mt-1 text-xs"
                      >
                        {region.code} · {region.latency}
                      </Typography>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious placement="outside" />
              <CarouselNext placement="outside" />
            </div>

            <CarouselThumbs className="mt-4">
              {REGIONS.map((region, index) => (
                <CarouselThumb
                  key={region.id}
                  index={index}
                  className="bg-section px-4 py-2"
                >
                  <Typography
                    as="span"
                    className="text-foreground font-mono text-xs font-medium"
                  >
                    {region.code}
                  </Typography>
                </CarouselThumb>
              ))}
            </CarouselThumbs>
          </Carousel>
        </div>
      </Stage>
    </div>
  ),
});

export const Orientation = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <Stage
        category="Orientation"
        subtitle="Horizontal axis"
        title="Horizontal carousel (default)"
        description="Standard left-to-right track with ArrowLeft and ArrowRight keyboard navigation."
        specs={["orientation='horizontal'", "ArrowLeft / ArrowRight"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-xl px-14 sm:px-16">
          <Carousel aria-label="Horizontal orientation">
            <div className="relative">
              <CarouselContent>
                {FEATURES.map((slide) => (
                  <CarouselItem key={slide.id}>
                    <FeatureCard slide={slide} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious placement="outside" />
              <CarouselNext placement="outside" />
            </div>
            <div className="mt-4 flex justify-center">
              <CarouselDots variant="bullets" />
            </div>
          </Carousel>
        </div>
      </Stage>

      <Stage
        category="Orientation"
        subtitle="Vertical axis"
        title="Vertical carousel"
        description="Vertical column track with upright up/down chevrons, fixed viewport height, and ArrowUp / ArrowDown keyboard support."
        specs={["orientation='vertical'", "ArrowUp / ArrowDown", "h-80"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-md pt-14 pb-16">
          <Carousel
            orientation="vertical"
            opts={{ loop: true }}
            aria-label="Vertical orientation"
          >
            <div className="relative h-80">
              <CarouselContent viewportClassName="h-80">
                {FEATURES.map((slide) => (
                  <CarouselItem key={slide.id} className="h-80">
                    <FeatureCard slide={slide} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious placement="outside" />
              <CarouselNext placement="outside" />
            </div>
            <div className="mt-16 flex justify-center">
              <CarouselDots variant="bars" />
            </div>
          </Carousel>
        </div>
      </Stage>
    </div>
  ),
});

export const OptionsAndPlayback = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <Stage
        category="Playback"
        subtitle="Autoplay plugin"
        title="Autoplay with play/pause control"
        description="Attach embla-carousel-autoplay and drop in CarouselAutoplayToggle for accessible play/pause control alongside progress feedback."
        specs={["Autoplay", "CarouselAutoplayToggle", "loop: true"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <AutoplayCarouselDemo />
      </Stage>

      <Stage
        category="Options"
        subtitle="Loop & free-drag"
        title="Infinite loop vs free scrolling"
        description="Compare continuous wrapped navigation (loop: true) against momentum scrolling without mandatory snap stops (dragFree: true)."
        specs={["loop: true", "dragFree: true"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex flex-col gap-6">
          <div className="border-line bg-card rounded-xl border p-5">
            <Carousel
              opts={{ loop: true, align: "start" }}
              aria-label="Looping carousel"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <Typography
                    as="span"
                    className="text-foreground text-sm font-medium"
                  >
                    Infinite loop
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    {"opts={{ loop: true }}"}
                  </Typography>
                </div>
                <div className="flex items-center gap-2">
                  <CarouselDots variant="fraction" />
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
              <CarouselContent>
                {METRICS.map((metric) => (
                  <CarouselItem
                    key={metric.id}
                    className="basis-full sm:basis-1/2 lg:basis-1/3"
                  >
                    <MetricCard metric={metric} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          <div className="border-line bg-card rounded-xl border p-5">
            <Carousel
              opts={{ dragFree: true, align: "start" }}
              aria-label="Free-drag carousel"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <Typography
                    as="span"
                    className="text-foreground text-sm font-medium"
                  >
                    Free drag momentum
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    {"opts={{ dragFree: true, align: 'start' }}"}
                  </Typography>
                </div>
                <div className="flex items-center gap-2">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
              <CarouselContent>
                {METRICS.map((metric) => (
                  <CarouselItem
                    key={metric.id}
                    className="basis-full sm:basis-1/2 lg:basis-1/3"
                  >
                    <MetricCard metric={metric} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="mt-4">
                <CarouselProgress mode="continuous" size="sm" />
              </div>
            </Carousel>
          </div>
        </div>
      </Stage>

      <Stage
        category="Options"
        subtitle="Paged groups"
        title="Scroll two slides at a time"
        description="Pair basis-1/2 with slidesToScroll: 2 to page through multi-column shelves cleanly."
        specs={["slidesToScroll: 2", "basis-1/2", "fraction"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Carousel
          opts={{ align: "start", slidesToScroll: 2 }}
          aria-label="Paged group carousel"
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <CarouselDots variant="fraction" />
            <div className="flex items-center gap-2">
              <CarouselPrevious placement="inline" size="icon-sm-full" />
              <CarouselNext placement="inline" size="icon-sm-full" />
            </div>
          </div>
          <CarouselContent>
            {METRICS.map((metric) => (
              <CarouselItem key={metric.id} className="basis-full sm:basis-1/2">
                <MetricCard metric={metric} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-4">
            <CarouselProgress mode="steps" showLabel />
          </div>
        </Carousel>
      </Stage>
    </div>
  ),
});
