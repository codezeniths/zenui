import {
  CheckCircle2,
  GitBranch,
  Globe,
  RotateCcw,
  Server,
} from "lucide-react";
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
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { GlowStepper, type GlowStepperColor } from "../../effects/glow-stepper";
import {
  type StepDefinition,
  StepperControls,
  StepperNavigation,
  type StepperOrientation,
  StepperPanel,
  StepperProgress,
  type StepperSize,
  type StepperVariant,
} from "../../index";

const STEPS: StepDefinition[] = [
  {
    id: "configure",
    title: "Configure",
    description: "Region & env vars",
    icon: <Server aria-hidden="true" className="size-4" />,
  },
  {
    id: "build",
    title: "Build",
    description: "Compile & sign",
    icon: <GitBranch aria-hidden="true" className="size-4" />,
  },
  {
    id: "verify",
    title: "Verify",
    description: "Smoke checks",
    icon: <Globe aria-hidden="true" className="size-4" />,
    skippable: true,
  },
  {
    id: "deploy",
    title: "Deploy",
    description: "Promote traffic",
    icon: <CheckCircle2 aria-hidden="true" className="size-4" />,
  },
];

const VARIANT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "inline", label: "Inline" },
  { value: "segmented", label: "Segmented" },
  { value: "cards", label: "Cards" },
  { value: "dots", label: "Dots" },
  { value: "pills", label: "Pills" },
  { value: "timeline", label: "Timeline" },
] as const satisfies ReadonlyArray<{ value: StepperVariant; label: string }>;

const ORIENTATION_OPTIONS = [
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
] as const satisfies ReadonlyArray<{
  value: StepperOrientation;
  label: string;
}>;

const SIZE_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
] as const satisfies ReadonlyArray<{ value: StepperSize; label: string }>;

const STEP_OPTIONS = [
  { value: "configure", label: "1" },
  { value: "build", label: "2" },
  { value: "verify", label: "3" },
  { value: "deploy", label: "4" },
] as const;

type StepId = (typeof STEP_OPTIONS)[number]["value"];

function GlowStepperWorkbench() {
  const [color, setColor] = useState<GlowStepperColor>("primary");
  const [variant, setVariant] = useState<StepperVariant>("default");
  const [orientation, setOrientation] =
    useState<StepperOrientation>("horizontal");
  const [size, setSize] = useState<StepperSize>("md");
  const [initialStep, setInitialStep] = useState<StepId>("build");
  const [linear, setLinear] = useState(false);
  const [currentId, setCurrentId] = useState<string>("build");
  const [round, setRound] = useState(0);

  const isVertical = orientation === "vertical" || variant === "timeline";

  const handleStepSelect = (next: StepId) => {
    setInitialStep(next);
    setCurrentId(next);
    setRound((prev) => prev + 1);
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-14"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<GlowStepperColor>
              label="Color role"
              value={color}
              onValueChange={setColor}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectSelect<StepperVariant>
              label="Variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
              triggerClassName="w-36"
            />
            <BackgroundEffectDivider />
            <div
              className={
                variant === "timeline"
                  ? "pointer-events-none opacity-45"
                  : undefined
              }
              aria-disabled={variant === "timeline"}
            >
              <BackgroundEffectTabs<StepperOrientation>
                label={
                  variant === "timeline"
                    ? "Orientation · vertical"
                    : "Orientation"
                }
                value={variant === "timeline" ? "vertical" : orientation}
                options={ORIENTATION_OPTIONS}
                onValueChange={setOrientation}
              />
            </div>
            <BackgroundEffectDivider />
            <div
              className={
                variant !== "default"
                  ? "pointer-events-none opacity-45"
                  : undefined
              }
              aria-disabled={variant !== "default"}
            >
              <BackgroundEffectTabs<StepperSize>
                label={variant !== "default" ? "Size · default only" : "Size"}
                value={size}
                options={SIZE_OPTIONS}
                onValueChange={setSize}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<StepId>
              label="Start step"
              value={initialStep}
              options={STEP_OPTIONS}
              onValueChange={handleStepSelect}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Behavior">
              <BackgroundEffectToggle
                pressed={linear}
                onPressedChange={setLinear}
              >
                Linear guard
              </BackgroundEffectToggle>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => {
                  setCurrentId(initialStep);
                  setRound((prev) => prev + 1);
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
      <div className="w-full max-w-4xl">
        <GlowStepper
          key={`${initialStep}-${round}`}
          color={color}
          steps={STEPS}
          variant={variant}
          orientation={variant === "timeline" ? "vertical" : orientation}
          size={size}
          initialStep={initialStep}
          onStepChange={(step) => setCurrentId(step.id)}
          onStepClick={
            linear
              ? (target) => {
                  const currentIdx = STEPS.findIndex((s) => s.id === currentId);
                  const targetIdx = STEPS.findIndex((s) => s.id === target.id);
                  return targetIdx <= currentIdx + 1;
                }
              : undefined
          }
          className="bg-card"
        >
          <div
            className={
              isVertical
                ? "grid grid-cols-1 gap-6 md:grid-cols-12"
                : "flex flex-col gap-6"
            }
          >
            <div className={isVertical ? "md:col-span-4" : "w-full"}>
              <StepperNavigation />
            </div>
            <div
              className={
                isVertical
                  ? "border-line flex flex-col justify-between gap-4 border-t pt-4 md:col-span-8 md:border-t-0 md:border-l md:pt-0 md:pl-6"
                  : "border-line flex flex-col gap-4 border-t pt-5"
              }
            >
              <StepperProgress />
              <StepperPanel forStep="configure">
                <div className="bg-section rounded-xl p-4">
                  <Typography variant="label" color="heading" className="block">
                    Configure target environment
                  </Typography>
                  <Typography
                    variant="caption"
                    color="muted"
                    className="mt-1 block"
                  >
                    Pin primary region us-east-1, autoscaling bounds, and KMS
                    references.
                  </Typography>
                </div>
              </StepperPanel>
              <StepperPanel forStep="build">
                <div className="bg-section rounded-xl p-4">
                  <Typography variant="label" color="heading" className="block">
                    Build &amp; sign container image
                  </Typography>
                  <Typography
                    variant="caption"
                    color="muted"
                    className="mt-1 block"
                  >
                    ARM64 layer caching enabled with immutable OCI digest
                    verification.
                  </Typography>
                </div>
              </StepperPanel>
              <StepperPanel forStep="verify">
                <div className="bg-section rounded-xl p-4">
                  <Typography variant="label" color="heading" className="block">
                    Verify canary health probes (optional)
                  </Typography>
                  <Typography
                    variant="caption"
                    color="muted"
                    className="mt-1 block"
                  >
                    Run synthetic latency checks before promoting production
                    traffic.
                  </Typography>
                </div>
              </StepperPanel>
              <StepperPanel forStep="deploy">
                <div className="bg-section rounded-xl p-4">
                  <Typography variant="label" color="heading" className="block">
                    Promote traffic to new fleet
                  </Typography>
                  <Typography
                    variant="caption"
                    color="muted"
                    className="mt-1 block"
                  >
                    Shift 100% of edge traffic with instant rollback available.
                  </Typography>
                </div>
              </StepperPanel>
              <StepperControls />
            </div>
          </div>
        </GlowStepper>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "stepper", "Effects", "glow-stepper"),
  component: GlowStepper,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Glow Stepper",
  render: () => <GlowStepperWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Next" }));
    await waitFor(async () => {
      await expect(
        canvas.getByText("Verify canary health probes (optional)"),
      ).toBeVisible();
    });
  },
});
