import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { LiquidSlider } from "../effects/liquid-slider";

const meta = preview.meta({
  ...title("controls", "slider", "Effects"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="1 drop-in slider effect"
      title="Slider effects gallery"
      description="Cylindrical SVG liquid slider with 1D wave physics, spring-damped levels, rising bubbles, keyboard access, and reduced-motion settlement. Open Liquid Slider in the sidebar for full Controls and multi-stage showcases."
      specs={["liquid-slider", "17 tones", "4 surfaces", "3 sizes"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-5xl">
        <Matrix columns={3}>
          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-4 p-6">
              <LiquidSlider
                label="Water today"
                defaultValue={1250}
                min={0}
                max={2000}
                step={50}
                unit="ml"
                tone="info"
                size="sm"
              />
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis font-semibold"
                >
                  Liquid Slider
                </Typography>
                <Badge
                  variant="tint"
                  color="info"
                  size="xs"
                  className="font-mono"
                >
                  liquid-slider
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-4 p-6">
              <LiquidSlider
                label="Plasma reserve"
                defaultValue={78}
                min={0}
                max={100}
                step={1}
                unit="%"
                tone="primary"
                variant="glass"
                size="sm"
              />
              <Badge
                variant="tint"
                color="primary"
                size="xs"
                className="font-mono"
              >
                glass · primary
              </Badge>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-4 p-6">
              <LiquidSlider
                label="Coolant flow"
                defaultValue={64}
                min={0}
                max={100}
                step={2}
                unit="L/m"
                tone="teal"
                variant="subtle"
                size="sm"
              />
              <Badge
                variant="tint"
                color="teal"
                size="xs"
                className="font-mono"
              >
                subtle · teal
              </Badge>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
