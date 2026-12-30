import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  PULSE_ARC_ROLES,
  type PulseArcRole,
  PulseArcSpinner,
} from "../../effects/pulse-arc-spinner";

const SEMANTIC_ROLES: readonly PulseArcRole[] = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
];

const CATEGORICAL_ROLES: readonly PulseArcRole[] = PULSE_ARC_ROLES.filter(
  (r) => !SEMANTIC_ROLES.includes(r),
);

const DEFAULT_ROLE: PulseArcRole = PULSE_ARC_ROLES[0];

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "pulse-arc-spinner"),
  component: PulseArcSpinner,
  tags: ["!autodocs"],
  args: {
    color: DEFAULT_ROLE,
    mode: "inline",
    showSteps: true,
    stepInterval: 1400,
    size: 32,
  },
  argTypes: {
    color: { control: "select", options: [...PULSE_ARC_ROLES] },
    accentColor: { control: "select", options: [...PULSE_ARC_ROLES] },
    mode: { control: "inline-radio", options: ["inline", "overlay"] },
    speed: { control: { type: "range", min: 0.4, max: 3, step: 0.1 } },
    stepInterval: {
      control: { type: "range", min: 500, max: 3000, step: 100 },
    },
    showSteps: { control: "boolean" },
    heading: { control: "text" },
    label: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Pulse Arc Spinner",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="PulseArcSpinner"
        title="Interactive Playground"
        description="Unified counter-rotating dual-arc pulse spinner replacing standalone success, warning, and destructive spinners. Every color role brings its own subtle variation in ring style, core shape, beacon dot, cadence, and overlay icon."
        specs={[
          "18 role presets",
          "inline | overlay",
          "prefers-reduced-motion",
        ]}
        surface="ambient"
        align="center"
        height="medium"
      >
        <PulseArcSpinner {...args} />
      </Stage>

      <Stage
        category="Semantic & Brand"
        subtitle="6 core roles · distinct variations"
        title="Primary, Secondary & Status Presets"
        description="Each semantic role ships with its own outer ring style (solid, dashed, dotted), core geometry (circle, diamond, ring), orbiting beacon, and cadence."
        specs={[
          "primary",
          "secondary",
          "success",
          "warning",
          "info",
          "destructive",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={3}>
            {SEMANTIC_ROLES.map((role) => (
              <Card key={role} variant="elevated" className="h-full">
                <CardContent className="flex flex-col items-center gap-4 py-6 text-center">
                  <PulseArcSpinner color={role} mode="overlay" />
                  <Badge variant="tint" color={role} size="xs">
                    {role}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Categorical & Neutral"
        subtitle="11 categorical roles + neutral"
        title="Full Palette Matrix"
        description="Every palette role renders its own subtle arc and core variation using semantic tokens across both light and dark modes."
        specs={["12 roles", "inline mode"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CATEGORICAL_ROLES.map((role) => (
              <Card key={role} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                  <PulseArcSpinner color={role} mode="inline" size={28} />
                  <Badge variant="tint" color={role} size="xs">
                    {role}
                  </Badge>
                  <Typography variant="fineprint" family="mono" color="muted">
                    {role === "neutral" ? "foreground" : `${role} role`}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
