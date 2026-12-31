import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  SPINNER_EFFECT_COLOR_VARS,
  type SpinnerEffectColor,
} from "../../effects/_shared/spinner-colors";
import {
  StatusSpinner,
  type StatusSpinnerState,
  type StatusSpinnerVariant,
} from "../../widgets/status-spinner";

type OutcomeState = Exclude<StatusSpinnerState, "loading">;
type RoleChoice = "default" | Exclude<SpinnerEffectColor, "current" | "muted">;
type TimerChoice = "off" | "3000" | "5000";

const OUTCOME_OPTIONS = [
  { value: "success", label: "Success" },
  { value: "error", label: "Error" },
  { value: "warning", label: "Warning" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: OutcomeState;
}>;

const VARIANT_OPTIONS = [
  { value: "morph", label: "Morph" },
  { value: "pathDraw", label: "Path Draw" },
  { value: "elasticPop", label: "Elastic Pop" },
  { value: "flipStamp", label: "Flip Stamp" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: StatusSpinnerVariant;
}>;

const TIMER_OPTIONS = [
  { value: "off", label: "Off" },
  { value: "3000", label: "3s" },
  { value: "5000", label: "5s" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: TimerChoice;
}>;

const SIZE_OPTIONS = [
  { value: "24", label: "24px" },
  { value: "48", label: "48px" },
  { value: "64", label: "64px" },
  { value: "96", label: "96px" },
] as const;

const DEFAULT_ROLE_CHOICE: RoleChoice = "default";

function resolveSpinnerColor(choice: RoleChoice): string | undefined {
  if (choice === "default") return undefined;
  return SPINNER_EFFECT_COLOR_VARS[choice];
}

function StatusSpinnerWorkbench() {
  const [targetStatus, setTargetStatus] = useState<OutcomeState>("success");
  const [selectedVariant, setSelectedVariant] =
    useState<StatusSpinnerVariant>("morph");
  const [roleChoice, setRoleChoice] = useState<RoleChoice>(DEFAULT_ROLE_CHOICE);
  const [sizeChoice, setSizeChoice] = useState<"24" | "48" | "64" | "96">("64");
  const [timerChoice, setTimerChoice] = useState<TimerChoice>("off");

  const [activeStatus, setActiveStatus] =
    useState<StatusSpinnerState>("loading");
  const [activeVariant, setActiveVariant] =
    useState<StatusSpinnerVariant>("morph");
  const [activeTimerChoice, setActiveTimerChoice] =
    useState<TimerChoice>("off");
  const [runCount, setRunCount] = useState(0);
  const [countdownProgress, setCountdownProgress] = useState<
    number | undefined
  >(undefined);

  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countdownFrameRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimers = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (countdownFrameRef.current !== null) {
      clearInterval(countdownFrameRef.current);
      countdownFrameRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const startCountdown = useCallback((durationMs: number) => {
    const start = Date.now();
    setCountdownProgress(1);
    countdownFrameRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const remaining = Math.max(0, 1 - elapsed / durationMs);
      setCountdownProgress(remaining);
      if (remaining <= 0) {
        if (countdownFrameRef.current !== null) {
          clearInterval(countdownFrameRef.current);
          countdownFrameRef.current = null;
        }
        setActiveStatus("loading");
        setCountdownProgress(undefined);
      }
    }, 50);
  }, []);

  const commitRun = useCallback(() => {
    setActiveVariant(selectedVariant);
    setActiveStatus(targetStatus);
    setActiveTimerChoice(timerChoice);
    setRunCount((prev) => prev + 1);
    if (timerChoice !== "off") {
      startCountdown(Number.parseInt(timerChoice, 10));
    } else {
      setCountdownProgress(undefined);
    }
  }, [selectedVariant, startCountdown, targetStatus, timerChoice]);

  const handleTimerChange = (next: TimerChoice) => {
    setTimerChoice(next);
    if (activeStatus === "loading") return;
    setActiveTimerChoice(next);
    if (countdownFrameRef.current !== null) {
      clearInterval(countdownFrameRef.current);
      countdownFrameRef.current = null;
    }
    if (next !== "off") {
      startCountdown(Number.parseInt(next, 10));
    } else {
      setCountdownProgress(undefined);
    }
  };

  const handleRun = () => {
    clearTimers();
    if (activeStatus === "loading") {
      commitRun();
      return;
    }
    setActiveStatus("loading");
    setCountdownProgress(undefined);
    transitionTimerRef.current = setTimeout(() => {
      transitionTimerRef.current = null;
      commitRun();
    }, 350);
  };

  const handleReset = () => {
    clearTimers();
    setActiveStatus("loading");
    setActiveTimerChoice("off");
    setCountdownProgress(undefined);
  };

  const activeColor = resolveSpinnerColor(roleChoice);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-6 sm:p-10"
      controls={
        <>
          <BackgroundEffectTabs
            label="Target state"
            value={targetStatus}
            options={OUTCOME_OPTIONS}
            onValueChange={setTargetStatus}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Transition"
            value={selectedVariant}
            options={VARIANT_OPTIONS}
            onValueChange={setSelectedVariant}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectRoleSelect
            label="Color role"
            value={roleChoice}
            neutrals={["default", "neutral"]}
            onValueChange={setRoleChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Size"
            value={sizeChoice}
            options={SIZE_OPTIONS}
            onValueChange={setSizeChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Countdown"
            value={timerChoice}
            options={TIMER_OPTIONS}
            onValueChange={handleTimerChange}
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
                size="sm"
                variant="primary"
                onClick={handleRun}
              >
                <Play aria-hidden="true" className="size-3.5" />
                Run
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                aria-label="Reset to loading"
                onClick={handleReset}
                disabled={
                  activeStatus === "loading" && countdownProgress === undefined
                }
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Reset
              </Button>
            </div>
          </div>
        </>
      }
    >
      <div className="flex flex-col items-center gap-6 text-center">
        <div className="border-line bg-card flex size-40 items-center justify-center rounded-3xl border">
          <StatusSpinner
            key={runCount}
            status={activeStatus}
            variant={activeVariant}
            size={Number(sizeChoice)}
            color={activeColor}
            countdownProgress={countdownProgress}
            label={`Status: ${activeStatus}`}
          />
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge
              variant={activeStatus === "loading" ? "surface" : "tint"}
              color={
                activeStatus === "success"
                  ? "success"
                  : activeStatus === "error"
                    ? "destructive"
                    : activeStatus === "warning"
                      ? "warning"
                      : "primary"
              }
              size="xs"
              className="font-mono"
            >
              {activeStatus}
            </Badge>
            <Badge variant="surface" size="xs" className="font-mono">
              {activeStatus === "loading"
                ? `next: ${targetStatus} · ${selectedVariant}`
                : `${activeVariant}${activeTimerChoice !== "off" ? ` · ${Number.parseInt(activeTimerChoice, 10) / 1000}s timer` : ""}`}
            </Badge>
          </div>
          <Typography variant="caption" color="muted">
            {activeStatus === "loading"
              ? "Select a target state, transition variant, or color above, then click Run."
              : "Click Run to replay from loading or Reset to return to the spinning state."}
          </Typography>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "spinner", "Widgets", "status-spinner"),
  component: StatusSpinner,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Status Spinner",
  render: () => <StatusSpinnerWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const indicator = canvas.getByRole("status");

    await expect(indicator).toHaveAttribute("data-status", "loading");

    await userEvent.click(canvas.getByRole("tab", { name: "Error" }));
    await userEvent.click(canvas.getByRole("tab", { name: "Flip Stamp" }));
    await expect(indicator).toHaveAttribute("data-status", "loading");

    await userEvent.click(canvas.getByRole("button", { name: "Run" }));
    await waitFor(async () => {
      const updated = canvas.getByRole("status");
      await expect(updated).toHaveAttribute("data-status", "error");
      await expect(updated).toHaveAttribute("data-variant", "flipStamp");
    });

    await userEvent.click(
      canvas.getByRole("button", { name: "Reset to loading" }),
    );
    await waitFor(async () => {
      await expect(canvas.getByRole("status")).toHaveAttribute(
        "data-status",
        "loading",
      );
    });
  },
});
