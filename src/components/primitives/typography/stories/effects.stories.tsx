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

import { AnimatedGradientText } from "../effects/animated-gradient-text";
import { AnimatedShinyText } from "../effects/animated-shiny-text";
import { AuroraText } from "../effects/aurora-text";
import { DiaTextReveal } from "../effects/dia-text-reveal";
import { TextAnimate } from "../effects/text-animate";

const meta = preview.meta({
  ...title("primitives", "typography", "Effects"),
  component: AnimatedGradientText,
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="5 drop-in treatments"
      title="Typography Effects Gallery"
      description="Optional visual and motion wrappers built on the base Typography primitive. Every effect preserves data-slot, ref forwarding, asChild delegation, screen-reader text, and reduced-motion fallbacks. Open any individual effect entry in the sidebar for full Controls and multi-stage showcases."
      specs={["data-effect", "17 color presets", "prefers-reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-5xl">
        <Matrix columns={3}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>AnimatedGradientText</CardTitle>
                <Badge variant="subtle" color="primary" size="sm">
                  17 presets
                </Badge>
              </div>
              <CardDescription>
                CSS-keyframe sweeping dual-stop semantic gradient clipped to
                letterforms.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <AnimatedGradientText variant="h4" weight="bold" preset="primary">
                Fluid tokens
              </AnimatedGradientText>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>AnimatedShinyText</CardTitle>
                <Badge variant="subtle" color="info" size="sm">
                  shimmer
                </Badge>
              </div>
              <CardDescription>
                CSS-keyframe specular highlight beam gliding across muted
                display copy.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <AnimatedShinyText
                variant="h5"
                weight="semibold"
                shimmerWidth={120}
              >
                Introducing v2.4
              </AnimatedShinyText>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>AuroraText</CardTitle>
                <Badge variant="subtle" color="violet" size="sm">
                  17 presets
                </Badge>
              </div>
              <CardDescription>
                Multi-stop CSS aurora gradient clip with accessible sr-only text
                copy.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <AuroraText variant="h4" weight="bold" preset="violet">
                Aurora display
              </AuroraText>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>DiaTextReveal</CardTitle>
                <Badge variant="subtle" color="emerald" size="sm">
                  17 presets
                </Badge>
              </div>
              <CardDescription>
                Travelling gradient reveal sweep supporting rotating phrase
                arrays.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <DiaTextReveal
                variant="h4"
                weight="bold"
                preset="emerald"
                text={["Composable", "Accessible", "Consistent"]}
                repeat
                startOnView={false}
              />
            </CardContent>
          </Card>

          <Card className="h-full sm:col-span-2 lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>TextAnimate</CardTitle>
                <Badge variant="subtle" color="amber" size="sm">
                  10 presets
                </Badge>
              </div>
              <CardDescription>
                Staggered entrance choreography by text block, word, character,
                or line.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <TextAnimate
                variant="h4"
                weight="semibold"
                by="word"
                animation="blurInUp"
                startOnView={false}
              >
                Structured interfaces built for clarity
              </TextAnimate>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
