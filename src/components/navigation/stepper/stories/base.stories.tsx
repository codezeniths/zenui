import { Building2, CheckCircle2, FileText, Users } from "lucide-react";

import {
  type StepDefinition,
  StepperControls,
  StepperNavigation,
  type StepperOrientation,
  StepperPanel,
  StepperProvider,
  type StepperVariant,
} from "../index";
import { Card } from "#components/panels/card";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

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
    description: "Region & preferences",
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
    description: "Confirm & finish",
    icon: <CheckCircle2 aria-hidden="true" className="size-4" />,
  },
];

function StepperDemo({
  variant = "default",
  orientation = "horizontal",
  initialStep = "details",
}: {
  variant?: StepperVariant;
  orientation?: StepperOrientation;
  initialStep?: string;
}) {
  const isVertical = orientation === "vertical" || variant === "timeline";

  return (
    <Card className="border-line bg-card w-full border p-6">
      <StepperProvider
        steps={STEPS}
        variant={variant}
        orientation={orientation}
        initialStep={initialStep}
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
            <StepperPanel forStep="account">
              <div className="bg-section rounded-xl p-4">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis block"
                >
                  Account setup
                </Typography>
                <Typography
                  variant="caption"
                  className="text-foreground-muted mt-1 block"
                >
                  Choose a workspace name and contact email.
                </Typography>
              </div>
            </StepperPanel>
            <StepperPanel forStep="details">
              <div className="bg-section rounded-xl p-4">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis block"
                >
                  Workspace details
                </Typography>
                <Typography
                  variant="caption"
                  className="text-foreground-muted mt-1 block"
                >
                  Select default region, timezone, and language preferences.
                </Typography>
              </div>
            </StepperPanel>
            <StepperPanel forStep="team">
              <div className="bg-section rounded-xl p-4">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis block"
                >
                  Invite collaborators
                </Typography>
                <Typography
                  variant="caption"
                  className="text-foreground-muted mt-1 block"
                >
                  Optional step — add team members now or invite them later.
                </Typography>
              </div>
            </StepperPanel>
            <StepperPanel forStep="review">
              <div className="bg-section rounded-xl p-4">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis block"
                >
                  Review &amp; confirm
                </Typography>
                <Typography
                  variant="caption"
                  className="text-foreground-muted mt-1 block"
                >
                  Double-check your settings before completing setup.
                </Typography>
              </div>
            </StepperPanel>

            <StepperControls />
          </div>
        </div>
      </StepperProvider>
    </Card>
  );
}

const meta = preview.meta({
  ...title("navigation", "stepper", "Base"),
  component: StepperProvider,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Default horizontal flow"
      title="Stepper playground"
      description="Multi-step navigation flow with primary-tinted completed indicators, primary checkmarks, clickable steps, and Back/Skip/Next controls."
      specs={["primary completed", "horizontal / vertical", "7 variants"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <StepperDemo variant="default" initialStep="details" />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Variants"
        subtitle="Default indicators"
        title="Default Horizontal Stepper"
        description="Numbered circular nodes connected by continuous progress lines with primary-tinted completed checkmarks."
        specs={["variant='default'", "orientation='horizontal'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <StepperDemo variant="default" initialStep="details" />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Pills navigation"
        title="Pills Stepper"
        description="Condensed rounded-full pill indicators suited for compact onboarding headers."
        specs={["variant='pills'", "primary completed"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <StepperDemo variant="pills" initialStep="team" />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Segmented bar"
        title="Segmented Progress Stepper"
        description="Top rail segments that fill progressively as each step is completed."
        specs={["variant='segmented'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <StepperDemo variant="segmented" initialStep="details" />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Interactive cards"
        title="Cards Stepper Grid"
        description="Each step renders as a clickable card displaying Done, Active, or Pending status badges."
        specs={["variant='cards'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <StepperDemo variant="cards" initialStep="details" />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Inline compact"
        title="Inline Compact Stepper"
        description="Single-line chevron-separated indicators tailored for dialogs and narrow wizards."
        specs={["variant='inline'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <StepperDemo variant="inline" initialStep="details" />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Minimal dots"
        title="Dots Stepper"
        description="Ultra-compact dot indicators connected cleanly for lightweight multi-screen flows."
        specs={["variant='dots'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <StepperDemo variant="dots" initialStep="details" />
      </Stage>

      <Stage
        category="Orientations"
        subtitle="Vertical sidebar"
        title="Vertical Sidebar Stepper"
        description="Two-column layout pairing a vertical spine rail on the left with step content on the right."
        specs={["variant='default'", "orientation='vertical'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <StepperDemo
          variant="default"
          orientation="vertical"
          initialStep="team"
        />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Vertical timeline"
        title="Vertical Timeline Stepper"
        description="Milestone-style vertical spine highlighting completed steps with primary-tinted checkmarks."
        specs={["variant='timeline'", "orientation='vertical'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <StepperDemo
          variant="timeline"
          orientation="vertical"
          initialStep="team"
        />
      </Stage>
    </div>
  ),
});
