import type { ReactNode } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "../../../../storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

import { AnimatedGridPattern } from "../effects/animated-grid-pattern";
import { BackgroundBeams } from "../effects/background-beams";
import { BackgroundPaths } from "../effects/background-paths";
import { BackgroundRippleEffect } from "../effects/background-ripple-effect";
import { CanvasRevealEffect } from "../effects/canvas-reveal-effect";
import { DotField } from "../effects/dot-field";
import { DotPattern } from "../effects/dot-pattern";
import { GridPattern } from "../effects/grid-pattern";
import { InkBackground } from "../effects/ink-background";
import { InteractiveGridPattern } from "../effects/interactive-grid";
import { LightRays } from "../effects/light-rays";
import { LiquidGlass } from "../effects/liquid-glass";
import { MaskContainer } from "../effects/mask-container";
import { NoiseTexture } from "../effects/noise-texture";
import { RetroGrid } from "../effects/retro-grid";
import { Ripple } from "../effects/ripple";
import { ShapeHero } from "../effects/shape-hero";
import { Spotlight } from "../effects/spotlight";
import { StripedPattern } from "../effects/striped-pattern";
import { TopoBackground } from "../effects/topo-background";

const meta = preview.meta({
  ...title("layout", "background", "Effects"),
  parameters: { controls: { disable: true } },
});

export default meta;

function EffectCard({
  name,
  badge,
  description,
  children,
  tall = false,
}: {
  name: string;
  badge: string;
  description: string;
  children: ReactNode;
  tall?: boolean;
}) {
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle>{name}</CardTitle>
          <Badge variant="tint" color="primary" size="sm">
            {badge}
          </Badge>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          className={
            tall
              ? "border-line bg-background relative h-72 w-full overflow-hidden rounded-lg border"
              : "border-line bg-background relative h-48 w-full overflow-hidden rounded-lg border"
          }
        >
          {children}
        </div>
      </CardContent>
    </Card>
  );
}

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="20 background treatments"
      title="Background effects gallery"
      description="Patterns, interactive surfaces, atmospheric lighting, and canvas/WebGL shaders aligned to semantic tokens and reduced-motion preferences. Open any individual effect in the sidebar for full Controls and multi-stage showcases."
      specs={["20 effects", "data-effect contract", "prefers-reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        <EffectCard
          name="GridPattern"
          badge="Pattern"
          description="Static SVG coordinate grid with highlight cells and fades."
        >
          <GridPattern
            fade="radial"
            squares={[
              [2, 1],
              [5, 2],
              [8, 3],
            ]}
          />
        </EffectCard>

        <EffectCard
          name="AnimatedGridPattern"
          badge="Pattern"
          description="Stochastic pulsing SVG squares across a grid matrix."
        >
          <AnimatedGridPattern fade="edges" numSquares={12} />
        </EffectCard>

        <EffectCard
          name="DotPattern"
          badge="Pattern"
          description="SVG halftone dots with optional ambient glow."
        >
          <DotPattern fade="radial" glow />
        </EffectCard>

        <EffectCard
          name="StripedPattern"
          badge="Pattern"
          description="Diagonal hatched SVG tile pattern."
        >
          <StripedPattern direction="left" fade="edges" />
        </EffectCard>

        <EffectCard
          name="NoiseTexture"
          badge="Pattern"
          description="Procedural SVG film grain via feTurbulence."
        >
          <NoiseTexture fade="edges" />
        </EffectCard>

        <EffectCard
          name="InteractiveGridPattern"
          badge="Interactive"
          description="Pointer-hover illumination across grid cells."
        >
          <InteractiveGridPattern variant="primary" fade="radial" />
        </EffectCard>

        <EffectCard
          name="BackgroundRippleEffect"
          badge="Interactive"
          description="Click any cell to trigger a harmonic ripple."
        >
          <BackgroundRippleEffect rows={5} cols={10} cellSize={44} />
        </EffectCard>

        <EffectCard
          name="MaskContainer"
          badge="Interactive"
          description="Cursor-tracking circular mask revealing hidden content."
        >
          <MaskContainer
            className="h-full min-h-0"
            revealSize={200}
            revealText={
              <Typography variant="h4">Revealed through aperture</Typography>
            }
          >
            <Typography variant="h4">Move pointer to reveal</Typography>
          </MaskContainer>
        </EffectCard>

        <EffectCard
          name="LiquidGlass"
          badge="Interactive"
          description="Refractive backdrop surface with graceful fallbacks."
        >
          <DotPattern variant="primary" />
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <LiquidGlass className="border-line flex items-center justify-center border px-6 py-4">
              <Typography variant="label">Refractive glass</Typography>
            </LiquidGlass>
          </div>
        </EffectCard>

        <EffectCard
          name="ShapeHero"
          badge="Interactive"
          description="Draggable physics capsules inside a hero frame."
          tall
        >
          <ShapeHero
            className="h-full min-h-0 pt-8 pb-8"
            as="h3"
            title="Gravity"
            description="Drag a capsule to toss it."
            actions={null}
          />
        </EffectCard>

        <EffectCard
          name="BackgroundBeams"
          badge="Atmospheric"
          description="Radiant light beams tracing SVG spline paths."
        >
          <BackgroundBeams />
        </EffectCard>

        <EffectCard
          name="Spotlight"
          badge="Atmospheric"
          description="Sweeping directional ambient light cones."
        >
          <Spotlight />
        </EffectCard>

        <EffectCard
          name="LightRays"
          badge="Atmospheric"
          description="Volumetric rays drifting gently downward."
        >
          <LightRays />
        </EffectCard>

        <EffectCard
          name="Ripple"
          badge="Atmospheric"
          description="Concentric acoustic wave rings."
        >
          <Ripple mainCircleSize={80} numCircles={6} />
        </EffectCard>

        <EffectCard
          name="BackgroundPaths"
          badge="Atmospheric"
          description="Multi-layered flowing canvas ribbon parting around the cursor."
        >
          <BackgroundPaths className="h-full min-h-0" count={24} />
        </EffectCard>

        <EffectCard
          name="CanvasRevealEffect"
          badge="Shader"
          description="React Three Fiber dot-matrix reveal shader."
        >
          <CanvasRevealEffect animationSpeed={0.8} />
        </EffectCard>

        <EffectCard
          name="RetroGrid"
          badge="Shader"
          description="Perspective grid shader with CSS fallback."
        >
          <RetroGrid variant="primary" />
        </EffectCard>

        <EffectCard
          name="DotField"
          badge="Canvas"
          description="Spring-coupled halftone membrane with click shockwaves."
        >
          <DotField className="h-full min-h-0" />
        </EffectCard>

        <EffectCard
          name="TopoBackground"
          badge="Canvas"
          description="Marching-squares contour map with cursor hills."
        >
          <TopoBackground className="h-full min-h-0" />
        </EffectCard>

        <EffectCard
          name="InkBackground"
          badge="Shader"
          description="WebGL2 fluid ink simulation with static fallback."
          tall
        >
          <InkBackground className="h-full min-h-0" text="Zen ink" />
        </EffectCard>
      </Matrix>
    </Stage>
  ),
});
