import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS = [
  {
    variant: "default" as const,
    label: "Default (outline)",
    usage: "Standard bordered trigger for forms and dialogs",
  },
  {
    variant: "subtle" as const,
    label: "Subtle",
    usage: "Inset surface suited for filter toolbars and sidebars",
  },
  {
    variant: "ghost" as const,
    label: "Ghost",
    usage: "Frameless trigger for dense tables and inline headers",
  },
];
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

const meta = preview.meta({
  ...title("controls", "select", "Base"),
  component: Select,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Select playground"
      description="Accessible dropdown built on Radix UI Select with grouped items, separators, surface variants, heights, shapes, and error states."
      specs={["3 variants", "sm / md / lg", "3 shapes", "SelectGroup"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex w-full max-w-xs flex-col gap-1.5">
        <Label htmlFor="select-playground">Theme mode</Label>
        <Select defaultValue="system">
          <SelectTrigger id="select-playground" aria-label="Theme mode">
            <SelectValue placeholder="Choose mode" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Appearance</SelectLabel>
              <SelectItem value="light">Light</SelectItem>
              <SelectItem value="dark">Dark</SelectItem>
              <SelectSeparator />
              <SelectItem value="system">System</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Trigger treatments"
      title="Select variants"
      description="Structured reference comparing default, subtle, and ghost SelectTrigger treatments."
      specs={["default", "subtle", "ghost"]}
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
          {VARIANTS.map((row) => (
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
                <Select defaultValue="editor">
                  <SelectTrigger variant={row.variant} aria-label={row.label}>
                    <SelectValue placeholder="Choose role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="owner">Owner</SelectItem>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="viewer">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Grid>
          ))}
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
      title="Select states"
      description="Realistic field rows illustrating placeholder, populated, grouped menu, error, and disabled states."
      specs={["empty", "selected", "isError", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-section divide-line mx-auto flex w-full max-w-2xl flex-col divide-y rounded-xl border">
        {[
          {
            id: "sel-st-empty",
            label: "Deployment region",
            helper: "Pick the closest primary region.",
            badge: "Empty",
            tone: "neutral" as const,
            isError: false,
            node: (
              <Select>
                <SelectTrigger id="sel-st-empty">
                  <SelectValue placeholder="Select a region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Americas</SelectLabel>
                    <SelectItem value="us-east">US East</SelectItem>
                    <SelectItem value="us-west">US West</SelectItem>
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>Europe</SelectLabel>
                    <SelectItem value="eu-west">EU West</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            ),
          },
          {
            id: "sel-st-filled",
            label: "Workspace role",
            helper: "Controls editing and invite permissions.",
            badge: "Selected",
            tone: "primary" as const,
            isError: false,
            node: (
              <Select defaultValue="editor">
                <SelectTrigger id="sel-st-filled">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="editor">Editor</SelectItem>
                  <SelectItem value="viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            ),
          },
          {
            id: "sel-st-error",
            label: "Billing currency",
            helper: "Choose a currency before continuing.",
            badge: "Error",
            tone: "destructive" as const,
            isError: true,
            node: (
              <Select>
                <SelectTrigger id="sel-st-error" isError>
                  <SelectValue placeholder="Required field" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD</SelectItem>
                  <SelectItem value="eur">EUR</SelectItem>
                </SelectContent>
              </Select>
            ),
          },
          {
            id: "sel-st-disabled",
            label: "Compliance tier",
            helper: "Managed by your organization contract.",
            badge: "Disabled",
            tone: "neutral" as const,
            isError: false,
            node: (
              <Select disabled defaultValue="soc2">
                <SelectTrigger id="sel-st-disabled">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="soc2">SOC 2 Type II</SelectItem>
                </SelectContent>
              </Select>
            ),
          },
        ].map((row) => (
          <div key={row.id} className="flex flex-col gap-2 px-5 py-4">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor={row.id}>{row.label}</Label>
              <Badge variant="tint" color={row.tone} size="xs">
                {row.badge}
              </Badge>
            </div>
            {row.node}
            <Typography
              as="span"
              className={cn(
                "text-xs",
                row.isError ? "text-destructive-ink" : "text-foreground-muted",
              )}
            >
              {row.helper}
            </Typography>
          </div>
        ))}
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
      title="Select sizes and shapes"
      description="Compare three proportional trigger heights and three corner geometries aligned horizontally."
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
                <Select>
                  <SelectTrigger size={size} aria-label={`Size ${size}`}>
                    <SelectValue placeholder={`Size ${size}`} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="a">Option A</SelectItem>
                    <SelectItem value="b">Option B</SelectItem>
                  </SelectContent>
                </Select>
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
                <Select>
                  <SelectTrigger shape={shape} aria-label={`Shape ${shape}`}>
                    <SelectValue placeholder={shape} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="a">Option A</SelectItem>
                  </SelectContent>
                </Select>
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
