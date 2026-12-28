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

import {
  ANIMATED_SHINY_TEXT_PRESETS,
  AnimatedShinyText,
} from "../../effects/animated-shiny-text";

const WIDTHS = [60, 100, 160, 220] as const;
const DURATIONS = [3, 5, 8, 12] as const;
const VARIANTS = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "lead",
  "paragraph",
  "subtext",
  "label",
  "caption",
] as const;
const TAGS = [
  "span",
  "h1",
  "h2",
  "h3",
  "h4",
  "p",
  "div",
  "label",
  "small",
] as const;

const meta = preview.meta({
  ...title("primitives", "typography", "Effects", "animated-shiny-text"),
  component: AnimatedShinyText,
  tags: ["autodocs"],
  args: {
    children: "Introducing design system release notes",
    preset: "primary",
    shimmerWidth: 100,
    shineColor: "",
    duration: 8,
    variant: "h4",
    as: "span",
  },
  argTypes: {
    children: { control: "text" },
    preset: { control: "select", options: ANIMATED_SHINY_TEXT_PRESETS },
    shimmerWidth: { control: { type: "number", min: 40, max: 300, step: 10 } },
    shineColor: { control: "text" },
    duration: { control: { type: "number", min: 1, max: 16, step: 0.5 } },
    variant: { control: "select", options: VARIANTS },
    as: { control: "select", options: TAGS },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="AnimatedShinyText"
      title="Interactive Playground"
      description="Tune role preset, shimmer beam width, specular highlight override, cycle duration, and rendered element tag."
      specs={["17 role presets", "--shiny-width", "reduced-motion safe"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <AnimatedShinyText
        {...args}
        shineColor={args.shineColor || undefined}
        weight="semibold"
      />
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
        subtitle="Specular primary sweep"
        title="Precision Sheen Over Ink"
        description="Travelling CSS-keyframe sheen passing over a role-matched ink base with zero edge clipping and crisp contrast across monochrome and chromatic themes."
        specs={["animate-shiny-text", "preset-matched base", "8s cycle"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex max-w-3xl flex-col items-center gap-4 text-center">
          <Badge variant="outline" color="primary" size="md">
            <AnimatedShinyText
              variant="caption"
              weight="medium"
              preset="primary"
              shimmerWidth={90}
              duration={4}
            >
              Release v2.4 available now
            </AnimatedShinyText>
          </Badge>
          <AnimatedShinyText
            variant="display"
            weight="bold"
            preset="primary"
            shimmerWidth={160}
            duration={6}
          >
            Quiet precision across every surface
          </AnimatedShinyText>
        </div>
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color role sheens"
        title="All 17 Color Role Sheens"
        description="Each role preset pairs its own semantic ink base with a lighter color-matched specular glint for balanced sheen across every theme."
        specs={["2 hierarchy", "4 status", "11 categorical"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={4}>
            {ANIMATED_SHINY_TEXT_PRESETS.map((role) => (
              <Card key={role} className="h-full">
                <CardContent className="flex flex-col items-start gap-2.5 py-5">
                  <Badge variant="tint" color={role} size="xs">
                    {role}
                  </Badge>
                  <AnimatedShinyText
                    variant="h5"
                    weight="semibold"
                    preset={role}
                    duration={5}
                  >
                    Specular glint
                  </AnimatedShinyText>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Tuning"
        subtitle="Width & cycle duration"
        title="Beam Width & Cycle Duration"
        description="Narrow beams read sharp and metallic; wider beams wash softly across longer headlines."
        specs={["60px–220px", "3s–12s"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Beam Width</CardTitle>
              <CardDescription>
                Controls --shiny-width in pixels.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {WIDTHS.map((width) => (
                <div
                  key={width}
                  className="border-line bg-inset flex items-center justify-between gap-4 rounded-lg border px-4 py-3"
                >
                  <Badge variant="surface" size="xs" className="font-mono">
                    {width}px
                  </Badge>
                  <AnimatedShinyText
                    variant="label"
                    weight="semibold"
                    preset="primary"
                    shimmerWidth={width}
                    duration={5}
                  >
                    Travelling sheen sweep
                  </AnimatedShinyText>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cycle Duration</CardTitle>
              <CardDescription>
                Controls --shiny-duration in seconds.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {DURATIONS.map((duration) => (
                <div
                  key={duration}
                  className="border-line bg-inset flex items-center justify-between gap-4 rounded-lg border px-4 py-3"
                >
                  <Badge variant="surface" size="xs" className="font-mono">
                    {duration}s
                  </Badge>
                  <AnimatedShinyText
                    variant="label"
                    weight="semibold"
                    preset="indigo"
                    duration={duration}
                  >
                    Cadence comparison
                  </AnimatedShinyText>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </Stage>

      <Stage
        category="Context"
        subtitle="Pill, heading & supporting copy"
        title="Composing Across UI Contexts"
        description="Layer AnimatedShinyText cleanly across announcement pills, display headings, and calm supporting lines."
        specs={["badge pill", "headline", "supporting line"]}
        surface="flat"
        align="center"
        height="fit"
      >
        <div className="flex max-w-2xl flex-col items-center gap-4 text-center">
          <Badge variant="outline" color="info" size="md">
            <AnimatedShinyText
              variant="caption"
              weight="medium"
              preset="info"
              shimmerWidth={80}
              duration={4}
            >
              Specular token presets
            </AnimatedShinyText>
          </Badge>
          <AnimatedShinyText
            variant="h2"
            weight="bold"
            preset="primary"
            shimmerWidth={160}
          >
            Design systems built for longevity
          </AnimatedShinyText>
          <AnimatedShinyText
            variant="subtext"
            preset="secondary"
            shimmerWidth={120}
            duration={7}
          >
            Consistent semantics, contrast-checked pairs, and optional visual
            flourishes that respect user preferences.
          </AnimatedShinyText>
        </div>
      </Stage>
    </div>
  ),
});
