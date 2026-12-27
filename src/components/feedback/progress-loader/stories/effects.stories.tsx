import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { BlurProgressCount } from "../effects/blur-progress-count";
import { LiquidWaveProgressLoader } from "../effects/liquid-wave-progress-loader";

const meta = preview.meta({
  ...title("feedback", "progress-loader", "Effects"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="2 drop-in progress loader effects"
      title="ProgressLoader effects gallery"
      description="Velocity-coupled optical blur progress counters and dual-wave Bezier liquid vessels built with semantic tokens and reduced-motion safety. Open any individual effect in the sidebar for Controls and multi-stage showcases."
      specs={["2 effects", "17 color roles", "motion/react"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-5xl">
        <Matrix columns={2}>
          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-5 py-8 text-center">
              <div className="flex min-h-40 items-center justify-center">
                <BlurProgressCount
                  value={64}
                  className="text-5xl"
                  unitClassName="text-xl"
                />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis text-base font-semibold"
                >
                  Blur Progress Count
                </Typography>
                <Badge
                  variant="tint"
                  color="primary"
                  size="xs"
                  className="font-mono"
                >
                  blur-progress-count
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-5 py-8 text-center">
              <div className="flex min-h-40 items-center justify-center gap-6">
                <LiquidWaveProgressLoader
                  value={58}
                  size="lg"
                  tint="primary"
                  variant="liquid-glass"
                  shape="circle"
                  label="Orb"
                />
                <LiquidWaveProgressLoader
                  value={58}
                  size="lg"
                  tint="teal"
                  variant="liquid-glass"
                  shape="rounded"
                  label="Vessel"
                />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis text-base font-semibold"
                >
                  Liquid Wave Progress
                </Typography>
                <Badge
                  variant="tint"
                  color="teal"
                  size="xs"
                  className="font-mono"
                >
                  liquid-wave-progress-loader
                </Badge>
              </div>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
