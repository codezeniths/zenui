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

import { CardsCarousel } from "../../effects/cards-carousel";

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
  ...title("panels", "carousel", "Effects", "cards-carousel"),
  component: CardsCarousel,
  tags: ["autodocs"],
  args: {
    stackOffset: 12,
    scaleStep: 0.05,
    maxVisible: 4,
    orientation: "horizontal",
    opts: { loop: false, align: "start" },
  },
  argTypes: {
    stackOffset: { control: { type: "range", min: 0, max: 32, step: 2 } },
    scaleStep: { control: { type: "range", min: 0.01, max: 0.15, step: 0.01 } },
    maxVisible: { control: { type: "range", min: 2, max: 6, step: 1 } },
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
      subtitle="CardsCarousel"
      title="Interactive Playground"
      description="Stacked card deck carousel where upcoming slides recede along the vertical and Z axes while dismissed slides rotate cleanly off the front."
      specs={["data-effect=cards", "perspective: 1200px", "stackOffset"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <div className="mx-auto w-full max-w-md pt-6">
        <CardsCarousel
          key={`${args.orientation}-${args.stackOffset}-${args.scaleStep}-${args.maxVisible}-${String(args.opts?.loop)}`}
          {...args}
          aria-label="Cards carousel playground"
        >
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem key={slide.id}>
                <SlideCard slide={slide} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-5 flex items-center justify-between gap-3">
            <CarouselDots variant="fraction" />
            <div className="flex items-center gap-2">
              <CarouselPrevious placement="inline" size="icon-sm-full" />
              <CarouselNext placement="inline" size="icon-sm-full" />
            </div>
          </div>
        </CardsCarousel>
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
        subtitle="Default horizontal deck"
        title="Stacked Deck Progression"
        description="Upcoming cards remain visible behind the active surface, signaling deck depth without stealing horizontal viewport space."
        specs={["stackOffset=12", "scaleStep=0.05", "maxVisible=4"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="mx-auto w-full max-w-md pt-8">
          <CardsCarousel aria-label="Default cards deck">
            <CarouselContent>
              {SLIDES.slice(0, 5).map((slide) => (
                <CarouselItem key={slide.id}>
                  <SlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-5 flex items-center justify-between gap-3">
              <CarouselDots variant="fraction" />
              <div className="flex items-center gap-2">
                <CarouselPrevious placement="inline" size="icon-sm-full" />
                <CarouselNext placement="inline" size="icon-sm-full" />
              </div>
            </div>
          </CardsCarousel>
        </div>
      </Stage>

      <Stage
        category="Depth"
        subtitle="Spacing & scale steps"
        title="Tight vs. Dramatic Stack Geometry"
        description="Adjust stackOffset, scaleStep, and maxVisible to move from subtle layered tabs to a pronounced fanned stack."
        specs={["stackOffset: 6 vs 22", "scaleStep: 0.03 vs 0.09"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Section
            title="Subtle stack (offset 6, step 0.03)"
            description="Restrained depth ideal for compact dashboards and mobile cards."
          >
            <div className="mx-auto w-full max-w-sm pt-4">
              <CardsCarousel
                stackOffset={6}
                scaleStep={0.03}
                maxVisible={3}
                aria-label="Subtle cards stack"
              >
                <CarouselContent>
                  {SLIDES.slice(0, 4).map((slide) => (
                    <CarouselItem key={slide.id}>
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
              </CardsCarousel>
            </div>
          </Section>

          <Section
            title="Pronounced stack (offset 22, step 0.09)"
            description="Wide vertical step and aggressive recession emphasize card sequence."
          >
            <div className="mx-auto w-full max-w-sm pt-12">
              <CardsCarousel
                stackOffset={22}
                scaleStep={0.09}
                maxVisible={5}
                aria-label="Dramatic cards stack"
              >
                <CarouselContent>
                  {SLIDES.slice(0, 5).map((slide) => (
                    <CarouselItem key={slide.id}>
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
              </CardsCarousel>
            </div>
          </Section>
        </Matrix>
      </Stage>

      <Stage
        category="Controls"
        subtitle="Looping & progress indicator"
        title="Continuous Loop with Step Progress"
        description="Pair opts={{ loop: true }} with CarouselProgress and inline controls for guided onboarding decks."
        specs={["opts.loop=true", "CarouselProgress", "fraction + progress"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="mx-auto w-full max-w-md pt-6">
          <CardsCarousel
            opts={{ loop: true, align: "start" }}
            aria-label="Looping cards deck"
          >
            <CarouselContent>
              {SLIDES.map((slide) => (
                <CarouselItem key={slide.id}>
                  <SlideCard slide={slide} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-5 flex flex-col gap-3">
              <CarouselProgress mode="steps" size="sm" showLabel />
              <div className="flex items-center justify-between gap-2">
                <CarouselDots variant="bullets" />
                <div className="flex items-center gap-2">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
            </div>
          </CardsCarousel>
        </div>
      </Stage>
    </div>
  ),
});
