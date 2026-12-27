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

import { DeployLoader } from "../../effects/deploy-loader";
import { LOADER_COLOR_ROLES } from "../../effects/_shared/loader-colors";

const STEP_INTERVALS = [
  { ms: 600, label: "600ms (fast)" },
  { ms: 1200, label: "1200ms (default)" },
  { ms: 2400, label: "2400ms (calm)" },
] as const;

const meta = preview.meta({
  ...title("feedback", "loader", "Effects", "deploy-loader"),
  component: DeployLoader,
  tags: ["autodocs"],
  args: {
    mode: "overlay",
    title: "Deploying Project",
    icon: "rocket",
    stepInterval: 1200,
    showSteps: true,
    label: "Deployment in progress",
  },
  argTypes: {
    mode: { control: "inline-radio", options: ["overlay", "inline"] },
    icon: { control: "inline-radio", options: ["rocket", "check", "sparkles"] },
    color: { control: "select", options: [...LOADER_COLOR_ROLES] },
    stepInterval: {
      control: { type: "number", min: 400, max: 4000, step: 200 },
    },
    showSteps: { control: "boolean" },
    title: { control: "text" },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="DeployLoader"
      title="Interactive Playground"
      description="Tune mode, icon, semantic color role, step cycling interval, title, and accessible status label."
      specs={["overlay / inline", "CSS-driven rings", "17 color roles"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <DeployLoader {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Base"
        subtitle="Default hero"
        title="Production Deployment Workflow"
        description="Counter-rotating laser arcs, orbiting telemetry particle, pulsing core icon, and keyed motion.div status log transitions."
        specs={["data-effect=deploy", "loader.css keyframes"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <DeployLoader mode="overlay" />
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Roles"
        description="Every palette role drives ring strokes, ambient glow, orbiting particle, core tint, and monospace step caption via CSS custom properties."
        specs={["17 roles", "OKLab tokens"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {LOADER_COLOR_ROLES.map((color) => (
              <Card key={color} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                  <DeployLoader
                    mode="inline"
                    color={color}
                    label={`${color} deploy loader`}
                  />
                  <Badge variant="tint" color={color} size="xs">
                    {color}
                  </Badge>
                  <Typography variant="fineprint" family="mono" color="muted">
                    var(--{color})
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale & Speed"
        subtitle="Mode & step cadence"
        title="Inline Indicator & Step Interval Ladder"
        description="Pair the 20px inline ring inside buttons and table rows, or adjust stepInterval to match build and rollout pacing."
        specs={["inline: 20px", "overlay: 96px", "600ms–2400ms"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            <Card variant="section">
              <CardContent className="flex items-center gap-3 py-4">
                <DeployLoader mode="inline" label="Canary deploy" />
                <div className="flex flex-col gap-0.5">
                  <Typography variant="label" color="emphasis">
                    Inline indicator
                  </Typography>
                  <Typography variant="caption" color="muted">
                    Compact 20px footprint
                  </Typography>
                </div>
              </CardContent>
            </Card>
            <Card variant="section">
              <CardContent className="flex items-center gap-3 py-4">
                <DeployLoader
                  mode="inline"
                  color="cyan"
                  label="Edge propagation"
                />
                <div className="flex flex-col gap-0.5">
                  <Typography variant="label" color="emphasis">
                    Edge sync
                  </Typography>
                  <Typography variant="caption" color="muted">
                    Categorical cyan token
                  </Typography>
                </div>
              </CardContent>
            </Card>
            <Card variant="section">
              <CardContent className="flex items-center gap-3 py-4">
                <DeployLoader
                  mode="inline"
                  color="emerald"
                  label="Finalizing checks"
                />
                <div className="flex flex-col gap-0.5">
                  <Typography variant="label" color="emphasis">
                    Health probe
                  </Typography>
                  <Typography variant="caption" color="muted">
                    Categorical emerald token
                  </Typography>
                </div>
              </CardContent>
            </Card>
          </Matrix>

          <Matrix columns={3}>
            {STEP_INTERVALS.map(({ ms, label }) => (
              <Card key={ms} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-2 py-4">
                  <DeployLoader
                    mode="overlay"
                    stepInterval={ms}
                    title={label}
                    className="py-2"
                  />
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Context"
        subtitle="Status labels & card surface"
        title="Deployment Pipeline Cards"
        description="Embed DeployLoader inside elevated cards and recessed wells with custom icons and static status labels."
        specs={["rocket / check / sparkles", "Card surface"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Release v2.8.0</CardTitle>
                <Badge variant="tint" color="success" size="xs">
                  Deploying
                </Badge>
              </div>
              <CardDescription>
                us-east-1 · Production environment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-line bg-inset flex items-center justify-center rounded-xl border py-4">
                <DeployLoader
                  icon="sparkles"
                  title="Promoting Canary"
                  steps={["Verifying metrics...", "Switching 100% traffic..."]}
                  className="py-2"
                />
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Artifact Check</CardTitle>
                <Badge variant="tint" color="info" size="xs">
                  Verifying
                </Badge>
              </div>
              <CardDescription>
                Signature validation without step cycling
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-line bg-inset flex items-center justify-center rounded-xl border py-4">
                <DeployLoader
                  icon="check"
                  color="info"
                  showSteps={false}
                  title="All Checks Passing"
                  label="Verification checks active"
                  className="py-2"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </Stage>
    </div>
  ),
});
