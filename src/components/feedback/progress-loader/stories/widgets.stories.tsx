import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { CircularProgressLoader } from "../widgets/circular-progress-loader";
import { LiquidWaveProgressLoader } from "../widgets/liquid-wave-progress-loader";
import { MultiStepLoader } from "../widgets/multi-step-loader";
import type { ProgressStep } from "../types";

const PREVIEW_STEPS: ProgressStep[] = [
  { detail: "Checking config files", id: "prepare", label: "Prepare" },
  { detail: "Bundling runtime modules", id: "build", label: "Compile" },
  { detail: "Syncing edge nodes", id: "publish", label: "Publish" },
];

const meta = preview.meta({
  ...title("feedback", "progress-loader", "Widgets"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="3 progress loader widgets"
      title="ProgressLoader widgets gallery"
      description="Unified 4-mode multi-step orchestration (with optional container/fullscreen modal mode), spring-physics radial gauges, and dual-Bezier liquid wave vessels."
      specs={["3 widgets", "4 modes × 4 indicators", "17 color roles"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Matrix columns={3}>
          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="flex min-h-60 w-full items-center justify-center">
                <MultiStepLoader
                  steps={PREVIEW_STEPS}
                  currentStepIndex={1}
                  stepProgress={55}
                  mode="ascending"
                  indicator="blocks"
                  stageClassName="min-h-48"
                />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis text-base font-semibold"
                >
                  Multi-Step Loader
                </Typography>
                <Badge
                  variant="tint"
                  color="emerald"
                  size="xs"
                  className="font-mono"
                >
                  multi-step-loader
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="flex min-h-60 items-center justify-center gap-4">
                <LiquidWaveProgressLoader
                  value={58}
                  size="md"
                  tint="info"
                  variant="liquid-glass"
                  shape="circle"
                  label="Orb"
                />
                <LiquidWaveProgressLoader
                  value={58}
                  size="md"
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

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="flex min-h-60 items-center justify-center">
                <CircularProgressLoader
                  value={72}
                  size="lg"
                  tint="primary"
                  variant="glow"
                  label="Uploading"
                />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis text-base font-semibold"
                >
                  Circular Progress
                </Typography>
                <Badge
                  variant="tint"
                  color="primary"
                  size="xs"
                  className="font-mono"
                >
                  circular-progress-loader
                </Badge>
              </div>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
