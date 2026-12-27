import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { AscendingStepLoader } from "../widgets/ascending-step-loader";
import { CircularProgressLoader } from "../widgets/circular-progress-loader";
import { OverlayProgressLoader } from "../widgets/overlay-progress-loader";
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
      description="Orchestrated circular rings, ascending multi-step checklists, and scoped blocking overlays built with semantic tokens and reduced-motion support. Open any individual widget in the sidebar for Controls and interactive flows."
      specs={["3 widgets", "17 color roles", "motion/react"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Matrix columns={3}>
          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="flex min-h-48 items-center justify-center">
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

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="flex min-h-48 w-full items-center justify-center">
                <AscendingStepLoader
                  steps={PREVIEW_STEPS}
                  currentStepIndex={1}
                  stepProgress={55}
                  stageClassName="min-h-36"
                />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis text-base font-semibold"
                >
                  Ascending Steps
                </Typography>
                <Badge
                  variant="tint"
                  color="emerald"
                  size="xs"
                  className="font-mono"
                >
                  ascending-step-loader
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="border-line bg-section relative flex min-h-48 w-full items-center justify-center overflow-hidden rounded-xl border">
                <OverlayProgressLoader
                  open
                  scope="container"
                  contentClassName="max-w-xs p-4"
                >
                  <div className="flex flex-col items-center gap-2 text-center">
                    <CircularProgressLoader
                      value={64}
                      size="sm"
                      tint="teal"
                      label="Syncing"
                    />
                    <Typography variant="caption" color="muted">
                      Scoped blocker
                    </Typography>
                  </div>
                </OverlayProgressLoader>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis text-base font-semibold"
                >
                  Overlay Progress
                </Typography>
                <Badge
                  variant="tint"
                  color="teal"
                  size="xs"
                  className="font-mono"
                >
                  overlay-progress-loader
                </Badge>
              </div>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
