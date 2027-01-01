import { FloatingLabelTextarea, Textarea } from "../index";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS = ["default", "filled", "underlined", "glass"] as const;
const SIZES = [
  { size: "sm" as const, px: "min 64px" },
  { size: "md" as const, px: "min 96px" },
  { size: "lg" as const, px: "min 144px" },
];
const SHAPES = [
  { shape: "square" as const, hint: "rounded-none" },
  { shape: "rounded" as const, hint: "rounded-md" },
];
const RESIZES = ["none", "vertical", "horizontal", "both"] as const;

const VARIANT_ROWS = [
  {
    variant: "default" as const,
    label: "Default (outline)",
    usage: "Standard bordered multi-line input with focus halo",
    placeholder: "Add release notes...",
  },
  {
    variant: "filled" as const,
    label: "Filled",
    usage: "Soft inset surface with bottom rule on focus",
    placeholder: "Write a brief summary",
  },
  {
    variant: "underlined" as const,
    label: "Underlined",
    usage: "Minimal bottom border suited for clean inline notes",
    placeholder: "Enter comment",
  },
  {
    variant: "glass" as const,
    label: "Glass",
    usage: "Translucent surface for layered or media backgrounds",
    placeholder: "Add caption",
  },
];

const meta = preview.meta({
  ...title("fields", "textarea", "Base"),
  component: Textarea,
  args: {
    placeholder: "Add release notes...",
    variant: "default",
    size: "md",
    shape: "rounded",
    resize: "vertical",
    showCount: false,
    disabled: false,
    isError: false,
    readOnly: false,
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "select", options: ["rounded", "square"] },
    resize: { control: "select", options: [...RESIZES] },
    showCount: { control: "boolean" },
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
      title="Textarea playground"
      description="Multi-line text input matching Input's surface, density, shape, error, live counter, and floating-label wrapper."
      specs={[
        "4 variants",
        "sm / md / lg",
        "resize modes",
        "FloatingLabelTextarea",
      ]}
      surface="ambient"
      height="medium"
    >
      <div className="flex w-full max-w-md flex-col gap-1.5">
        <Label htmlFor="textarea-playground">Release notes</Label>
        <Textarea id="textarea-playground" {...args} />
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
      title="Textarea variants"
      description="Structured reference comparing the four Textarea surface treatments alongside the shared floating-label wrapper."
      specs={["default", "filled", "underlined", "glass", "floating label"]}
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
                <Textarea
                  variant={row.variant}
                  rows={2}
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
                FloatingLabelTextarea
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Shared notch label wrapper lifting smoothly on focus or value
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <FloatingLabelTextarea
                label="Summary"
                rows={2}
                placeholder="Write a short summary..."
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
      subtitle="Validation, counter & floating"
      title="Textarea states"
      description="Realistic states covering empty, populated, character counter, error, read-only, disabled, and floating-label states."
      specs={["empty", "maxLength", "isError", "readOnly", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <div className="border-line bg-section divide-line flex flex-col divide-y rounded-xl border">
          {[
            {
              id: "ta-state-empty",
              label: "Project description",
              helper: "Visible in workspace overviews.",
              badge: "Empty",
              tone: "neutral" as const,
              props: { placeholder: "Describe your project...", rows: 2 },
            },
            {
              id: "ta-state-count",
              label: "Short bio",
              helper:
                "Displays a live character counter when maxLength is set.",
              badge: "Counter",
              tone: "primary" as const,
              props: {
                defaultValue: "Design systems engineer.",
                maxLength: 120,
                showCount: true,
                rows: 2,
              },
            },
            {
              id: "ta-state-error",
              label: "Rejection reason",
              helper: "Provide at least 12 characters before submitting.",
              badge: "Error",
              tone: "destructive" as const,
              isError: true,
              props: { isError: true, defaultValue: "Too short", rows: 2 },
            },
            {
              id: "ta-state-readonly",
              label: "Webhook payload",
              helper: "Read-only preview of the latest event.",
              badge: "Read-only",
              tone: "info" as const,
              props: {
                readOnly: true,
                defaultValue: "event=deployment.succeeded region=us-east-1",
                rows: 2,
              },
            },
            {
              id: "ta-state-disabled",
              label: "Audit annotation",
              helper: "Locked by workspace retention policy.",
              badge: "Disabled",
              tone: "neutral" as const,
              props: {
                disabled: true,
                defaultValue: "Archived record.",
                rows: 2,
              },
            },
          ].map((row) => (
            <div key={row.id} className="flex flex-col gap-2 px-5 py-4">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor={row.id}>{row.label}</Label>
                <Badge variant="tint" color={row.tone} size="xs">
                  {row.badge}
                </Badge>
              </div>
              <Textarea id={row.id} {...row.props} />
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
              With FloatingLabelTextarea
            </Typography>
          </div>
          {[
            {
              key: "ta-float-filled",
              badge: "Filled",
              tone: "primary" as const,
              isError: false,
              helper: "Label rests on the border notch with required marker.",
              node: (
                <FloatingLabelTextarea
                  label="Notes"
                  rows={2}
                  defaultValue="Ready for final review."
                  required
                />
              ),
            },
            {
              key: "ta-float-error",
              badge: "Error",
              tone: "destructive" as const,
              isError: true,
              helper: "Floating label adopts destructive ink on invalid state.",
              node: (
                <FloatingLabelTextarea
                  label="Feedback"
                  rows={2}
                  defaultValue="Incomplete"
                  isError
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

export const SizesShapesAndResize = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Heights, corners & resize"
      title="Textarea sizes, shapes, and resize modes"
      description="Compare proportional minimum heights, corner geometries, and native resize handles."
      specs={["sm / md / lg", "square / rounded", "resize"]}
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
                <Textarea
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
            Shapes & resize behavior
          </Typography>
          <Grid cols={2} gap="none" className="gap-5">
            {SHAPES.map(({ shape, hint }) => (
              <div key={shape} className="flex flex-col gap-2">
                <Textarea
                  shape={shape}
                  rows={2}
                  placeholder={`${shape} corners`}
                  aria-label={`${shape} corners`}
                />
                <div className="flex items-center justify-between px-0.5">
                  <Typography
                    as="span"
                    className="text-foreground font-mono text-xs font-medium"
                  >
                    shape=&apos;{shape}&apos;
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
            {RESIZES.slice(0, 2).map((resize) => (
              <div key={resize} className="flex flex-col gap-2">
                <Textarea
                  resize={resize}
                  rows={2}
                  placeholder={`resize='${resize}'`}
                  aria-label={`resize ${resize}`}
                />
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  resize=&apos;{resize}&apos;
                </Typography>
              </div>
            ))}
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});
