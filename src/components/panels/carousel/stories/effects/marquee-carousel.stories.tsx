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
  CarouselAutoplayToggle,
  CarouselContent,
  CarouselItem,
} from "../../index";
import { Section, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Card } from "#components/panels/card";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { MarqueeCarousel } from "../../effects/marquee-carousel";

interface TickerItem {
  id: string;
  label: string;
  value: string;
  tone: "primary" | "success" | "info" | "violet" | "cyan" | "amber";
  icon: LucideIcon;
}

const TICKER_ITEMS: ReadonlyArray<TickerItem> = [
  {
    id: "t1",
    label: "Edge API",
    value: "99.99%",
    tone: "primary",
    icon: Zap,
  },
  {
    id: "t2",
    label: "TLS Mesh",
    value: "Active",
    tone: "success",
    icon: ShieldCheck,
  },
  {
    id: "t3",
    label: "Ingress US",
    value: "11ms",
    tone: "info",
    icon: Cpu,
  },
  {
    id: "t4",
    label: "Archive EU",
    value: "18ms",
    tone: "violet",
    icon: Layers,
  },
  {
    id: "t5",
    label: "Telemetry",
    value: "482 GB/s",
    tone: "cyan",
    icon: Activity,
  },
  {
    id: "t6",
    label: "Global Nodes",
    value: "18 / 18",
    tone: "amber",
    icon: Globe,
  },
];

