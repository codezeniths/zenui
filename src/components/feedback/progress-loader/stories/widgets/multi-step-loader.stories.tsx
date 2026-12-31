import { expect, userEvent, waitFor, within } from "storybook/test";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import type {
  LiquidWaveProgressLoaderShape,
  LiquidWaveProgressLoaderVariant,
} from "../../widgets/liquid-wave-progress-loader";
import type {
  MultiStepLayoutMode,
  ProgressBarAppearance,
  ProgressBlockSpacing,
  ProgressCounterMode,
  ProgressIndicatorKind,
  ProgressLoaderStatus,
  ProgressLoaderTint,
  ProgressOverlayMode,
  ProgressStep,
} from "../../types";
import type { CircularProgressLoaderVariant } from "../../widgets/circular-progress-loader";
import { MultiStepLoader } from "../../widgets/multi-step-loader";

const DEPLOY_STEPS: ProgressStep[] = [
  {
    description: "Scan repository state and validate workspace manifests",
    id: "prepare",
    label: "Prepare environment",
  },
  {
    detail: "Bundle ESM modules and compile declarations",
    id: "build",
    label: "Compile application",
  },
  {
    detail: "Execute unit, accessibility, and contract suites",
    id: "test",
    label: "Run verification suite",
  },
  {
    detail: "Push artifacts and verify health checks",
    id: "publish",
    label: "Publish release",
  },
  {
    detail: "Warm regional edge caches and finalize rollout",
    id: "finalize",
    label: "Finalize deployment",
  },
];

