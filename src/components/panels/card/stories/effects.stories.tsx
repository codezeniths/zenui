import { CardContent, CardDescription, CardHeader, CardTitle } from "../index";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  CardBody,
  PerspectiveCard,
  PerspectiveCardContent,
  PerspectiveCardDescription,
  PerspectiveCardHeader,
  PerspectiveCardTitle,
} from "../effects/perspective-card";
import { AmbientGlowCard } from "../effects/ambient-glow";
import { BorderBeamCard } from "../effects/border-beam";
import { CardSpotlight } from "../effects/card-spotlight";
import { CometCard } from "../effects/comet-card";
import { GradientHoverCard } from "../effects/gradient-hover-border";
import { GradientWashCard } from "../effects/gradient-wash";
import { Interactive3DCard } from "../effects/interactive-3d-card";
import { MagicCard } from "../effects/magic-card";
import { OrbitalRingsCard } from "../effects/orbital-rings";
import { ParticleCard } from "../effects/particle-card";
import { ShineBorderCard } from "../effects/shine-border";

const meta = preview.meta({
  ...title("panels", "card", "Effects"),
  component: AmbientGlowCard,
  parameters: { controls: { disable: true } },
});

export default meta;

function SampleBody({
  name,
  badge,
  summary,
}: {
  name: string;
  badge: string;
  summary: string;
}) {
  return (
    <>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle>{name}</CardTitle>
          <Badge variant="tint" color="primary" size="sm">
            {badge}
          </Badge>
        </div>
        <CardDescription>data-effect ready</CardDescription>
      </CardHeader>
      <CardContent>
        <Typography variant="subtext" color="muted">
          {summary}
        </Typography>
      </CardContent>
    </>
  );
}

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="12 drop-in treatments"
      title="Card Effects Gallery"
      description="Optional visual, border, lighting, 3D tilt, and canvas treatments built on the base Card primitive. Every effect preserves data-slot, ref forwarding, asChild delegation, 17 semantic tones, and reduced-motion fallbacks. Open any individual effect entry in the sidebar for full Controls and multi-stage showcases."
      specs={["12 effects", "17 semantic tones", "data-effect contract"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Matrix columns={3}>
          <AmbientGlowCard
            tone="primary"
            glowPreset="diagonal"
            intensity="soft"
            className="h-full"
          >
            <SampleBody
              name="AmbientGlowCard"
              badge="Aura"
              summary="Soft blurred corner orbs and overhead cones driven by semantic tokens."
            />
          </AmbientGlowCard>

          <BorderBeamCard tone="cyan" className="h-full">
            <SampleBody
              name="BorderBeamCard"
              badge="Beam"
              summary="Traveling luminous perimeter beam clipped strictly to the card border."
            />
          </BorderBeamCard>

          <CardSpotlight tone="violet" className="h-full">
            <SampleBody
              name="CardSpotlight"
              badge="Canvas"
              summary="Pointer-tracking radial spotlight revealing an animated dot matrix."
            />
          </CardSpotlight>

          <CometCard tone="indigo" shadowDepth="subtle" className="h-full">
            <SampleBody
              name="CometCard"
              badge="3D"
              summary="Spring-damped gyroscopic tilt paired with a subtle specular glare."
            />
          </CometCard>

          <GradientHoverCard tone="emerald" className="h-full">
            <SampleBody
              name="GradientHoverCard"
              badge="Hover"
              summary="Cursor-following hairline border highlight using mask exclusion."
            />
          </GradientHoverCard>

          <GradientWashCard
            tone="teal"
            trigger="always"
            direction="radial-tr"
            className="h-full"
          >
            <SampleBody
              name="GradientWashCard"
              badge="Wash"
              summary="Directional or radial translucent surface wash with OKLab blending."
            />
          </GradientWashCard>

          <Interactive3DCard tone="primary" className="h-full">
            <SampleBody
              name="Interactive3DCard"
              badge="Tilt"
              summary="Decoupled static-stage perspective tilt preventing hover jitter."
            />
          </Interactive3DCard>

          <MagicCard tone="fuchsia" mode="gradient" className="h-full">
            <SampleBody
              name="MagicCard"
              badge="Torch"
              summary="Cursor-tracking gradient border spotlight and interior surface wash."
            />
          </MagicCard>

          <OrbitalRingsCard
            tone="amber"
            placement="split-right"
            className="h-full"
          >
            <SampleBody
              name="OrbitalRingsCard"
              badge="Arcs"
              summary="Layered translucent orbital discs with tinted hairline borders."
            />
          </OrbitalRingsCard>

          <ParticleCard tone="cyan" className="h-full">
            <SampleBody
              name="ParticleCard"
              badge="Field"
              summary="Shared halftone spring-membrane canvas responding to pointer motion."
            />
          </ParticleCard>

          <PerspectiveCard className="w-full" containerClassName="py-0 h-full">
            <CardBody className="size-full">
              <PerspectiveCardHeader>
                <PerspectiveCardTitle>PerspectiveCard</PerspectiveCardTitle>
                <PerspectiveCardDescription>
                  Floating depth layers
                </PerspectiveCardDescription>
              </PerspectiveCardHeader>
              <PerspectiveCardContent>
                <Typography variant="subtext" color="muted">
                  Composable 3D card body where nested items lift along the Z
                  axis.
                </Typography>
              </PerspectiveCardContent>
            </CardBody>
          </PerspectiveCard>

          <ShineBorderCard tone="rose" className="h-full">
            <SampleBody
              name="ShineBorderCard"
              badge="Shine"
              summary="CSS-keyframe sweeping radial border highlight honoring reduced motion."
            />
          </ShineBorderCard>
        </Matrix>
      </div>
    </Stage>
  ),
});
