import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  WORKFLOW_LOADER_VARIANTS,
  WorkflowLoader,
  type WorkflowLoaderVariant,
} from "../../effects/workflow-loader";
import { LOADER_COLOR_ROLES } from "../../effects/_shared/loader-colors";

const SEMANTIC_SHOWCASE: ReadonlyArray<{
  variant: WorkflowLoaderVariant;
  badge: string;
  motif: string;
}> = [
  { variant: "primary", badge: "primary", motif: "Triple Gyro" },
  { variant: "secondary", badge: "secondary", motif: "Corner Brackets" },
  { variant: "success", badge: "success", motif: "Launch Beacon" },
  { variant: "warning", badge: "warning", motif: "Radar Sweep" },
  { variant: "info", badge: "info", motif: "Sonar Pulse" },
  { variant: "destructive", badge: "destructive", motif: "Alert Guard" },
];

const CATEGORICAL_SHOWCASE: ReadonlyArray<{
  variant: WorkflowLoaderVariant;
  motif: string;
}> = [
  { variant: "rose", motif: "Petal Bloom" },
  { variant: "orange", motif: "Turbine Blades" },
  { variant: "amber", motif: "Solar Dial" },
  { variant: "gold", motif: "Orbital Halos" },
  { variant: "olive", motif: "Diamond Matrix" },
  { variant: "emerald", motif: "Dual Vortex" },
  { variant: "teal", motif: "Wave Satellites" },
  { variant: "cyan", motif: "Phase Scanner" },
  { variant: "indigo", motif: "Hex Lattice" },
  { variant: "violet", motif: "Gravity Orbits" },
  { variant: "fuchsia", motif: "Prism Shutter" },
  { variant: "neutral", motif: "Minimal Track" },
];

const meta = preview.meta({
  ...title("feedback", "loader", "Effects", "workflow-loader"),
  component: WorkflowLoader,
  tags: ["!autodocs"],
  args: {
    variant: "success",
    mode: "overlay",
    stepInterval: 1200,
    showSteps: true,
  },
  argTypes: {
    variant: { control: "select", options: [...WORKFLOW_LOADER_VARIANTS] },
    mode: { control: "inline-radio", options: ["overlay", "inline"] },
    color: { control: "select", options: [...LOADER_COLOR_ROLES, "neutral"] },
    stepInterval: {
      control: { type: "range", min: 400, max: 3200, step: 200 },
    },
    showSteps: { control: "boolean" },
    title: { control: "text" },
    hint: { control: "text" },
    label: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Workflow Loader",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="WorkflowLoader"
        title="Interactive Playground"
        description="Explore all 18 bespoke role-based animations (brand, status, categorical, and neutral), inline/overlay modes, step cycling cadence, and optional color overrides."
        specs={["18 unique motifs", "overlay / inline", "reduced-motion safe"]}
        surface="ambient"
        align="center"
        height="medium"
      >
        <WorkflowLoader {...args} key={args.variant ?? "success"} />
      </Stage>

      <Stage
        category="Semantic & Brand"
        subtitle="6 core workflow animations"
        title="Primary, Secondary & Status Workflows"
        description="Each semantic role ships with its own distinct ring choreography, icon transition, and default step cadence rather than recoloring a single spinner."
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
            {SEMANTIC_SHOWCASE.map(({ variant, badge, motif }) => (
              <Card key={variant} variant="elevated" className="h-full">
                <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                  <WorkflowLoader
                    variant={variant}
                    mode="overlay"
                    className="py-2"
                  />
                  <div className="flex items-center gap-2">
                    <Badge variant="tint" color={variant} size="xs">
                      {badge}
                    </Badge>
                    <Typography variant="fineprint" family="mono" color="muted">
                      {motif}
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Categorical & Neutral"
        subtitle="11 hue motifs + neutral"
        title="Distinct Categorical Role Animations"
        description="Every categorical hue introduces a unique geometric motion motif — petal blooms, turbine blades, solar dials, 3D orbital halos, phase scanners, hex lattices, and harmonic gravity orbits."
        specs={["11 categorical", "neutral", "pure CSS + SVG"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {CATEGORICAL_SHOWCASE.map(({ variant, motif }) => (
              <Card key={variant} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-2 py-4 text-center">
                  <WorkflowLoader
                    variant={variant}
                    mode="overlay"
                    showSteps={false}
                    title={motif}
                    hint=""
                    className="py-2"
                  />
                  <Badge variant="tint" color={variant} size="xs">
                    {variant}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Inline & Context"
        subtitle="Compact indicators & cards"
        title="Inline Footprints & Pipeline Context"
        description="Switch any variant to mode='inline' for compact 20px button and table indicators, or embed full workflow overlays inside cards."
        specs={["inline: 20px", "overlay: 96px"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
          <Matrix columns={3}>
            {(["success", "warning", "destructive"] as const).map((variant) => (
              <Card key={variant} variant="section">
                <CardContent className="flex items-center gap-3 py-4">
                  <WorkflowLoader variant={variant} mode="inline" />
                  <div className="flex flex-col gap-0.5">
                    <Typography variant="label" color="heading">
                      {variant}
                    </Typography>
                    <Typography variant="caption" color="muted">
                      Compact 20px inline ring
                    </Typography>
                  </div>
                </CardContent>
              </Card>
            ))}
          </Matrix>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Card variant="elevated">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>Release v2.8.0</CardTitle>
                  <Badge variant="tint" color="success" size="xs">
                    Deploying
                  </Badge>
                </div>
                <CardDescription>
                  us-east-1 · Production rollout
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-line bg-inset flex items-center justify-center rounded-xl border py-4">
                  <WorkflowLoader variant="success" className="py-2" />
                </div>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>Schema Migration</CardTitle>
                  <Badge variant="tint" color="warning" size="xs">
                    Locked
                  </Badge>
                </div>
                <CardDescription>Caution notice enabled</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-line bg-inset flex items-center justify-center rounded-xl border py-4">
                  <WorkflowLoader variant="warning" className="py-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Stage>
    </div>
  ),
});
