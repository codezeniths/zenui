import {
  Activity,
  Cpu,
  Globe,
  Layers,
  type LucideIcon,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import {
  Card,
  CardContent,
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
} from "../index";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { CardsCarousel } from "../effects/cards-carousel";
import { CoverflowCarousel } from "../effects/coverflow-carousel";
import { CubeCarousel } from "../effects/cube-carousel";
import { FadeCarousel } from "../effects/fade-carousel";
import { FlipCarousel } from "../effects/flip-carousel";
import { Interactive3DCarousel } from "../effects/interactive-3d-carousel";
import { MarqueeCarousel } from "../effects/marquee-carousel";
import { OpacityCarousel } from "../effects/opacity-carousel";
import { ParallaxCarousel } from "../effects/parallax-carousel";
import { ScaleCarousel } from "../effects/scale-carousel";
import { WheelCarousel } from "../effects/wheel-carousel";

interface EffectSlide {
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
  iconClass: string;
}

const SLIDES: ReadonlyArray<EffectSlide> = [
  {
    id: "edge",
    code: "NODE-01",
    tag: "Routing",
    title: "Edge propagation",
    description:
      "Anycast ingress balances requests across distributed clusters.",
    metric: "12ms",
    metricLabel: "Median p50",
    icon: Zap,
    tone: "primary",
    surfaceClass: "bg-primary-subtle border-line",
    iconClass: "bg-primary-subtle text-primary-ink border-line",
  },
  {
    id: "tls",
    code: "NODE-02",
    tag: "Security",
    title: "Automated mutual TLS",
    description:
      "Short-lived service identities rotate transparently across nodes.",
    metric: "100%",
    metricLabel: "Encrypted",
    icon: ShieldCheck,
    tone: "success",
    surfaceClass: "bg-success-subtle border-line",
    iconClass: "bg-success-subtle text-success-ink border-line",
  },
  {
    id: "compute",
    code: "NODE-03",
    tag: "Compute",
    title: "Elastic burst pools",
    description: "Lightweight isolates scale automatically on queue pressure.",
    metric: "300ms",
    metricLabel: "Cold boot",
    icon: Cpu,
    tone: "info",
    surfaceClass: "bg-info-subtle border-line",
    iconClass: "bg-info-subtle text-info-ink border-line",
  },
  {
    id: "mesh",
    code: "NODE-04",
    tag: "Topology",
    title: "Multi-zone replication",
    description: "Consensus storage spans independent failure domains.",
    metric: "99.99%",
    metricLabel: "Target SLA",
    icon: Layers,
    tone: "violet",
    surfaceClass: "bg-violet-subtle border-line",
    iconClass: "bg-violet-subtle text-violet-ink border-line",
  },
  {
    id: "telemetry",
    code: "NODE-05",
    tag: "Observability",
    title: "Streaming telemetry",
    description: "Live trace aggregation keeps dashboards responsive.",
    metric: "482 GB/s",
    metricLabel: "Peak ingest",
    icon: Activity,
    tone: "cyan",
    surfaceClass: "bg-cyan-subtle border-line",
    iconClass: "bg-cyan-subtle text-cyan-ink border-line",
  },
  {
    id: "regions",
    code: "NODE-06",
    tag: "Coverage",
    title: "Global edge footprint",
    description: "Eighteen active regions stay synced with auto failover.",
    metric: "18 / 18",
    metricLabel: "Healthy",
    icon: Globe,
    tone: "amber",
    surfaceClass: "bg-amber-subtle border-line",
    iconClass: "bg-amber-subtle text-amber-ink border-line",
  },
];

const TICKER_ITEMS = [
  { id: "t1", label: "Edge API", tone: "primary" as const, value: "99.99%" },
  { id: "t2", label: "TLS Mesh", tone: "success" as const, value: "Active" },
  { id: "t3", label: "Ingress US", tone: "info" as const, value: "11ms" },
  { id: "t4", label: "Archive EU", tone: "violet" as const, value: "18ms" },
  { id: "t5", label: "Telemetry", tone: "cyan" as const, value: "482 GB/s" },
  { id: "t6", label: "Queue Depth", tone: "amber" as const, value: "Nominal" },
];

function GallerySlideCard({ slide }: { slide: EffectSlide }) {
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

function ParallaxGallerySlide({ slide }: { slide: EffectSlide }) {
  const Icon = slide.icon;
  return (
    <Card
      data-slide-target
      className={cn(
        "relative flex min-h-40 flex-col justify-between overflow-hidden border",
        slide.surfaceClass,
      )}
    >
      <div
        aria-hidden="true"
        data-parallax-layer
        data-parallax-factor="0.3"
        className="pointer-events-none absolute inset-0 flex items-center justify-end pr-6 opacity-25"
      >
        <Icon className="text-foreground size-28" />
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
        <div data-parallax="-32">
          <CardTitle as="h3" className="text-foreground-emphasis text-base">
            {slide.title}
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="z-raised relative pt-0">
        <div data-parallax="-14" className="flex items-baseline gap-2">
          <Typography
            as="span"
            className="text-foreground-emphasis font-mono text-lg font-bold"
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

function GalleryTile({
  name,
  badge,
  children,
}: {
  name: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="border-line bg-section flex flex-col gap-3 border p-4">
      <div className="flex items-center justify-between gap-2">
        <Typography as="span" className="text-foreground font-mono text-sm">
          {name}
        </Typography>
        <Badge variant="outline" size="xs">
          {badge}
        </Badge>
      </div>
      <div className="min-w-0 overflow-hidden">{children}</div>
    </Card>
  );
}

function TileFooter({
  variant = "bullets",
}: {
  variant?: "bullets" | "bars" | "fraction";
}) {
  return (
    <div className="mt-3 flex w-full items-center justify-between gap-2">
      <CarouselDots variant={variant} />
      <div className="flex items-center gap-1.5">
        <CarouselPrevious placement="inline" size="icon-sm-full" />
        <CarouselNext placement="inline" size="icon-sm-full" />
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects"),
  component: CardsCarousel,
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="11 drop-in Embla treatments"
      title="Carousel Effects Gallery"
      description="Optional 3D perspective, planar focus, parallax, and continuous marquee effects built on the base Carousel primitive. Every effect preserves data-slot, ref forwarding, keyboard navigation, semantic tokens, and reduced-motion fallbacks. Open any individual effect entry in the sidebar for full Controls and multi-stage showcases."
      specs={["11 effects", "data-effect contract", "prefers-reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        <GalleryTile name="CardsCarousel" badge="Deck">
          <CardsCarousel aria-label="Cards gallery">
            <CarouselContent>
              {SLIDES.slice(0, 4).map((slide) => (
                <CarouselItem key={slide.id}>
                  <GallerySlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <TileFooter variant="fraction" />
          </CardsCarousel>
        </GalleryTile>

        <GalleryTile name="CoverflowCarousel" badge="3D">
          <CoverflowCarousel aria-label="Coverflow gallery">
            <CarouselContent>
              {SLIDES.slice(0, 5).map((slide) => (
                <CarouselItem key={slide.id} className="basis-3/4">
                  <GallerySlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <TileFooter />
          </CoverflowCarousel>
        </GalleryTile>

        <GalleryTile name="CubeCarousel" badge="3D">
          <CubeCarousel aria-label="Cube gallery">
            <CarouselContent>
              {SLIDES.slice(0, 4).map((slide) => (
                <CarouselItem key={slide.id}>
                  <GallerySlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <TileFooter variant="fraction" />
          </CubeCarousel>
        </GalleryTile>

        <GalleryTile name="FadeCarousel" badge="Opacity">
          <FadeCarousel aria-label="Fade gallery">
            <CarouselContent>
              {SLIDES.slice(0, 4).map((slide) => (
                <CarouselItem key={slide.id}>
                  <GallerySlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <TileFooter variant="bars" />
          </FadeCarousel>
        </GalleryTile>

        <GalleryTile name="FlipCarousel" badge="3D">
          <FlipCarousel aria-label="Flip gallery">
            <CarouselContent>
              {SLIDES.slice(0, 4).map((slide) => (
                <CarouselItem key={slide.id}>
                  <GallerySlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <TileFooter variant="fraction" />
          </FlipCarousel>
        </GalleryTile>

        <GalleryTile name="Interactive3DCarousel" badge="Depth">
          <Interactive3DCarousel aria-label="Interactive 3D gallery">
            <CarouselContent>
              {SLIDES.slice(0, 5).map((slide) => (
                <CarouselItem key={slide.id} className="basis-3/4">
                  <GallerySlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <TileFooter />
          </Interactive3DCarousel>
        </GalleryTile>

        <GalleryTile name="OpacityCarousel" badge="Focus">
          <OpacityCarousel aria-label="Opacity gallery">
            <CarouselContent>
              {SLIDES.slice(0, 5).map((slide) => (
                <CarouselItem key={slide.id} className="basis-2/3">
                  <GallerySlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <TileFooter />
          </OpacityCarousel>
        </GalleryTile>

        <GalleryTile name="ParallaxCarousel" badge="Layers">
          <ParallaxCarousel aria-label="Parallax gallery">
            <CarouselContent>
              {SLIDES.slice(0, 4).map((slide) => (
                <CarouselItem key={slide.id}>
                  <ParallaxGallerySlide slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <TileFooter variant="bars" />
          </ParallaxCarousel>
        </GalleryTile>

        <GalleryTile name="ScaleCarousel" badge="Zoom">
          <ScaleCarousel aria-label="Scale gallery">
            <CarouselContent>
              {SLIDES.slice(0, 5).map((slide) => (
                <CarouselItem key={slide.id} className="basis-2/3">
                  <GallerySlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <TileFooter />
          </ScaleCarousel>
        </GalleryTile>

        <GalleryTile name="WheelCarousel" badge="Drum">
          <WheelCarousel radius={190} aria-label="Wheel gallery">
            <CarouselContent>
              {SLIDES.slice(0, 5).map((slide) => (
                <CarouselItem key={slide.id} className="basis-2/3">
                  <GallerySlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <TileFooter variant="fraction" />
          </WheelCarousel>
        </GalleryTile>
      </Matrix>

      <div className="mt-6">
        <GalleryTile name="MarqueeCarousel" badge="Continuous">
          <MarqueeCarousel
            speed={1.2}
            startDelay={400}
            aria-label="Marquee gallery"
          >
            <CarouselContent>
              {TICKER_ITEMS.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="basis-1/2 sm:basis-1/3 lg:basis-1/4"
                >
                  <Card className="border-line bg-card flex items-center justify-between gap-2 border px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Sparkles
                        aria-hidden="true"
                        className="text-foreground-muted size-4 shrink-0"
                      />
                      <Typography as="span" className="text-sm font-medium">
                        {item.label}
                      </Typography>
                    </div>
                    <Badge variant="tint" color={item.tone} size="xs">
                      {item.value}
                    </Badge>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </MarqueeCarousel>
        </GalleryTile>
      </div>
    </Stage>
  ),
});
