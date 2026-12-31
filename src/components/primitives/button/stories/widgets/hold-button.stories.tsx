import { expect, fireEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { HoldButton, type HoldButtonVariant } from "../../widgets/hold-button";
import type { ButtonSize } from "../../button.variants";

type WidgetRadius = "rounded-xs" | "rounded-sm" | "rounded-full";

const VARIANT_OPTIONS = [
  { value: "destructive", label: "Destructive" },
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
  { value: "success", label: "Success" },
  { value: "warning", label: "Warning" },
] as const satisfies ReadonlyArray<{ value: HoldButtonVariant; label: string }>;

const DURATION_OPTIONS = [
  { value: "180", label: "Fast (180ms)" },
  { value: "1000", label: "1s" },
  { value: "2000", label: "2s" },
] as const;

const SIZE_OPTIONS = [
  { value: "xs", label: "XS" },
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{ value: ButtonSize; label: string }>;

const RADIUS_OPTIONS = [
  { value: "rounded-xs", label: "XS" },
  { value: "rounded-sm", label: "SM" },
  { value: "rounded-full", label: "Pill" },
] as const satisfies ReadonlyArray<{ value: WidgetRadius; label: string }>;

const VARIANT_COPY: Record<
  HoldButtonVariant,
  { label: string; completeLabel: string }
> = {
  destructive: { label: "Hold to purge shard", completeLabel: "Shard purged" },
  primary: { label: "Hold to promote fleet", completeLabel: "Promoted" },
  secondary: { label: "Hold to archive", completeLabel: "Archived" },
  success: { label: "Hold to approve", completeLabel: "Approved" },
  warning: { label: "Hold to drain node", completeLabel: "Node drained" },
};

function HoldButtonWorkbench() {
  const [variant, setVariant] = useState<HoldButtonVariant>("destructive");
  const [durationChoice, setDurationChoice] = useState<"180" | "1000" | "2000">(
    "1000",
  );
  const [size, setSize] = useState<ButtonSize>("md");
  const [borderRadius, setBorderRadius] =
    useState<WidgetRadius>("rounded-full");
  const [disabled, setDisabled] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [round, setRound] = useState(0);

  const copy = VARIANT_COPY[variant];

  const handleReset = () => {
    setCompleted(false);
    setRound((prev) => prev + 1);
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<HoldButtonVariant>
              label="Variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={(next) => {
                setVariant(next);
                handleReset();
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Hold duration"
              value={durationChoice}
              options={DURATION_OPTIONS}
              onValueChange={(next) => {
                setDurationChoice(next);
                handleReset();
              }}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<ButtonSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<WidgetRadius>
              label="Radius"
              value={borderRadius}
              options={RADIUS_OPTIONS}
              onValueChange={setBorderRadius}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Options">
              <BackgroundEffectToggle
                pressed={disabled}
                onPressedChange={setDisabled}
              >
                Disabled
              </BackgroundEffectToggle>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={handleReset}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Reset
              </Button>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <div className="flex flex-col items-center gap-4">
        <HoldButton
          key={`${variant}-${durationChoice}-${round}`}
          variant={variant}
          holdDuration={Number(durationChoice)}
          size={size}
          borderRadius={borderRadius}
          disabled={disabled}
          label={copy.label}
          completeLabel={copy.completeLabel}
          onComplete={() => setCompleted(true)}
        />
        <div className="flex items-center gap-2">
          <Badge
            variant="tint"
            color={completed ? "success" : "neutral"}
            size="xs"
          >
            {completed ? "completed" : "press & hold"}
          </Badge>
          <Typography as="span" variant="fineprint" color="muted">
            Hold with pointer or Space/Enter; click Reset to replay
          </Typography>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "hold-button"),
  component: HoldButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Hold Button",
  render: () => <HoldButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await fireEvent.click(canvas.getByRole("tab", { name: "Fast (180ms)" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Hold to purge shard" }),
      ).toBeVisible();
    });
    const holdBtn = canvas.getByRole("button", { name: "Hold to purge shard" });
    await fireEvent.pointerDown(holdBtn, { button: 0 });
    await waitFor(
      async () => {
        await expect(holdBtn).toHaveAttribute("data-completed", "true");
      },
      { timeout: 1500 },
    );
  },
});
