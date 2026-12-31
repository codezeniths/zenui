import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  WORKFLOW_LOADER_VARIANTS,
  WorkflowLoader,
  type WorkflowLoaderIcon,
  type WorkflowLoaderMode,
  type WorkflowLoaderVariant,
} from "../../effects/workflow-loader";
import type { LoaderEffectColor } from "../../effects/_shared/loader-colors";

const VARIANT_OPTIONS = WORKFLOW_LOADER_VARIANTS.map((variant) => ({
  value: variant,
  label: variant.charAt(0).toUpperCase() + variant.slice(1),
}));

const MODE_OPTIONS = [
  { value: "overlay", label: "Overlay" },
  { value: "inline", label: "Inline" },
] as const satisfies ReadonlyArray<{
  value: WorkflowLoaderMode;
  label: string;
}>;

const INTERVAL_OPTIONS = [
  { value: "600", label: "Fast (0.6s)" },
  { value: "1200", label: "Balanced (1.2s)" },
  { value: "2400", label: "Slow (2.4s)" },
] as const;

type IconChoice = "auto" | WorkflowLoaderIcon;

const ICON_OPTIONS = [
  { value: "auto", label: "Auto (variant)" },
  { value: "activity", label: "Activity" },
  { value: "alert", label: "Alert" },
  { value: "compass", label: "Compass" },
  { value: "database", label: "Database" },
  { value: "diamond", label: "Diamond" },
  { value: "flame", label: "Flame" },
  { value: "flower", label: "Flower" },
  { value: "hexagon", label: "Hexagon" },
  { value: "info", label: "Info" },
  { value: "layers", label: "Layers" },
  { value: "orbit", label: "Orbit" },
  { value: "radio", label: "Radio" },
  { value: "rocket", label: "Rocket" },
  { value: "shield", label: "Shield" },
  { value: "sparkles", label: "Sparkles" },
  { value: "sun", label: "Sun" },
  { value: "trash", label: "Trash" },
  { value: "waves", label: "Waves" },
  { value: "wind", label: "Wind" },
  { value: "zap", label: "Zap" },
] as const satisfies ReadonlyArray<{ value: IconChoice; label: string }>;

function WorkflowLoaderWorkbench() {
  const [variant, setVariant] = useState<WorkflowLoaderVariant>("success");
  const [color, setColor] = useState<LoaderEffectColor>("success");
  const [mode, setMode] = useState<WorkflowLoaderMode>("overlay");
  const [intervalChoice, setIntervalChoice] = useState<"600" | "1200" | "2400">(
    "1200",
  );
  const [iconChoice, setIconChoice] = useState<IconChoice>("auto");
  const [showSteps, setShowSteps] = useState(true);
  const [showHint, setShowHint] = useState(false);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectSelect<WorkflowLoaderVariant>
              label="Motif variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={(next) => {
                setVariant(next);
                setColor(next);
              }}
              triggerClassName="w-36"
            />
            <BackgroundEffectDivider />
            <BackgroundEffectRoleSelect<LoaderEffectColor>
              label="Color override"
              value={color}
              neutrals={["neutral"]}
              onValueChange={setColor}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<WorkflowLoaderMode>
              label="Mode"
              value={mode}
              options={MODE_OPTIONS}
              onValueChange={setMode}
            />
          </div>

          {mode === "overlay" && (
            <div className="flex flex-wrap items-end gap-3">
              <BackgroundEffectSelect<IconChoice>
                label="Icon"
                value={iconChoice}
                options={ICON_OPTIONS}
                onValueChange={setIconChoice}
                triggerClassName="w-40"
              />
              <BackgroundEffectDivider />
              <BackgroundEffectTabs
                label="Step interval"
                value={intervalChoice}
                options={INTERVAL_OPTIONS}
                onValueChange={setIntervalChoice}
              />
              <BackgroundEffectDivider />
              <BackgroundEffectField label="Display">
                <BackgroundEffectToggle
                  pressed={showSteps}
                  onPressedChange={setShowSteps}
                >
                  Show steps
                </BackgroundEffectToggle>
                <BackgroundEffectToggle
                  pressed={showHint}
                  onPressedChange={setShowHint}
                >
                  Hint notice
                </BackgroundEffectToggle>
              </BackgroundEffectField>
            </div>
          )}
        </div>
      }
    >
      <div className="flex w-full max-w-md flex-col items-center justify-center gap-4">
        {mode === "inline" ? (
          <div className="border-line bg-card flex items-center gap-3 rounded-xl border px-5 py-3.5">
            <WorkflowLoader
              variant={variant}
              color={color}
              mode="inline"
              label={`Running ${variant} workflow`}
            />
            <Typography as="span" variant="caption" weight="medium">
              Running {variant} workflow...
            </Typography>
          </div>
        ) : (
          <WorkflowLoader
            key={`${variant}-${color}-${iconChoice}-${intervalChoice}`}
            variant={variant}
            color={color}
            mode="overlay"
            icon={iconChoice === "auto" ? undefined : iconChoice}
            stepInterval={Number(intervalChoice)}
            showSteps={showSteps}
            hint={
              showHint
                ? "Keep this tab open until rollout completes"
                : undefined
            }
          />
        )}
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "loader", "Effects", "workflow-loader"),
  component: WorkflowLoader,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Workflow Loader",
  render: () => <WorkflowLoaderWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Inline" }));
    await waitFor(async () => {
      await expect(
        canvas.getByText("Running success workflow..."),
      ).toBeVisible();
    });
  },
});
