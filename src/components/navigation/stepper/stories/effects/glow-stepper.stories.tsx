import {
  AlertCircle,
  Building2,
  CheckCircle2,
  FileText,
  Users,
} from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  GLOW_STEPPER_COLORS,
  GlowStepper,
  type GlowStepperColor,
} from "../../effects/glow-stepper";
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
    id: "account",
    title: "Account",
    description: "Name & profile",
    icon: <Building2 aria-hidden="true" className="size-4" />,
  },
  {
    id: "details",
    title: "Details",
    description: "Region & prefs",
    icon: <FileText aria-hidden="true" className="size-4" />,
  },
  {
    id: "team",
    title: "Team",
    description: "Invite members",
    icon: <Users aria-hidden="true" className="size-4" />,
    skippable: true,
  },
  {
    id: "review",
    title: "Review",
    description: "Confirm & launch",
    icon: <CheckCircle2 aria-hidden="true" className="size-4" />,
  },
];

const COMPACT_STEPS: StepDefinition[] = [
  { id: "plan", title: "Plan" },
  { id: "setup", title: "Setup" },
  { id: "done", title: "Launch" },
];

const COLOR_LABELS: Readonly<Record<GlowStepperColor, string>> = {
  primary: "Primary",
  secondary: "Secondary",
  success: "Success",
  warning: "Warning",
  info: "Info",
  destructive: "Destructive",
  rose: "Rose",
  orange: "Orange",
  amber: "Amber",
  gold: "Gold",
  olive: "Olive",
  emerald: "Emerald",
  teal: "Teal",
  cyan: "Cyan",
  indigo: "Indigo",
  violet: "Violet",
  fuchsia: "Fuchsia",
};

const ORIENTATIONS: readonly StepperOrientation[] = ["horizontal", "vertical"];
const SIZES: readonly StepperSize[] = ["sm", "md", "lg"];
const VARIANTS: readonly StepperVariant[] = [
  "default",
  "inline",
  "segmented",
  "cards",
  "dots",
  "pills",
  "timeline",
];
const STEP_IDS = ["account", "details", "team", "review"] as const;

interface PlaygroundArgs {
  orientation: StepperOrientation;
  color: GlowStepperColor;
  glowColor: string;
  activeStep: (typeof STEP_IDS)[number];
  linear: boolean;
  size: StepperSize;
  variant: StepperVariant;
}

function GlowStepperPreview({
  color = "primary",
  glowColor,
  variant = "default",
  orientation = "horizontal",
  size = "md",
  activeStep = "details",
  linear = false,
}: {
  color?: GlowStepperColor;
  glowColor?: string | undefined;
  variant?: StepperVariant;
  orientation?: StepperOrientation;
  size?: StepperSize;
  activeStep?: string;
  linear?: boolean;
}) {
  const [currentId, setCurrentId] = useState(activeStep);
  const isVertical = orientation === "vertical" || variant === "timeline";
  const resolvedGlow = glowColor?.trim() || undefined;

  return (
    <GlowStepper
      color={color}
      glowColor={resolvedGlow}
      steps={STEPS}
      variant={variant}
      orientation={orientation}
      size={size}
      initialStep={activeStep}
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
          <StepperPanel forStep="account">
            <div className="bg-section rounded-xl p-4">
              <Typography variant="label" color="heading" className="block">
                Account setup
              </Typography>
              <Typography
                variant="caption"
                color="muted"
                className="mt-1 block"
              >
                Configure your workspace name and primary contact email.
              </Typography>
            </div>
          </StepperPanel>
          <StepperPanel forStep="details">
            <div className="bg-section rounded-xl p-4">
              <Typography variant="label" color="heading" className="block">
                Workspace details
              </Typography>
              <Typography
                variant="caption"
                color="muted"
                className="mt-1 block"
              >
                Select deployment region, timezone, and default preferences.
              </Typography>
            </div>
          </StepperPanel>
          <StepperPanel forStep="team">
            <div className="bg-section rounded-xl p-4">
              <Typography variant="label" color="heading" className="block">
                Invite collaborators
              </Typography>
              <Typography
                variant="caption"
                color="muted"
                className="mt-1 block"
              >
                Add team members now or skip and invite them later.
              </Typography>
            </div>
          </StepperPanel>
          <StepperPanel forStep="review">
            <div className="bg-section rounded-xl p-4">
              <Typography variant="label" color="heading" className="block">
                Review &amp; launch
              </Typography>
              <Typography
                variant="caption"
                color="muted"
                className="mt-1 block"
              >
                Confirm your settings before launching the workspace.
              </Typography>
            </div>
          </StepperPanel>
          <StepperControls />
        </div>
      </div>
    </GlowStepper>
  );
}

