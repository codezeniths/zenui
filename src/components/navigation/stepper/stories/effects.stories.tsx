import { Building2, CheckCircle2, FileText, Users } from "lucide-react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { type StepDefinition, StepperNavigation, StepperPanel } from "../index";
import { GlowStepper } from "../effects/glow-stepper";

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
  },
  {
    id: "review",
    title: "Review",
    description: "Confirm & launch",
    icon: <CheckCircle2 aria-hidden="true" className="size-4" />,
  },
];

const meta = preview.meta({
  ...title("navigation", "stepper", "Effects"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="Ambient step halo treatment"
      title="Stepper effects gallery"
      description="GlowStepper wraps StepperProvider with a pointer-transparent ambient halo and synchronized 17-color palette styling across both light and dark modes. Open Glow Stepper in the sidebar for full Controls and multi-stage showcases."
      specs={["data-effect='glow'", "17 colors", "reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Matrix columns={1}>
        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                GlowStepper
              </Typography>
              <Badge variant="tint" color="primary" size="xs">
                glow-stepper
              </Badge>
            </div>
            <GlowStepper
              color="primary"
              steps={STEPS}
              initialStep="details"
              className="bg-section"
            >
              <StepperNavigation />
              <StepperPanel forStep="details">
                <div className="bg-card border-line rounded-xl border p-4">
                  <Typography variant="caption" color="muted" className="block">
                    Active step indicator and container frame emit a subtle
                    ambient halo tied to the selected semantic color role.
                  </Typography>
                </div>
              </StepperPanel>
            </GlowStepper>
          </CardContent>
        </Card>
      </Matrix>
    </Stage>
  ),
});
