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

import { LOADER_COLOR_ROLES } from "../../effects/_shared/loader-colors";
import { MigrationLoader } from "../../effects/migration-loader";

const STEP_INTERVALS = [
  { ms: 600, label: "600ms (fast)" },
  { ms: 1200, label: "1200ms (default)" },
  { ms: 2400, label: "2400ms (steady)" },
] as const;

const meta = preview.meta({
  ...title("feedback", "loader", "Effects", "migration-loader"),
  component: MigrationLoader,
  tags: ["autodocs"],
  args: {
    mode: "overlay",
    title: "Migrating Database",
    hint: "Keep this tab open until it finishes",
    icon: "database",
    stepInterval: 1200,
    showSteps: true,
    label: "Database migration in progress",
  },
  argTypes: {
    mode: { control: "inline-radio", options: ["overlay", "inline"] },
    icon: { control: "inline-radio", options: ["database", "zap", "shield"] },
    color: { control: "select", options: [...LOADER_COLOR_ROLES] },
    stepInterval: {
      control: { type: "number", min: 400, max: 4000, step: 200 },
    },
    showSteps: { control: "boolean" },
    title: { control: "text" },
    hint: { control: "text" },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="MigrationLoader"
      title="Interactive Playground"
      description="Tune mode, center icon, semantic color role, caution hint, step interval, headline, and accessible status label."
      specs={["overlay / inline", "CSS radar sweep", "17 color roles"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <MigrationLoader {...args} />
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
        title="Database Migration Radar"
        description="Rotating SVG radar sweep, hazard dashed orbit, counter-rotating arcs, caution hint, and keyed motion.div step cycling."
        specs={["data-effect=migration", "loader.css keyframes"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <MigrationLoader mode="overlay" />
      </Stage>

      <Stage
        category="Palettes"
        subtitle="17 color roles"
        title="All 17 Semantic & Categorical Roles"
        description="Defaults to warning for maintenance caution while supporting every semantic and categorical role token."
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
                  <MigrationLoader
                    mode="inline"
                    color={color}
                    label={`${color} migration loader`}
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
        title="Inline Indicator & Migration Cadence Ladder"
        description="Compact 20px indicator for table rows and tunable overlay step cycling cadence."
        specs={["inline: 20px", "overlay: 96px", "600ms–2400ms"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            <Card variant="section">
              <CardContent className="flex items-center gap-3 py-4">
                <MigrationLoader mode="inline" label="Schema lock active" />
                <div className="flex flex-col gap-0.5">
                  <Typography variant="label" color="emphasis">
                    Schema locks
                  </Typography>
                  <Typography variant="caption" color="muted">
                    Default warning role
                  </Typography>
                </div>
              </CardContent>
            </Card>
            <Card variant="section">
              <CardContent className="flex items-center gap-3 py-4">
                <MigrationLoader
                  mode="inline"
                  color="amber"
                  label="Backfill running"
                />
                <div className="flex flex-col gap-0.5">
                  <Typography variant="label" color="emphasis">
                    Data backfill
                  </Typography>
                  <Typography variant="caption" color="muted">
                    Categorical amber role
                  </Typography>
                </div>
              </CardContent>
            </Card>
            <Card variant="section">
              <CardContent className="flex items-center gap-3 py-4">
                <MigrationLoader
                  mode="inline"
                  color="gold"
                  label="Integrity audit"
                />
                <div className="flex flex-col gap-0.5">
                  <Typography variant="label" color="emphasis">
                    Integrity audit
                  </Typography>
                  <Typography variant="caption" color="muted">
                    Categorical gold role
                  </Typography>
                </div>
              </CardContent>
            </Card>
          </Matrix>

          <Matrix columns={3}>
            {STEP_INTERVALS.map(({ ms, label }) => (
              <Card key={ms} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-2 py-4">
                  <MigrationLoader
                    mode="overlay"
                    stepInterval={ms}
                    title={label}
                    hint=""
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
        title="Maintenance Window Cards"
        description="Display migration state with optional caution hints and center icon presets inside elevated cards."
        specs={["database / zap / shield", "Card surface"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Fast Index Upgrade</CardTitle>
                <Badge variant="tint" color="warning" size="xs">
                  Maintenance
                </Badge>
              </div>
              <CardDescription>
                Zero-downtime shadow table cutover
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-line bg-inset flex items-center justify-center rounded-xl border py-4">
                <MigrationLoader
                  icon="zap"
                  title="Rebuilding B-Tree Index"
                  hint="Read traffic remains unaffected"
                  steps={["Scanning rows...", "Swapping index pointer..."]}
                  className="py-2"
                />
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>RLS Policy Verification</CardTitle>
                <Badge variant="tint" color="indigo" size="xs">
                  Security
                </Badge>
              </div>
              <CardDescription>
                Checking row-level access policies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-line bg-inset flex items-center justify-center rounded-xl border py-4">
                <MigrationLoader
                  icon="shield"
                  color="indigo"
                  showSteps={false}
                  title="Validating Policies"
                  hint="Do not interrupt security checks"
                  label="Security policy validation"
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