function TickerCard({
  item,
  variant = "card",
}: {
  item: TickerItem;
  variant?: "card" | "section";
}) {
  const Icon = item.icon;
  return (
    <Card
      className={
        variant === "section"
          ? "border-line bg-section flex items-center justify-between gap-3 border px-4 py-3"
          : "border-line bg-card flex items-center justify-between gap-3 border px-4 py-3"
      }
    >
      <div className="flex items-center gap-2.5">
        <Icon
          aria-hidden="true"
          className="text-foreground-muted size-4 shrink-0"
        />
        <Typography
          as="span"
          className={
            variant === "section"
              ? "font-mono text-xs font-medium"
              : "text-sm font-medium"
          }
        >
          {item.label}
        </Typography>
      </div>
      <Badge
        variant={variant === "section" ? "outline" : "tint"}
        color={variant === "section" ? undefined : item.tone}
        size="xs"
      >
        {item.value}
      </Badge>
    </Card>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "marquee-carousel"),
  component: MarqueeCarousel,
  tags: ["autodocs"],
  args: {
    speed: 1.5,
    direction: "forward",
    playOnInit: true,
    stopOnHover: true,
    hoverStopDuration: 1500,
    hoverResumeDuration: 900,
    stopOnFocusIn: true,
    stopOnInteraction: false,
    startDelay: 300,
    orientation: "horizontal",
    opts: { loop: true, dragFree: true },
  },
  argTypes: {
    speed: { control: { type: "range", min: 0.4, max: 5, step: 0.2 } },
    direction: { control: "select", options: ["forward", "backward"] },
    playOnInit: { control: "boolean" },
    stopOnHover: { control: "boolean" },
    hoverStopDuration: {
      control: { type: "range", min: 200, max: 5000, step: 200 },
    },
    hoverResumeDuration: {
      control: { type: "range", min: 200, max: 3000, step: 100 },
    },
    stopOnFocusIn: { control: "boolean" },
    stopOnInteraction: { control: "boolean" },
    startDelay: { control: { type: "range", min: 0, max: 2000, step: 100 } },
    orientation: { control: "select", options: ["horizontal", "vertical"] },
    opts: { control: "object" },
    plugins: { control: false },
    rootNode: { control: false },
    setApi: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="MarqueeCarousel"
      title="Interactive Playground"
      description="Continuous linear marquee stream with C1-smooth momentum deceleration on hover or focus and seamless spin-up on leave."
      specs={["data-effect=marquee", "stopOnHover", "direction"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <MarqueeCarousel
        key={`${args.speed}-${args.direction}-${String(args.playOnInit)}-${String(args.stopOnHover)}-${args.hoverStopDuration}-${args.hoverResumeDuration}-${String(args.stopOnFocusIn)}-${String(args.stopOnInteraction)}-${args.startDelay}`}
        {...args}
        aria-label="Marquee carousel playground"
      >
        <div className="mb-3 flex justify-end">
          <CarouselAutoplayToggle />
        </div>
        <CarouselContent>
          {TICKER_ITEMS.map((item) => (
            <CarouselItem
              key={item.id}
              className="basis-1/2 sm:basis-1/3 lg:basis-1/4"
            >
              <TickerCard item={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </MarqueeCarousel>
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Direction"
        subtitle="Forward vs. backward streams"
        title="Opposing Marquee Ribbons"
        description="Pair forward and backward MarqueeCarousel streams for balanced status tickers and partner strips."
        specs={["direction='forward'", "direction='backward'"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="flex flex-col gap-4">
          <MarqueeCarousel
            direction="forward"
            speed={1.4}
            startDelay={200}
            hoverStopDuration={1400}
            aria-label="Forward marquee ribbon"
          >
            <CarouselContent>
              {TICKER_ITEMS.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="basis-1/2 sm:basis-1/3 lg:basis-1/4"
                >
                  <TickerCard item={item} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </MarqueeCarousel>

          <MarqueeCarousel
            direction="backward"
            speed={1.1}
            startDelay={200}
            hoverStopDuration={1400}
            aria-label="Backward marquee ribbon"
          >
            <CarouselContent>
              {TICKER_ITEMS.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="basis-1/2 sm:basis-1/3 lg:basis-1/4"
                >
                  <TickerCard item={item} variant="section" />
                </CarouselItem>
              ))}
            </CarouselContent>
          </MarqueeCarousel>
        </div>
      </Stage>

      <Stage
        category="Interaction"
        subtitle="Hover deceleration vs. steady glide"
        title="Pause-on-Hover & Speed Comparison"
        description="Hover over the top stream to feel smooth deceleration; the lower stream runs at higher cruising velocity without pausing."
        specs={["stopOnHover=true", "stopOnHover=false", "speed: 0.9 vs 2.8"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex flex-col gap-6">
          <Section
            title="Slow with pause on hover (speed 0.9, hoverStopDuration 800ms)"
            description="Decelerates smoothly to a full stop on mouse enter or keyboard focus inside a slide."
          >
            <MarqueeCarousel
              speed={0.9}
              stopOnHover
              hoverStopDuration={800}
              hoverResumeDuration={700}
              startDelay={200}
              aria-label="Hover-pausing marquee"
            >
              <div className="mb-3 flex justify-end">
                <CarouselAutoplayToggle />
              </div>
              <CarouselContent>
                {TICKER_ITEMS.map((item) => (
                  <CarouselItem
                    key={item.id}
                    className="basis-1/2 sm:basis-1/3 lg:basis-1/4"
                  >
                    <TickerCard item={item} />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </MarqueeCarousel>
          </Section>

          <Section
            title="High-velocity continuous stream (speed 2.8, stopOnHover false)"
            description="Maintains constant linear motion regardless of pointer position while still honoring prefers-reduced-motion."
          >
            <MarqueeCarousel
              speed={2.8}
              stopOnHover={false}
              startDelay={200}
              aria-label="High speed continuous marquee"
            >
              <CarouselContent>
                {TICKER_ITEMS.map((item) => (
                  <CarouselItem
                    key={item.id}
                    className="basis-1/2 sm:basis-1/3 lg:basis-1/5"
                  >
                    <Card className="border-line bg-card flex items-center gap-2 border px-3 py-2.5">
                      <Sparkles
                        aria-hidden="true"
                        className="text-foreground-muted size-3.5 shrink-0"
                      />
                      <Typography as="span" className="text-xs font-medium">
                        {item.label}
                      </Typography>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </MarqueeCarousel>
          </Section>
        </div>
      </Stage>
    </div>
  ),
});