const MODE_OPTIONS = [
  { value: "list", label: "List" },
  { value: "drawer", label: "Drawer" },
  { value: "stack", label: "Stack" },
  { value: "ascending", label: "Ascending" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: MultiStepLayoutMode;
}>;

const INDICATOR_OPTIONS = [
  { value: "linear", label: "Linear" },
  { value: "blocks", label: "Blocks" },
  { value: "circular", label: "Circular" },
  { value: "liquid-wave", label: "Liquid Wave" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: ProgressIndicatorKind;
}>;

const COUNTER_OPTIONS = [
  { value: "static", label: "Static" },
  { value: "blur", label: "Blur" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: ProgressCounterMode;
}>;

const APPEARANCE_OPTIONS = [
  { value: "solid", label: "Solid" },
  { value: "tinted", label: "Tinted" },
  { value: "gradient", label: "Gradient" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: ProgressBarAppearance;
}>;

const BLOCK_SPACING_OPTIONS = [
  { value: "tight", label: "Tight" },
  { value: "default", label: "Default" },
  { value: "loose", label: "Loose" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: ProgressBlockSpacing;
}>;

const CIRCULAR_VARIANT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "glass", label: "Glass" },
  { value: "glow", label: "Glow" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: CircularProgressLoaderVariant;
}>;

const LIQUID_VARIANT_OPTIONS = [
  { value: "liquid-glass", label: "Glass" },
  { value: "default", label: "Default" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: LiquidWaveProgressLoaderVariant;
}>;

const LIQUID_SHAPE_OPTIONS = [
  { value: "circle", label: "Circle" },
  { value: "rounded", label: "Rounded" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: LiquidWaveProgressLoaderShape;
}>;

type OverlayChoice = "inline" | "container" | "fullscreen";

const OVERLAY_OPTIONS = [
  { value: "inline", label: "Inline" },
  { value: "container", label: "Container" },
  { value: "fullscreen", label: "Modal" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: OverlayChoice;
}>;

function MultiStepWorkbench() {
  const [mode, setMode] = useState<MultiStepLayoutMode>("ascending");
  const [indicator, setIndicator] = useState<ProgressIndicatorKind>("blocks");
  const [appearance, setAppearance] = useState<ProgressBarAppearance>("solid");
  const [blockSpacing, setBlockSpacing] =
    useState<ProgressBlockSpacing>("tight");
  const [circularVariant, setCircularVariant] =
    useState<CircularProgressLoaderVariant>("glow");
  const [liquidVariant, setLiquidVariant] =
    useState<LiquidWaveProgressLoaderVariant>("liquid-glass");
  const [liquidShape, setLiquidShape] =
    useState<LiquidWaveProgressLoaderShape>("circle");
  const [tint, setTint] = useState<ProgressLoaderTint>("primary");
  const [counter, setCounter] = useState<ProgressCounterMode>("blur");
  const [overlayChoice, setOverlayChoice] = useState<OverlayChoice>("inline");

  const [stepIndex, setStepIndex] = useState(1);
  const [stepProgress, setStepProgress] = useState(45);
  const [status, setStatus] = useState<ProgressLoaderStatus>("loading");
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying || status !== "loading") return;
    const timer = setInterval(() => {
      setStepProgress((prev) => {
        if (prev >= 100) {
          setStepIndex((idx) => {
            if (idx >= DEPLOY_STEPS.length - 1) {
              setStatus("success");
              setIsPlaying(false);
              return idx;
            }
            return idx + 1;
          });
          return 0;
        }
        return prev + 25;
      });
    }, 450);
    return () => clearInterval(timer);
  }, [isPlaying, status]);

  const nextStep = () => {
    setStatus("loading");
    setStepProgress(45);
    if (stepIndex >= DEPLOY_STEPS.length - 1 && status === "loading") {
      setStatus("success");
      setIsPlaying(false);
    } else {
      setStepIndex((prev) => Math.min(DEPLOY_STEPS.length - 1, prev + 1));
    }
  };

  const prevStep = () => {
    setStatus("loading");
    setStepProgress(45);
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const failStep = () => {
    setIsPlaying(false);
    setStatus("error");
  };

  const reset = () => {
    setIsPlaying(false);
    setStatus("loading");
    setStepIndex(0);
    setStepProgress(35);
  };

  const overlayProp: ProgressOverlayMode =
    overlayChoice === "inline" ? false : overlayChoice;

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-6 sm:p-10"
      controls={
        <>
          <BackgroundEffectTabs
            label="Mode"
            value={mode}
            options={MODE_OPTIONS}
            onValueChange={setMode}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Indicator"
            value={indicator}
            options={INDICATOR_OPTIONS}
            onValueChange={setIndicator}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectRoleSelect
            label="Color role"
            value={tint}
            neutrals={["default", "neutral"]}
            onValueChange={setTint}
          />
          {(indicator === "linear" || indicator === "blocks") && (
            <>
              <BackgroundEffectDivider />
              <BackgroundEffectTabs
                label="Counter"
                value={counter}
                options={COUNTER_OPTIONS}
                onValueChange={setCounter}
              />
              <BackgroundEffectDivider />
              <BackgroundEffectTabs
                label="Appearance"
                value={appearance}
                options={APPEARANCE_OPTIONS}
                onValueChange={setAppearance}
              />
            </>
          )}
          {indicator === "blocks" && (
            <>
              <BackgroundEffectDivider />
              <BackgroundEffectTabs
                label="Spacing"
                value={blockSpacing}
                options={BLOCK_SPACING_OPTIONS}
                onValueChange={setBlockSpacing}
              />
            </>
          )}
          {indicator === "circular" && (
            <>
              <BackgroundEffectDivider />
              <BackgroundEffectTabs
                label="Ring"
                value={circularVariant}
                options={CIRCULAR_VARIANT_OPTIONS}
                onValueChange={setCircularVariant}
              />
            </>
          )}
          {indicator === "liquid-wave" && (
            <>
              <BackgroundEffectDivider />
              <BackgroundEffectTabs
                label="Wave finish"
                value={liquidVariant}
                options={LIQUID_VARIANT_OPTIONS}
                onValueChange={setLiquidVariant}
              />
              <BackgroundEffectDivider />
              <BackgroundEffectTabs
                label="Shape"
                value={liquidShape}
                options={LIQUID_SHAPE_OPTIONS}
                onValueChange={setLiquidShape}
              />
            </>
          )}
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Overlay"
            value={overlayChoice}
            options={OVERLAY_OPTIONS}
            onValueChange={setOverlayChoice}
          />
          <BackgroundEffectDivider />
          <div className="flex shrink-0 flex-col gap-1">
            <Typography
              as="span"
              variant="fineprint"
              className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
            >
              Playback
            </Typography>
            <div className="flex h-8 items-center gap-1.5">
              <Button
                type="button"
                size="xs"
                variant={isPlaying ? "secondary" : "primary"}
                onClick={() => {
                  if (status === "success" || status === "error") {
                    reset();
                  }
                  setIsPlaying((p) => !p);
                }}
              >
                {isPlaying ? (
                  <Pause aria-hidden="true" className="size-3" />
                ) : (
                  <Play aria-hidden="true" className="size-3" />
                )}
                <Typography as="span">
                  {isPlaying ? "Pause" : "Auto"}
                </Typography>
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={prevStep}
                disabled={stepIndex <= 0 && status === "loading"}
              >
                Prev
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={nextStep}
              >
                Next
              </Button>
              <Button
                type="button"
                size="xs"
                variant="destructive"
                onClick={failStep}
              >
                Error
              </Button>
              <Button
                type="button"
                size="xs"
                variant="ghost"
                aria-label="Reset steps"
                onClick={reset}
              >
                <RotateCcw aria-hidden="true" className="size-3" />
              </Button>
            </div>
          </div>
        </>
      }
    >
      <div
        className={
          overlayChoice === "container"
            ? "border-line bg-section relative flex min-h-144 w-full max-w-2xl flex-col justify-between overflow-hidden rounded-2xl border p-6 sm:p-8"
            : "relative flex w-full max-w-2xl flex-col items-center justify-center rounded-2xl p-6 sm:p-10"
        }
      >
        {overlayChoice !== "inline" ? (
          <div
            className={
              overlayChoice === "container"
                ? "flex w-full flex-col gap-5"
                : "flex flex-col items-center gap-2 text-center"
            }
          >
            <div
              className={
                overlayChoice === "container"
                  ? "flex items-center justify-between gap-4"
                  : "flex flex-col items-center gap-2"
              }
            >
              <div className="flex flex-col gap-1">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis"
                >
                  Host workspace behind overlay
                </Typography>
                <Typography variant="subtext" color="muted">
                  Switch Overlay back to Inline or press Escape in modal mode to
                  close.
                </Typography>
              </div>
              {overlayChoice === "container" ? (
                <Typography
                  as="span"
                  variant="fineprint"
                  family="mono"
                  color="muted"
                  className="border-line bg-card rounded-md border px-2.5 py-1"
                >
                  prod-edge-04
                </Typography>
              ) : null}
            </div>

            {overlayChoice === "container" ? (
              <div
                aria-hidden="true"
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                <div className="border-line bg-card rounded-xl border p-4">
                  <Typography
                    as="span"
                    variant="fineprint"
                    color="muted"
                    className="block"
                  >
                    Active pods
                  </Typography>
                  <Typography
                    as="span"
                    variant="h4"
                    className="text-card-foreground mt-1 block font-mono"
                  >
                    24 / 24
                  </Typography>
                </div>
                <div className="border-line bg-card rounded-xl border p-4">
                  <Typography
                    as="span"
                    variant="fineprint"
                    color="muted"
                    className="block"
                  >
                    Median latency
                  </Typography>
                  <Typography
                    as="span"
                    variant="h4"
                    className="text-card-foreground mt-1 block font-mono"
                  >
                    14.2 ms
                  </Typography>
                </div>
                <div className="border-line bg-card col-span-1 rounded-xl border p-4 sm:col-span-2">
                  <div className="flex items-center justify-between">
                    <Typography variant="caption" weight="medium">
                      Deployment target
                    </Typography>
                    <Typography
                      as="span"
                      variant="fineprint"
                      family="mono"
                      color="muted"
                    >
                      eu-central-1
                    </Typography>
                  </div>
                  <Typography
                    variant="fineprint"
                    color="muted"
                    className="mt-1.5 block"
                  >
                    Rolling update paused while the container overlay covers
                    this workspace panel.
                  </Typography>
                </div>
              </div>
            ) : null}
          </div>
        ) : null}

        <MultiStepLoader
          steps={DEPLOY_STEPS}
          currentStepIndex={stepIndex}
          status={status}
          stepProgress={status === "loading" ? stepProgress : undefined}
          mode={mode}
          indicator={indicator}
          counter={counter}
          overlay={overlayProp}
          onClose={() => setOverlayChoice("inline")}
          appearance={appearance}
          blockSpacing={blockSpacing}
          circularVariant={circularVariant}
          liquidVariant={liquidVariant}
          liquidShape={liquidShape}
          tint={tint}
          errorMessage="Compilation failed"
        />

        {overlayChoice === "fullscreen" ? (
          <div className="z-tooltip fixed top-4 right-4">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => setOverlayChoice("inline")}
            >
              Close Modal
            </Button>
          </div>
        ) : null}
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "progress-loader", "Widgets", "multi-step-loader"),
  component: MultiStepLoader,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Multi Step Loader",
  render: () => <MultiStepWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Compile application...")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Next" }));
    await waitFor(async () => {
      await expect(canvas.getByText("Run verification suite...")).toBeVisible();
    });

    await userEvent.click(canvas.getByRole("button", { name: "Error" }));
    await waitFor(async () => {
      await expect(canvas.getByText("Compilation failed")).toBeVisible();
    });

    await userEvent.click(canvas.getByRole("button", { name: "Reset steps" }));
    await waitFor(async () => {
      await expect(canvas.getByText("Prepare environment...")).toBeVisible();
    });
  },
});
