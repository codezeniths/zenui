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

import { DestructiveLoader } from "../../effects/destructive-loader";
import { LOADER_COLOR_ROLES } from "../../effects/_shared/loader-colors";

const STEP_INTERVALS = [
  { ms: 600, label: "600ms (urgent)" },
  { ms: 1200, label: "1200ms (default)" },
  { ms: 2400, label: "2400ms (deliberate)" },
] as const;

const meta = preview.meta({
  ...title("feedback", "loader", "Effects", "destructive-loader"),
  component: DestructiveLoader,
  tags: ["autodocs"],
  args: {
    mode: "overlay",
    title: "Purging Cloud Assets",
    icon: "flame",
    stepInterval: 1200,
    showSteps: true,
    label: "Destructive purge in progress",
  },
  argTypes: {
    mode: { control: "inline-radio", options: ["overlay", "inline"] },
    icon: { control: "inline-radio", options: ["flame", "trash", "alert"] },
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
      subtitle="DestructiveLoader"
      title="Interactive Playground"
      description="Tune mode, warning icon, semantic color role, step interval, headline, and accessible status label."
      specs={["overlay / inline", "CSS-driven rings", "17 color roles"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <DestructiveLoader {...args} />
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
        title="High-Alert Destructive Purge"
        description="Concentric dashed orbits, laser arcs, ambient glow halo, and keyed motion.div security confirmation steps derived from destructive role tokens."
        specs={["data-effect=destructive", "loader.css keyframes"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <DestructiveLoader mode="overlay" />
      </Stage>

      <Stage
        category="Palettes"
        subtitle="Semantic alert & 17 color roles"
        title="Alert Context & Full Palette Roles"
        description="Defaults to destructive for irreversible actions while supporting every semantic and categorical token role."
        specs={["destructive default", "17 roles"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {LOADER_COLOR_ROLES.map((color) => (
              <Card key={color} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                  <DestructiveLoader
                    mode="inline"
                    color={color}
                    label={`${color} destructive loader`}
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
        title="Inline Indicator & Purge Cadence Ladder"
        description="Compact 20px indicator for action rows and tunable overlay step interval speeds."
        specs={["inline: 20px", "overlay: 96px", "600ms–2400ms"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            <Card variant="section">
              <CardContent className="flex items-center gap-3 py-4">
                <DestructiveLoader mode="inline" label="Deleting workspace" />
                <div className="flex flex-col gap-0.5">
                  <Typography variant="label" color="emphasis">
                    Workspace erasure
                  </Typography>
                  <Typography variant="caption" color="muted">
                    Default destructive role
                  </Typography>
                </div>
              </CardContent>
            </Card>
            <Card variant="section">
              <CardContent className="flex items-center gap-3 py-4">
                <DestructiveLoader
                  mode="inline"
                  color="rose"
                  label="Revoking keys"
                />
                <div className="flex flex-col gap-0.5">
                  <Typography variant="label" color="emphasis">
                    Token revocation
                  </Typography>
                  <Typography variant="caption" color="muted">
                    Categorical rose role
                  </Typography>
                </div>
              </CardContent>
            </Card>
            <Card variant="section">
              <CardContent className="flex items-center gap-3 py-4">
                <DestructiveLoader
                  mode="inline"
                  color="orange"
                  label="Clearing caches"
                />
                <div className="flex flex-col gap-0.5">
                  <Typography variant="label" color="emphasis">
                    Cache wipe
                  </Typography>
                  <Typography variant="caption" color="muted">
                    Categorical orange role
                  </Typography>
                </div>
              </CardContent>
            </Card>
          </Matrix>

          <Matrix columns={3}>
            {STEP_INTERVALS.map(({ ms, label }) => (
              <Card key={ms} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-2 py-4">
                  <DestructiveLoader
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
        title="Security Erasure Dialog Context"
        description="Embed DestructiveLoader in elevated danger-zone cards with icon variants and explicit status messaging."
        specs={["flame / trash / alert", "Card surface"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Account Deletion</CardTitle>
                <Badge variant="tint" color="destructive" size="xs">
                  Irreversible
                </Badge>
              </div>
              <CardDescription>
                Erasing all records, media blobs, and audit logs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-line bg-inset flex items-center justify-center rounded-xl border py-4">
                <DestructiveLoader
                  icon="trash"
                  title="Removing Tenant Data"
                  steps={[
                    "Deleting storage buckets...",
                    "Purging replica shards...",
                  ]}
                  className="py-2"
                />
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Emergency Lockdown</CardTitle>
                <Badge variant="tint" color="rose" size="xs">
                  Active
                </Badge>
              </div>
              <CardDescription>
                Static alert state with steps hidden
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-line bg-inset flex items-center justify-center rounded-xl border py-4">
                <DestructiveLoader
                  icon="alert"
                  color="rose"
                  showSteps={false}
                  title="Revoking All Sessions"
                  label="Emergency lockdown active"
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
