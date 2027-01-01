import { FloatingLabelInput, Input } from "../index";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS = ["default", "filled", "underlined", "flush"] as const;
const SIZES = [
  { size: "sm" as const, px: "32px" },
  { size: "md" as const, px: "40px" },
  { size: "lg" as const, px: "48px" },
];
const SHAPES = [
  { shape: "square" as const, hint: "rounded-none" },
  { shape: "rounded" as const, hint: "rounded-md" },
  { shape: "pill" as const, hint: "rounded-full" },
];

const VARIANT_ROWS = [
  {
    variant: "default" as const,
    label: "Default (outline)",
    usage: "Standard bordered form input with focus halo",
    placeholder: "Enter workspace name",
  },
  {
    variant: "filled" as const,
    label: "Filled",
    usage: "Soft inset field with bottom rule on focus",
    placeholder: "Search settings",
  },
  {
    variant: "underlined" as const,
    label: "Underlined",
    usage: "Minimal bottom border suited for clean inline forms",
    placeholder: "Add project title",
  },
  {
    variant: "flush" as const,
    label: "Flush",
    usage: "Frameless transparent input for tables and compound wrappers",
    placeholder: "Inline editable label",
  },
];

const meta = preview.meta({
  ...title("fields", "input", "Base"),
  component: Input,
  args: {
    placeholder: "Enter workspace name",
    variant: "default",
    size: "md",
    shape: "rounded",
    disabled: false,
    isError: false,
    readOnly: false,
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "select", options: ["rounded", "pill", "square"] },
    disabled: { control: "boolean" },
    isError: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Input playground"
      description="Single-line text primitive supporting four clean surface treatments, three heights, three shapes, and standalone FloatingLabelInput."
      specs={["4 variants", "sm / md / lg", "3 shapes", "FloatingLabelInput"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex w-full max-w-sm flex-col gap-1.5">
        <Label htmlFor="input-playground">Workspace name</Label>
        <Input id="input-playground" {...args} />
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Surface treatments"
      title="Input variants"
      description="Structured reference comparing the four pure Input surface treatments alongside FloatingLabelInput. For compound inputs, wrap them in FloatingField."
      specs={["default", "filled", "underlined", "flush", "FloatingLabelInput"]}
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
            Preview
          </Typography>
        </div>

        <div className="divide-line divide-y">
          {VARIANT_ROWS.map((row) => (
            <Grid
              cols="none"
              gap="none"
              key={row.variant}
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
                  variant=&apos;{row.variant}&apos;
                </Typography>
              </div>
              <Typography
                as="span"
                className="text-foreground-muted text-xs md:col-span-4"
              >
                {row.usage}
              </Typography>
              <div className="min-w-0 md:col-span-5">
                <Input
                  variant={row.variant}
                  placeholder={row.placeholder}
                  aria-label={row.label}
                />
              </div>
            </Grid>
          ))}

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-5 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Floating label
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                FloatingLabelInput
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Standalone text field whose label lifts cleanly on focus or value
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <FloatingLabelInput
                label="Display name"
                placeholder="Sam Rivera"
              />
            </div>
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States"
      subtitle="Validation & interaction"
      title="Input states"
      description="Realistic field states covering empty placeholder, populated value, error feedback, read-only, disabled, and FloatingLabelInput states."
      specs={["empty", "filled", "isError", "readOnly", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <div className="border-line bg-section divide-line flex flex-col divide-y rounded-xl border">
          {[
            {
              id: "input-state-empty",
              label: "Workspace slug",
              helper: "Lowercase letters, numbers, and hyphens only.",
              badge: "Empty",
              tone: "neutral" as const,
              props: { placeholder: "acme-design" },
            },
            {
              id: "input-state-filled",
              label: "Project title",
              helper: "Displayed across workspace navigation.",
              badge: "Filled",
              tone: "primary" as const,
              props: { defaultValue: "Design System v2" },
            },
            {
              id: "input-state-error",
              label: "Contact email",
              helper: "Please enter a valid email address.",
              badge: "Error",
              tone: "destructive" as const,
              isError: true,
              props: { isError: true, defaultValue: "invalid@" },
            },
            {
              id: "input-state-readonly",
              label: "API endpoint",
              helper: "Copy this URL into your client environment.",
              badge: "Read-only",
              tone: "info" as const,
              props: {
                readOnly: true,
                defaultValue: "https://api.example.com/v2",
              },
            },
            {
              id: "input-state-disabled",
              label: "Organization ID",
              helper: "Managed by your workspace administrator.",
              badge: "Disabled",
              tone: "neutral" as const,
              props: { disabled: true, defaultValue: "org_948102" },
            },
          ].map((row) => (
            <div key={row.id} className="flex flex-col gap-2 px-5 py-4">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor={row.id}>{row.label}</Label>
                <Badge variant="tint" color={row.tone} size="xs">
                  {row.badge}
                </Badge>
              </div>
              <Input id={row.id} {...row.props} />
              <Typography
                as="span"
                className={cn(
                  "text-xs",
                  row.isError
                    ? "text-destructive-ink"
                    : "text-foreground-muted",
                )}
              >
                {row.helper}
              </Typography>
            </div>
          ))}
        </div>

        <div className="border-line bg-card divide-line flex flex-col divide-y rounded-xl border">
          <div className="border-line bg-section px-5 py-3">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold"
            >
              FloatingLabelInput states
            </Typography>
          </div>
          {[
            {
              key: "floating-empty",
              badge: "Empty",
              tone: "neutral" as const,
              helper: "Label rests inside until focused or populated.",
              isError: false,
              node: (
                <FloatingLabelInput
                  label="Display name"
                  placeholder="Sam Rivera"
                />
              ),
            },
            {
              key: "floating-filled",
              badge: "Filled",
              tone: "primary" as const,
              helper:
                "Label floats cleanly onto the border notch with required marker.",
              isError: false,
              node: (
                <FloatingLabelInput
                  label="Account owner"
                  defaultValue="Sam Rivera"
                  required
                />
              ),
            },
            {
              key: "floating-error",
              badge: "Error",
              tone: "destructive" as const,
              helper: "Enter a valid email address before saving.",
              isError: true,
              node: (
                <FloatingLabelInput
                  label="Contact email"
                  defaultValue="invalid@"
                  isError
                />
              ),
            },
            {
              key: "floating-disabled",
              badge: "Disabled",
              tone: "neutral" as const,
              helper: "Locked fields stay legible with muted contrast.",
              isError: false,
              node: (
                <FloatingLabelInput
                  label="Organization ID"
                  defaultValue="org_948102"
                  disabled
                />
              ),
            },
          ].map((row) => (
            <div key={row.key} className="flex flex-col gap-2 px-5 py-4">
              <div className="flex items-center justify-end">
                <Badge variant="tint" color={row.tone} size="xs">
                  {row.badge}
                </Badge>
              </div>
              {row.node}
              <Typography
                as="span"
                className={cn(
                  "text-xs",
                  row.isError
                    ? "text-destructive-ink"
                    : "text-foreground-muted",
                )}
              >
                {row.helper}
              </Typography>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  ),
});

export const SizesAndShapes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Heights & corners sub-stages"
      title="Input sizes and shapes"
      description="Compare three proportional control heights and three border-radius geometries aligned horizontally."
      specs={["sm: 32px", "md: 40px", "lg: 48px", "square / rounded / pill"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <div className="flex flex-col gap-4">
          <Typography
            as="span"
            className="text-foreground-muted text-center font-mono text-xs"
          >
            Sizes (default variant)
          </Typography>
          <Grid
            cols="none"
            gap="none"
            className="grid-cols-1 items-end gap-5 sm:grid-cols-3"
          >
            {SIZES.map(({ size, px }) => (
              <div key={size} className="flex flex-col gap-2">
                <Input
                  size={size}
                  placeholder={`Size ${size}`}
                  aria-label={`Size ${size}`}
                />
                <div className="flex items-center justify-between px-0.5">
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
          </Grid>
        </div>

        <div className="border-line border-t pt-6">
          <Typography
            as="span"
            className="text-foreground-muted mb-4 block text-center font-mono text-xs"
          >
            Shapes (md height)
          </Typography>
          <Grid
            cols="none"
            gap="none"
            className="grid-cols-1 gap-5 sm:grid-cols-3"
          >
            {SHAPES.map(({ shape, hint }) => (
              <div key={shape} className="flex flex-col gap-2">
                <Input
                  shape={shape}
                  placeholder={`${shape} corners`}
                  aria-label={`${shape} corners`}
                />
                <div className="flex items-center justify-between px-0.5">
                  <Typography
                    as="span"
                    className="text-foreground font-mono text-xs font-medium"
                  >
                    {shape}
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    {hint}
                  </Typography>
                </div>
              </div>
            ))}
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});
