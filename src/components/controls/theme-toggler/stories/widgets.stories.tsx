import { Droplets, Sparkles } from "lucide-react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  FluidLiquidToggle,
  FluidThemeToggle,
} from "../widgets/fluid-theme-toggle";

const meta = preview.meta({
  ...title("controls", "theme-toggler", "Widgets"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="Fluid theme switchers"
      title="Theme toggler widgets gallery"
      description="Interactive WebGL SDF fluid toggle and dual-liquid SVG goo-filter toggle driven by semantic CSS tokens and reduced-motion fallbacks."
      specs={[
        "FluidThemeToggle",
        "FluidLiquidToggle",
        "WebGL SDF",
        "SVG goo filter",
      ]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        <Card variant="elevated">
          <CardContent className="flex flex-col items-center gap-5 py-8 text-center">
            <div className="flex w-full items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                FluidThemeToggle
              </Typography>
              <Badge variant="tint" color="primary" size="xs">
                <Sparkles aria-hidden="true" className="size-3" />
                WebGL SDF
              </Badge>
            </div>
            <div className="border-line bg-section flex min-h-36 w-full items-center justify-center rounded-xl border p-8">
              <FluidThemeToggle size="md" aria-label="Preview fluid toggle" />
            </div>
            <Typography variant="caption" color="muted">
              Raymarched SDF perimeter tendrils with Verlet physics, celestial
              day/night SVG scenes, and dynamic token-resolved shader uniforms.
            </Typography>
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col items-center gap-5 py-8 text-center">
            <div className="flex w-full items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                FluidLiquidToggle
              </Typography>
              <Badge variant="tint" color="secondary" size="xs">
                <Droplets aria-hidden="true" className="size-3" />
                SVG Relief
              </Badge>
            </div>
            <div className="border-line bg-section flex min-h-36 w-full items-center justify-center rounded-xl border p-8">
              <FluidLiquidToggle
                variant="chromatic"
                accent="primary"
                size="md"
                aria-label="Preview liquid relief toggle"
              />
            </div>
            <Typography variant="caption" color="muted">
              Dual-liquid SVG goo-filter pour with specular and diffuse relief
              lighting, monochrome and chromatic accent variants.
            </Typography>
          </CardContent>
        </Card>
      </Matrix>
    </Stage>
  ),
});
