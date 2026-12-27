import { Card, CardContent } from "#components/panels/card";
import { DotPattern, type DotPatternVariant } from "../../effects/dot-pattern";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import type { PatternFade } from "../../effects/_shared/fade-mask";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const VARIANTS: readonly DotPatternVariant[] = [
  "default",
  "subtle",
  "primary",
  "secondary",
  "muted",
];

const FADES: readonly PatternFade[] = [
  "none",
  "radial",
  "top",
  "bottom",
  "edges",
  "center",
  "horizontal",
  "vertical",
];

const meta = preview.meta({
  ...title("layout", "background", "Effects", "dot-pattern"),
  component: DotPattern,
  tags: ["autodocs"],
  args: {
    width: 24,
    height: 24,
    x: 0,
    y: 0,
    cx: 1,
    cy: 1,
    cr: 1.25,
    variant: "primary",
    fade: "radial",
    glow: false,
  },
  argTypes: {
    width: { control: { type: "range", min: 10, max: 64, step: 2 } },
    height: { control: { type: "range", min: 10, max: 64, step: 2 } },
    x: { control: { type: "number", min: -24, max: 24, step: 1 } },
    y: { control: { type: "number", min: -24, max: 24, step: 1 } },
    cx: { control: { type: "number", min: 0, max: 20, step: 1 } },
    cy: { control: { type: "number", min: 0, max: 20, step: 1 } },
    cr: { control: { type: "range", min: 0.5, max: 4, step: 0.25 } },
    variant: { control: "select", options: [...VARIANTS] },
    fade: { control: "select", options: [...FADES] },
    glow: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="bg-background border-line relative flex h-96 w-full items-center justify-center overflow-hidden rounded-xl border">
      <DotPattern {...args} />
      <Card variant="elevated" className="relative max-w-md">
        <CardContent className="flex flex-col items-center gap-2 py-6 text-center">
          <Badge variant="tint" color="primary" size="xs">
            dot-pattern
          </Badge>
          <Typography variant="h4" color="heading">
            Precision dot matrix
          </Typography>
          <Typography variant="subtext" color="muted">
            Resolution-independent SVG dots with optional ambient glowing
            accents and directional masks.
          </Typography>
        </CardContent>
      </Card>
    </div>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="Full-frame readability"
        title="DotPattern hero stage"
        description="Softly glowing SVG dots sit cleanly beneath centered hero copy without visual clutter."
        specs={["SVG pattern", "ambient glow", "prefers-reduced-motion"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="bg-background border-line relative flex h-80 w-full items-center justify-center overflow-hidden rounded-xl border">
          <DotPattern variant="primary" fade="radial" glow />
          <div className="relative flex max-w-lg flex-col items-center gap-3 px-6 text-center">
            <Badge variant="tint" color="primary" size="xs">
              Halftone SVG
            </Badge>
            <Typography variant="h2" color="heading">
              Texture with restraint
            </Typography>
            <Typography variant="lead" color="muted">
              Crisp repeating dots that scale cleanly at any device pixel ratio.
            </Typography>
          </div>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Semantic color roles"
        title="Color variant matrix"
        description="All 5 semantic dot variants backed by CSS rules in background.css."
        specs={["5 variants", "token-driven"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {VARIANTS.map((variant) => (
            <div
              key={variant}
              className="bg-background border-line relative h-36 overflow-hidden rounded-lg border"
            >
              <DotPattern
                variant={variant}
                fade="edges"
                width={18}
                height={18}
              />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="outline" size="xs">
                  {variant}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Masks"
        subtitle="Directional fades"
        title="Fade mask presets"
        description="Fade dot textures toward any edge or keep a clear center window behind hero copy."
        specs={["8 fade modes"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {(["radial", "edges", "center", "vertical"] as const).map((fade) => (
            <div
              key={fade}
              className="bg-background border-line relative h-36 overflow-hidden rounded-lg border"
            >
              <DotPattern
                variant="secondary"
                fade={fade}
                width={16}
                height={16}
              />
              <div className="relative flex h-full items-end p-2">
                <Badge variant="tint" color="secondary" size="xs">
                  fade: {fade}
                </Badge>
              </div>
            </div>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Motion & Density"
        subtitle="Static vs glowing"
        title="Spacing, radius, and glow comparison"
        description="Compare static tight spacing against sparse glowing dot fields."
        specs={["glow", "cr", "width / height"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <div className="bg-background border-line relative h-40 overflow-hidden rounded-lg border">
            <DotPattern
              variant="default"
              width={14}
              height={14}
              cr={1}
              fade="edges"
            />
            <div className="relative flex h-full items-end p-2">
              <Badge variant="outline" size="xs">
                Static tight (14px · r=1)
              </Badge>
            </div>
          </div>
          <div className="bg-background border-line relative h-40 overflow-hidden rounded-lg border">
            <DotPattern
              variant="primary"
              width={28}
              height={28}
              cr={1.75}
              glow
              fade="radial"
            />
            <div className="relative flex h-full items-end p-2">
              <Badge variant="tint" color="primary" size="xs">
                Glowing airy (28px · r=1.75)
              </Badge>
            </div>
          </div>
        </Matrix>
      </Stage>
    </div>
  ),
});
