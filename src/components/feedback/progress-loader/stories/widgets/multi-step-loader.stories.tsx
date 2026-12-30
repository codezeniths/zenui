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
  MultiStepLayoutMode,
  ProgressCounterMode,
  ProgressIndicatorKind,
  ProgressLoaderStatus,
  ProgressLoaderTint,
  ProgressOverlayMode,
  ProgressStep,
} from "../../types";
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
            neutrals={["neutral"]}
            onValueChange={setTint}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Counter"
            value={counter}
            options={COUNTER_OPTIONS}
            onValueChange={setCounter}
          />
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
      <div className="relative flex w-full max-w-2xl flex-col items-center justify-center rounded-2xl p-6 sm:p-10">
        {overlayChoice !== "inline" ? (
          <div className="flex flex-col items-center gap-2 text-center">
            <Typography variant="label" className="text-foreground-emphasis">
              Host workspace behind overlay
            </Typography>
            <Typography variant="subtext" color="muted">
              Switch Overlay back to Inline or press Escape in modal mode to
              close.
            </Typography>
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
          appearance="solid"
          blockSpacing="tight"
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
