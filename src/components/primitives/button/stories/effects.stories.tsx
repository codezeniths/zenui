import { ArrowRight, Sparkles, Zap } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { GradientButton } from "../effects/gradient-button";
import { HoverBorderGradient } from "../effects/hover-border-gradient";
import { InteractiveHoverButton } from "../effects/interactive-hover-button";
import { PulsatingButton } from "../effects/pulsating-button";
import { RippleButton } from "../effects/ripple-button";
import { ShimmerButton } from "../effects/shimmer-button";
import { ShinyButton } from "../effects/shiny-button";

const meta = preview.meta({
  ...title("primitives", "button", "Effects"),
  component: ShimmerButton,
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="7 drop-in treatments"
      title="Button Effects Gallery"
      description="Optional visual and motion wrappers built on the base Button primitive. Every effect preserves data-slot, ref forwarding, disabled and loading states, asChild delegation, and reduced-motion fallbacks. Open any individual effect entry in the sidebar for full Controls and multi-stage showcases."
      specs={["data-effect", "asChild safe", "prefers-reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-5xl">
        <Matrix columns={3}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>ShimmerButton</CardTitle>
                <Badge variant="subtle" color="violet" size="sm">
                  conic beam
                </Badge>
              </div>
              <CardDescription>
                Orbiting conic beam sliding cleanly around the button cut with
                17 tones and reverse direction.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <ShimmerButton
                leftIcon={<Zap aria-hidden="true" className="size-4" />}
              >
                Deploy now
              </ShimmerButton>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>ShinyButton</CardTitle>
                <Badge variant="subtle" color="emerald" size="sm">
                  spring sheen
                </Badge>
              </div>
              <CardDescription>
                Spring-driven --x specular sheen synchronized across the label
                mask and perimeter border.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <ShinyButton
                rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
              >
                Release notes
              </ShinyButton>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>PulsatingButton</CardTitle>
                <Badge variant="subtle" color="warning" size="sm">
                  aura / ripple
                </Badge>
              </div>
              <CardDescription>
                Radiating box-shadow pulse aura or echoing ripple ring for live
                calls to action.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center gap-3 py-6">
              <PulsatingButton pulseVariant="pulse" size="sm">
                Aura
              </PulsatingButton>
              <PulsatingButton
                pulseVariant="ripple"
                variant="secondary"
                size="sm"
              >
                Ring
              </PulsatingButton>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>HoverBorderGradient</CardTitle>
                <Badge variant="subtle" color="info" size="sm">
                  17 colors
                </Badge>
              </div>
              <CardDescription>
                Rotating radial spotlight orbiting the perimeter border and
                expanding on hover.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <HoverBorderGradient color="primary">
                Explore API
              </HoverBorderGradient>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>RippleButton</CardTitle>
                <Badge variant="subtle" color="success" size="sm">
                  click wave
                </Badge>
              </div>
              <CardDescription>
                Click-origin radial wave with custom duration, opacity, and
                unmount timer cleanup.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <RippleButton>Click me</RippleButton>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>GradientButton</CardTitle>
                <Badge variant="subtle" color="primary" size="sm">
                  17 palettes
                </Badge>
              </div>
              <CardDescription>
                Concentric gradient frame, ambient surface wash, and inset glow
                across all roles.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <GradientButton
                palette="primary"
                leftIcon={<Sparkles aria-hidden="true" className="size-4" />}
              >
                Get started
              </GradientButton>
            </CardContent>
          </Card>

          <Card className="h-full sm:col-span-2 lg:col-span-3">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>InteractiveHoverButton</CardTitle>
                <Badge variant="subtle" color="secondary" size="sm">
                  hover flood
                </Badge>
              </div>
              <CardDescription>
                Resting indicator dot expands into a clipped flood reveal with
                slide-in trailing arrow across all semantic variants.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <InteractiveHoverButton>Continue</InteractiveHoverButton>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