function InteractiveStatusStage() {
  const [finished, setFinished] = useState(false);
  const [blockedError, setBlockedError] = useState(false);

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <Typography variant="label" color="muted" className="font-mono">
            Interactive wizard (advancement &amp; completion)
          </Typography>
          <Badge
            variant="tint"
            color={finished ? "success" : "primary"}
            size="xs"
          >
            {finished ? "Completed" : "In progress"}
          </Badge>
        </div>
        <GlowStepper
          color={finished ? "success" : "primary"}
          steps={STEPS}
          initialStep="account"
          className="bg-card"
          onStepChange={() => setFinished(false)}
        >
          {({ methods }) => (
            <div className="flex flex-col gap-5">
              <StepperNavigation />
              <StepperProgress />
              <StepperPanel forStep="account">
                <div className="bg-section rounded-xl p-4">
                  <Typography variant="label" color="heading" className="block">
                    1. Create workspace account
                  </Typography>
                  <Typography
                    variant="caption"
                    color="muted"
                    className="mt-1 block"
                  >
                    Use Next or click any step header to advance through the
                    flow.
                  </Typography>
                </div>
              </StepperPanel>
              <StepperPanel forStep="details">
                <div className="bg-section rounded-xl p-4">
                  <Typography variant="label" color="heading" className="block">
                    2. Choose region &amp; preferences
                  </Typography>
                  <Typography
                    variant="caption"
                    color="muted"
                    className="mt-1 block"
                  >
                    Select the primary data residency region for your team.
                  </Typography>
                </div>
              </StepperPanel>
              <StepperPanel forStep="team">
                <div className="bg-section rounded-xl p-4">
                  <Typography variant="label" color="heading" className="block">
                    3. Invite team (optional)
                  </Typography>
                  <Typography
                    variant="caption"
                    color="muted"
                    className="mt-1 block"
                  >
                    This step is skippable if you want to onboard teammates
                    later.
                  </Typography>
                </div>
              </StepperPanel>
              <StepperPanel forStep="review">
                <div className="bg-section rounded-xl p-4">
                  <Typography variant="label" color="heading" className="block">
                    {finished
                      ? "Workspace launched successfully"
                      : "4. Ready to launch"}
                  </Typography>
                  <Typography
                    variant="caption"
                    color="muted"
                    className="mt-1 block"
                  >
                    {finished
                      ? "All configuration checks passed and the glow shifted to success."
                      : "Click Finish to transition the flow into its completed state."}
                  </Typography>
                </div>
              </StepperPanel>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <StepperControls
                  className="flex-1 pt-0"
                  onFinish={() => setFinished(true)}
                />
                {finished && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setFinished(false);
                      methods.reset();
                    }}
                  >
                    Reset flow
                  </Button>
                )}
              </div>
            </div>
          )}
        </GlowStepper>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <Typography variant="label" color="muted" className="font-mono">
            Validation error state (destructive halo)
          </Typography>
          <Badge variant="tint" color="destructive" size="xs">
            error
          </Badge>
        </div>
        <GlowStepper
          color="destructive"
          steps={COMPACT_STEPS}
          initialStep="setup"
          className="bg-card"
        >
          <div className="flex flex-col gap-4">
            <StepperNavigation />
            <div className="border-destructive bg-destructive-subtle flex items-start gap-3 rounded-xl border p-4">
              <AlertCircle
                aria-hidden="true"
                className="text-destructive-ink mt-0.5 size-4 shrink-0"
              />
              <div className="flex flex-col gap-1">
                <Typography
                  variant="label"
                  color="destructive-ink"
                  className="block"
                >
                  Verification required before continuing
                </Typography>
                <Typography
                  variant="caption"
                  color="destructive-ink-muted"
                  className="block"
                >
                  {blockedError
                    ? "Step advancement was blocked because required credentials are missing."
                    : "Click Next to simulate a failed guard returning false from onNext."}
                </Typography>
              </div>
            </div>
            <StepperControls
              onNext={() => {
                setBlockedError(true);
                return false;
              }}
            />
          </div>
        </GlowStepper>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <Typography variant="label" color="muted" className="font-mono">
            Completed state (success halo) &amp; custom glowColor
          </Typography>
          <Badge variant="tint" color="cyan" size="xs">
            var(--cyan)
          </Badge>
        </div>
        <GlowStepper
          glowColor="var(--cyan)"
          steps={COMPACT_STEPS}
          initialStep="done"
          className="bg-card"
        >
          <StepperNavigation />
        </GlowStepper>
      </div>
    </div>
  );
}

const DEFAULT_GLOW_COLOR: GlowStepperColor = "primary";

