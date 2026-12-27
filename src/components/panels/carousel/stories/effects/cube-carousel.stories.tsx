import { Cpu, Layers, type LucideIcon, ShieldCheck, Zap } from "lucide-react";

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

import { CubeCarousel } from "../../effects/cube-carousel";

interface CubeFace {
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

const FACES: ReadonlyArray<CubeFace> = [
  {
    id: "edge",
    tag: "Face 01",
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
    tag: "Face 02",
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
    tag: "Face 03",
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
    tag: "Face 04",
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

function FaceCard({
  face,
  compact = false,
}: {
  face: CubeFace;
  compact?: boolean;
}) {
  const Icon = face.icon;
  return (
    <Card
      data-slide-target
      className={cn(
        "border-control bg-card flex h-full flex-col justify-between border",
        compact ? "min-h-44" : "min-h-56",
      )}
    >
      <CardHeader className="gap-2">
        <div className="flex items-center justify-between gap-2">
          <div
            className={cn(
              "flex items-center justify-center rounded-lg border",
              compact ? "size-8" : "size-10",
              face.iconClass,
            )}
          >
            <Icon
              aria-hidden="true"
              className={compact ? "size-4" : "size-5"}
            />
          </div>
          <Badge variant="tint" color={face.tone} size="sm">
            {face.tag}
          </Badge>
        </div>
        <CardTitle as="h3" className={compact ? "text-base" : "text-lg"}>
          {face.title}
        </CardTitle>
        {!compact && (
          <CardDescription className="text-foreground-muted leading-relaxed">
            {face.description}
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
          {face.metric}
        </Typography>
        <Typography
          as="span"
          variant="caption"
          className="text-foreground-muted"
        >
          {face.metricLabel}
        </Typography>
      </CardFooter>
    </Card>
  );
}

const meta = preview.meta({
  ...title("panels", "carousel", "Effects", "cube-carousel"),
  component: CubeCarousel,
  tags: ["autodocs"],
  args: {
    shadow: true,
    brightnessModifier: 0.7,
    orientation: "horizontal",
    opts: { loop: true, align: "center" },
  },
  argTypes: {
    shadow: { control: "boolean" },
    brightnessModifier: {
      control: { type: "range", min: 0, max: 0.95, step: 0.05 },
    },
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
      subtitle="CubeCarousel"
      title="Interactive Playground"
      description="Four-sided 3D rotating cube carousel with dynamic face shading and an optional semantic scrim floor shadow."
      specs={["data-effect=cube", "perspective: 1200px", "floor shadow"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <div className="mx-auto w-full max-w-sm pb-8">
        <CubeCarousel
          key={`${String(args.shadow)}-${args.brightnessModifier}-${String(args.opts?.loop)}`}
          {...args}
          aria-label="Cube carousel playground"
        >
          <CarouselContent>
            {FACES.map((face) => (
              <CarouselItem key={face.id}>
                <FaceCard face={face} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex w-full items-center justify-between gap-3">
            <CarouselDots variant="fraction" />
            <div className="flex items-center gap-2">
              <CarouselPrevious placement="inline" size="icon-sm-full" />
              <CarouselNext placement="inline" size="icon-sm-full" />
            </div>
          </div>
        </CubeCarousel>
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
        subtitle="Default cube prism"
        title="Four-Sided Rotating Prism"
        description="Each slide rotates around the shared vertical cube center with backface culling and ambient floor elevation."
        specs={["shadow=true", "brightnessModifier=0.7"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="mx-auto w-full max-w-sm pb-8">
          <CubeCarousel aria-label="Default cube carousel">
            <CarouselContent>
              {FACES.map((face) => (
                <CarouselItem key={face.id}>
                  <FaceCard face={face} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-8 flex w-full items-center justify-between gap-3">
              <CarouselDots variant="fraction" />
              <div className="flex items-center gap-2">
                <CarouselPrevious placement="inline" size="icon-sm-full" />
                <CarouselNext placement="inline" size="icon-sm-full" />
              </div>
            </div>
          </CubeCarousel>
        </div>
      </Stage>

      <Stage
        category="Shading"
        subtitle="Shadow & brightness comparison"
        title="Floor Shadow vs. Clean Flat Lighting"
        description="Toggle the ambient floor shadow and tune brightnessModifier for high-contrast or flat minimal surfaces."
        specs={["shadow: false vs true", "brightnessModifier: 0.25 vs 0.85"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Section
            title="No shadow, light shading (0.25)"
            description="Minimal dimming keeps adjacent faces crisp without floor elevation."
          >
            <div className="mx-auto w-full max-w-xs pb-6">
              <CubeCarousel
                shadow={false}
                brightnessModifier={0.25}
                aria-label="Lightly shaded cube"
              >
                <CarouselContent>
                  {FACES.map((face) => (
                    <CarouselItem key={face.id}>
                      <FaceCard face={face} compact />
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
              </CubeCarousel>
            </div>
          </Section>

          <Section
            title="Deep shadow, high shading (0.85)"
            description="Stronger side-face darkening emphasizes directional lighting during rotation."
          >
            <div className="mx-auto w-full max-w-xs pb-8">
              <CubeCarousel
                shadow
                brightnessModifier={0.85}
                aria-label="Deeply shaded cube"
              >
                <CarouselContent>
                  {FACES.map((face) => (
                    <CarouselItem key={face.id}>
                      <FaceCard face={face} compact />
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <div className="mt-8 flex w-full items-center justify-between">
                  <CarouselDots variant="bars" />
                  <div className="flex items-center gap-1.5">
                    <CarouselPrevious placement="inline" size="icon-sm-full" />
                    <CarouselNext placement="inline" size="icon-sm-full" />
                  </div>
                </div>
              </CubeCarousel>
            </div>
          </Section>
        </Matrix>
      </Stage>

      <Stage
        category="Controls"
        subtitle="Indicators & bounded loop"
        title="Step Progress & Bullet Navigation"
        description="Combine CubeCarousel with CarouselProgress and bullet dots for guided four-step product reveals."
        specs={["CarouselProgress", "CarouselDots", "inline nav"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="mx-auto w-full max-w-sm pb-8">
          <CubeCarousel
            opts={{ loop: false, align: "center" }}
            aria-label="Bounded cube carousel"
          >
            <CarouselContent>
              {FACES.map((face) => (
                <CarouselItem key={face.id}>
                  <FaceCard face={face} compact />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="mt-8 flex w-full flex-col gap-3">
              <CarouselProgress mode="steps" size="sm" showLabel />
              <div className="flex items-center justify-between">
                <CarouselDots variant="bullets" />
                <div className="flex items-center gap-2">
                  <CarouselPrevious placement="inline" size="icon-sm-full" />
                  <CarouselNext placement="inline" size="icon-sm-full" />
                </div>
              </div>
            </div>
          </CubeCarousel>
        </div>
      </Stage>
    </div>
  ),
});
