import { Check, Moon, Sun, X } from "lucide-react";

import { Badge } from "#components/primitives/badge";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { Switch } from "../index";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const SWITCH_COLORS = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
] as const;

const SIZES = [
  { size: "sm" as const, px: "28×16px" },
  { size: "md" as const, px: "44×24px" },
  { size: "lg" as const, px: "56×28px" },
];

const meta = preview.meta({
  ...title("controls", "switch", "Base"),
  component: Switch,
  args: {
    size: "md",
    color: "primary" as const,
    disabled: false,
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    color: { control: "select", options: [...SWITCH_COLORS] },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Switch playground"
      description="Accessible binary toggle switch built on Radix UI Switch with proportional sizes, color roles, and optional thumb icons."
      specs={["sm / md / lg", "primary / success", "thumb icons"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex items-center gap-3">
        <Switch id="sw-playground" {...args} defaultChecked />
        <Label htmlFor="sw-playground">Auto-save drafts</Label>
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Color roles & thumb icons"
      title="Switch colors and icons"
      description="Compare primary and success tracks with optional checkedIcon and uncheckedIcon slots inside the thumb."
      specs={["primary", "success", "checkedIcon / uncheckedIcon"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card mx-auto w-full max-w-4xl overflow-hidden rounded-xl border">
        <div className="border-line bg-section hidden items-center gap-4 border-b px-6 py-3 md:grid md:grid-cols-12">
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-3"
          >
            Variant
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-4"
          >
            Purpose
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-5"
          >
            Preview (off / on)
          </Typography>
        </div>

        <div className="divide-line divide-y">
          {[
            {
              label: "Primary",
              hint: "color='primary'",
              usage: "Default toggle accent for workspace preferences",
              node: (
                <>
                  <Switch color="primary" aria-label="Primary off" />
                  <Switch
                    color="primary"
                    defaultChecked
                    aria-label="Primary on"
                  />
                </>
              ),
            },
            {
              label: "Success",
              hint: "color='success'",
              usage: "Active/enabled status switches such as live flags",
              node: (
                <>
                  <Switch color="success" aria-label="Success off" />
                  <Switch
                    color="success"
                    defaultChecked
                    aria-label="Success on"
                  />
                </>
              ),
            },
            {
              label: "Status icons",
              hint: "checkedIcon / uncheckedIcon",
              usage: "Reinforces toggle meaning with non-color icon cues",
              node: (
                <>
                  <Switch
                    checkedIcon={<Check className="size-3" />}
                    uncheckedIcon={<X className="size-3" />}
                    aria-label="Status icon off"
                  />
                  <Switch
                    color="success"
                    defaultChecked
                    checkedIcon={<Check className="size-3" />}
                    uncheckedIcon={<X className="size-3" />}
                    aria-label="Status icon on"
                  />
                </>
              ),
            },
            {
              label: "Mode icons",
              hint: "custom thumb glyphs",
              usage: "Theme or binary display switches using icon pairs",
              node: (
                <>
                  <Switch
                    checkedIcon={<Moon className="size-3" />}
                    uncheckedIcon={<Sun className="size-3" />}
                    aria-label="Mode icon light"
                  />
                  <Switch
                    defaultChecked
                    checkedIcon={<Moon className="size-3" />}
                    uncheckedIcon={<Sun className="size-3" />}
                    aria-label="Mode icon dark"
                  />
                </>
              ),
            },
          ].map((row) => (
            <Grid
              cols="none"
              gap="none"
              key={row.label}
              className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
            >
              <div className="flex flex-col gap-0.5 md:col-span-3">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  {row.label}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {row.hint}
                </Typography>
              </div>
              <Typography
                as="span"
                className="text-foreground-muted text-xs md:col-span-4"
              >
                {row.usage}
              </Typography>
              <div className="flex items-center gap-4 md:col-span-5">
                {row.node}
              </div>
            </Grid>
          ))}
        </div>
      </div>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Track & thumb dimensions"
      title="Switch sizes"
      description="Three proportional track/thumb steps displayed with off and on previews."
      specs={["sm: 28×16px", "md: 44×24px", "lg: 56×28px"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="flex flex-wrap items-center justify-center gap-12">
        {SIZES.map(({ size, px }) => (
          <div key={size} className="flex flex-col items-center gap-2.5">
            <div className="flex items-center gap-3">
              <Switch size={size} aria-label={`${size} off`} />
              <Switch size={size} defaultChecked aria-label={`${size} on`} />
            </div>
            <div className="flex items-center gap-2">
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-medium"
              >
                {size}
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                {px}
              </Typography>
            </div>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States"
      subtitle="Interactive & disabled feedback"
      title="Switch states"
      description="Realistic setting rows covering off, on, disabled off, and locked on states."
      specs={["off", "on", "disabled off", "locked on"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-section divide-line mx-auto flex w-full max-w-2xl flex-col divide-y rounded-xl border">
        {[
          {
            id: "sw-st-off",
            title: "Beta features",
            description: "Opt in to experimental workspace workflows.",
            badge: "Off",
            tone: "neutral" as const,
            props: {},
          },
          {
            id: "sw-st-on",
            title: "Automatic backups",
            description: "Snapshot workspace configuration every night.",
            badge: "On",
            tone: "primary" as const,
            props: { defaultChecked: true },
          },
          {
            id: "sw-st-dis-off",
            title: "External sharing",
            description: "Disabled by organization security policy.",
            badge: "Disabled",
            tone: "neutral" as const,
            props: { disabled: true },
          },
          {
            id: "sw-st-dis-on",
            title: "Enforce SSO",
            description: "Required for all members on this plan.",
            badge: "Locked",
            tone: "neutral" as const,
            props: { disabled: true, defaultChecked: true },
          },
        ].map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between gap-4 px-5 py-3.5"
          >
            <div className="flex min-w-0 flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <Label htmlFor={row.id}>{row.title}</Label>
                <Badge variant="tint" color={row.tone} size="xs">
                  {row.badge}
                </Badge>
              </div>
              <Typography as="span" className="text-foreground-muted text-xs">
                {row.description}
              </Typography>
            </div>
            <Switch id={row.id} {...row.props} />
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const Colors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Colors"
      subtitle="Full semantic & categorical palette"
      title="Switch colors"
      description="All 17 semantic and categorical color roles across unchecked and checked states."
      specs={["brand", "status", "categorical hues"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="none"
        className="border-line bg-card mx-auto max-w-5xl grid-cols-1 gap-3 rounded-xl border p-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SWITCH_COLORS.map((color) => (
          <div
            key={color}
            className="border-line bg-inset flex items-center justify-between gap-3 rounded-lg border px-4 py-3"
          >
            <Label htmlFor={`sw-color-${color}`} className="capitalize">
              {color}
            </Label>
            <div className="flex items-center gap-2">
              <Switch color={color} aria-label={`${color} off`} />
              <Switch
                id={`sw-color-${color}`}
                color={color}
                defaultChecked
                aria-label={`${color} on`}
              />
            </div>
          </div>
        ))}
      </Grid>
    </Stage>
  ),
});