const meta = preview.type<{ args: PlaygroundArgs }>().meta({
  ...title("navigation", "stepper", "Effects", "glow-stepper"),
  component: GlowStepper,
  tags: ["!autodocs"],
  args: {
    orientation: "horizontal",
    color: DEFAULT_GLOW_COLOR,
    glowColor: "",
    activeStep: "details",
    linear: false,
    size: "md",
    variant: "default",
  } satisfies PlaygroundArgs,
  argTypes: {
    orientation: {
      control: "inline-radio",
      options: [...ORIENTATIONS],
    },
    color: {
      control: "select",
      options: [...GLOW_STEPPER_COLORS],
    },
    glowColor: {
      control: "text",
      description: "Optional CSS color token override (e.g. var(--cyan)).",
    },
    activeStep: {
      control: "inline-radio",
      options: [...STEP_IDS],
    },
    linear: {
      control: "boolean",
    },
    size: {
      control: "inline-radio",
      options: [...SIZES],
    },
    variant: {
      control: "select",
      options: [...VARIANTS],
    },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Glow Stepper",
  args: {
    steps: STEPS,
    children: null,
  },
  parameters: { controls: { exclude: ["steps", "children"] } },
  render: (args) => {
    const key = `${args.activeStep}-${args.linear ? "linear" : "free"}-${args.orientation}`;
    return (
      <div className="flex flex-col gap-6">
        <Stage
          category="Effects"
          subtitle="GlowStepper"
          title="Interactive Playground"
          description="Configure orientation, semantic glow role across all 17 palette colors, custom glowColor token override, initial active step, linear progression guard, indicator size, and layout variant."
          specs={[
            "data-effect='glow'",
            "17 colors",
            "glowColor override",
            "reduced-motion",
          ]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto w-full max-w-4xl">
            <GlowStepperPreview
              key={key}
              orientation={args.orientation}
              color={args.color}
              glowColor={args.glowColor}
              activeStep={args.activeStep}
              linear={args.linear}
              size={args.size}
              variant={args.variant}
            />
          </div>
        </Stage>

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Stage
            category="Stage 1"
            subtitle="Horizontal default layout"
            title="Horizontal glow stepper"
            description="Default horizontal track framed by a pointer-transparent ambient halo and an active indicator glow synchronized with the active color role."
            specs={["orientation='horizontal'", "active indicator glow"]}
            surface="ambient"
            align="stretch"
            height="fit"
          >
            <div
              data-flow="glow-stepper-hero"
              className="mx-auto w-full max-w-4xl"
            >
              <GlowStepperPreview
                color="primary"
                orientation="horizontal"
                activeStep="details"
              />
            </div>
          </Stage>

          <Stage
            category="Stage 2"
            subtitle="Vertical & timeline orientations"
            title="Vertical glow stepper layouts"
            description="Ambient framing adapts cleanly to vertical sidebar navigation and timeline spines with filled vertical connectors."
            specs={["orientation='vertical'", "variant='timeline'"]}
            surface="flat"
            align="stretch"
            height="fit"
          >
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
              <GlowStepperPreview
                color="violet"
                orientation="vertical"
                activeStep="team"
              />
              <GlowStepperPreview
                color="emerald"
                variant="timeline"
                orientation="vertical"
                activeStep="team"
              />
            </div>
          </Stage>

          <Stage
            category="Stage 3"
            subtitle="Full 17-role semantic & categorical palette"
            title="All 17 glow color roles"
            description="Every palette role tunes both the ambient halo and the inner step indicators, progress bar, and active ring contrast across light and dark modes."
            specs={["17 palette roles", "TONE_VARIABLE_OVERRIDES"]}
            surface="flat"
            align="stretch"
            height="fit"
          >
            <Matrix columns={3}>
              {GLOW_STEPPER_COLORS.map((color) => (
                <Card key={color} variant="default" className="h-full">
                  <CardContent className="flex flex-col gap-3 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <Typography variant="label" color="heading">
                        {COLOR_LABELS[color]}
                      </Typography>
                      <Badge
                        variant="tint"
                        color={color}
                        size="xs"
                        className="font-mono"
                      >
                        {color}
                      </Badge>
                    </div>
                    <GlowStepper
                      color={color}
                      steps={COMPACT_STEPS}
                      initialStep="setup"
                      className="bg-section p-3"
                    >
                      <StepperNavigation />
                    </GlowStepper>
                  </CardContent>
                </Card>
              ))}
            </Matrix>
          </Stage>

          <Stage
            category="Stage 4"
            subtitle="Interactive advancement, completed & error states"
            title="Lifecycle states & guard feedback"
            description="Step through the wizard to reach completion, trigger a blocked guard returning false for validation error feedback, or pass a custom CSS token via glowColor."
            specs={[
              "interactive",
              "completed",
              "destructive error",
              "glowColor",
            ]}
            surface="ambient"
            align="stretch"
            height="fit"
          >
            <InteractiveStatusStage />
          </Stage>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const hero = canvasElement.querySelector('[data-flow="glow-stepper-hero"]');
    await expect(hero).not.toBeNull();
    const scoped = within(hero as HTMLElement);
    const nextButton = scoped.getByRole("button", { name: "Next" });
    await userEvent.click(nextButton);
    await waitFor(async () => {
      await expect(scoped.getByText("Invite collaborators")).toBeVisible();
    });
    const backButton = scoped.getByRole("button", { name: "Back" });
    await userEvent.click(backButton);
    await waitFor(async () => {
      await expect(scoped.getByText("Workspace details")).toBeVisible();
    });
  },
});
