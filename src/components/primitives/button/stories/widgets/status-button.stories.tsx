import { expect, userEvent, waitFor, within } from "storybook/test";
import { Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import type { ButtonSize, ButtonVariant } from "../../button.variants";
import {
  StatusButton,
  type StatusButtonState,
} from "../../widgets/status-button";
import type { StatusSpinnerVariant } from "../../../../feedback/spinner/widgets/status-spinner";

const STATUS_OPTIONS = [
  { value: "idle", label: "Idle" },
  { value: "loading", label: "Loading" },
  { value: "success", label: "Success" },
  { value: "error", label: "Error" },
  { value: "warning", label: "Warning" },
] as const satisfies ReadonlyArray<{ value: StatusButtonState; label: string }>;

const SPINNER_OPTIONS = [
  { value: "morph", label: "Morph" },
  { value: "pathDraw", label: "Path Draw" },
  { value: "elasticPop", label: "Elastic Pop" },
  { value: "flipStamp", label: "Flip Stamp" },
] as const satisfies ReadonlyArray<{
  value: StatusSpinnerVariant;
  label: string;
}>;

const VARIANT_OPTIONS = [
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
  { value: "outline", label: "Outline" },
  { value: "subtle", label: "Subtle" },
  { value: "success", label: "Success" },
  { value: "warning", label: "Warning" },
  { value: "info", label: "Info" },
  { value: "destructive", label: "Destructive" },
] as const satisfies ReadonlyArray<{ value: ButtonVariant; label: string }>;

const SIZE_OPTIONS = [
  { value: "xs", label: "XS" },
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{ value: ButtonSize; label: string }>;

type DelayChoice = "off" | "2500" | "4000";

const DELAY_OPTIONS = [
  { value: "off", label: "Off" },
  { value: "2500", label: "2.5s" },
  { value: "4000", label: "4s" },
] as const satisfies ReadonlyArray<{ value: DelayChoice; label: string }>;

function StatusButtonWorkbench() {
  const [status, setStatus] = useState<StatusButtonState>("idle");
  const [spinnerVariant, setSpinnerVariant] =
    useState<StatusSpinnerVariant>("morph");
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [delayChoice, setDelayChoice] = useState<DelayChoice>("4000");

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const simulateFlow = () => {
    clearTimer();
    setStatus("loading");
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      setStatus("success");
    }, 900);
  };

  const autoResetDelay = delayChoice === "off" ? false : Number(delayChoice);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<StatusButtonState>
              label="Status"
              value={status}
              options={STATUS_OPTIONS}
              onValueChange={(next) => {
                clearTimer();
                setStatus(next);
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<StatusSpinnerVariant>
              label="Spinner"
              value={spinnerVariant}
              options={SPINNER_OPTIONS}
              onValueChange={setSpinnerVariant}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectSelect<ButtonVariant>
              label="Variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
              triggerClassName="w-36"
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<ButtonSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<DelayChoice>
              label="Auto reset"
              value={delayChoice}
              options={DELAY_OPTIONS}
              onValueChange={setDelayChoice}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Playback">
              <Button
                type="button"
                size="xs"
                variant="primary"
                onClick={simulateFlow}
              >
                <Play aria-hidden="true" className="size-3.5" />
                Simulate
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => {
                  clearTimer();
                  setStatus("idle");
                }}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Reset
              </Button>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <StatusButton
        status={status}
        spinnerVariant={spinnerVariant}
        variant={variant}
        size={size}
        autoResetDelay={autoResetDelay}
        onClick={simulateFlow}
        onReset={() => setStatus("idle")}
        onRetry={simulateFlow}
      >
        Save deployment
      </StatusButton>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "status-button"),
  component: StatusButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Status Button",
  render: () => <StatusButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Error" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: /Retry|Error|Save/i }),
      ).toBeEnabled();
    });
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Save deployment" }),
      ).toBeVisible();
    });
  },
});
