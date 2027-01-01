import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import { FloatingField } from "#components/fields/field";
import { Label } from "#components/fields/label";
import { PhoneInput } from "../index";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS = ["default", "subtle", "underlined"] as const;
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
    usage: "Standard bordered phone field with country picker divider",
    country: "US" as const,
  },
  {
    variant: "subtle" as const,
    label: "Subtle",
    usage: "Quiet section surface for dense settings panels",
    country: "GB" as const,
  },
  {
    variant: "underlined" as const,
    label: "Underlined",
    usage: "Minimal bottom rule suited for clean inline forms",
    country: "DE" as const,
  },
];

const meta = preview.meta({
  ...title("fields", "phone-input", "Base"),
  component: PhoneInput,
  args: {
    defaultCountry: "US",
    size: "md",
    shape: "rounded",
    variant: "default",
    disabled: false,
    isError: false,
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "select", options: ["rounded", "pill", "square"] },
    variant: { control: "select", options: [...VARIANTS] },
    disabled: { control: "boolean" },
    isError: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="PhoneInput playground"
      description="International phone number input with searchable country prefix selector and live formatting via libphonenumber-js."
      specs={["default / subtle / underlined", "sm / md / lg", "3 shapes"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex w-full max-w-sm flex-col gap-1.5">
        <Label htmlFor="phone-playground">Phone number</Label>
        <PhoneInput id="phone-playground" {...args} />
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
      title="PhoneInput variants"
      description="Structured reference comparing the three PhoneInput surface treatments alongside FloatingField composition."
      specs={["default", "subtle", "underlined", "FloatingField"]}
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
                <PhoneInput
                  variant={row.variant}
                  defaultCountry={row.country}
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
                with FloatingField
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Floats the label cleanly onto the outer edge above the picker
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <FloatingField
                label="Phone number"
                htmlFor="phone-var-ff"
                required
              >
                <PhoneInput
                  id="phone-var-ff"
                  defaultCountry="US"
                  defaultValue="(415) 555-0199"
                  placeholder="Phone number"
                />
              </FloatingField>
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
      title="PhoneInput states"
      description="Realistic states covering empty, formatted value, error feedback, disabled, and FloatingField error styling."
      specs={["empty", "filled", "isError", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <div className="border-line bg-section divide-line flex flex-col divide-y rounded-xl border">
          {[
            {
              id: "phone-state-empty",
              label: "Primary contact",
              helper: "Formatted automatically as you type.",
              badge: "Empty",
              tone: "neutral" as const,
              props: { defaultCountry: "US" as const },
            },
            {
              id: "phone-state-filled",
              label: "Support line",
              helper: "Includes country code selection.",
              badge: "Filled",
              tone: "primary" as const,
              props: {
                defaultCountry: "US" as const,
                defaultValue: "(415) 555-0142",
              },
            },
            {
              id: "phone-state-error",
              label: "Emergency line",
              helper: "Enter a valid phone number for the selected region.",
              badge: "Error",
              tone: "destructive" as const,
              isError: true,
              props: {
                defaultCountry: "US" as const,
                isError: true,
                defaultValue: "123",
              },
            },
            {
              id: "phone-state-disabled",
              label: "Verified line",
              helper: "Managed by your workspace administrator.",
              badge: "Disabled",
              tone: "neutral" as const,
              props: {
                defaultCountry: "US" as const,
                disabled: true,
                defaultValue: "(415) 555-0199",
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
              <PhoneInput id={row.id} {...row.props} />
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
              With FloatingField
            </Typography>
          </div>
          <div className="flex flex-col gap-2 px-5 py-4">
            <div className="flex items-center justify-end">
              <Badge variant="tint" color="destructive" size="xs">
                Error
              </Badge>
            </div>
            <FloatingField
              label="Emergency line"
              htmlFor="phone-ff-state-err"
              isInvalid
            >
              <PhoneInput
                id="phone-ff-state-err"
                isError
                defaultCountry="US"
                defaultValue="555"
                placeholder="Emergency line"
              />
            </FloatingField>
            <Typography as="span" className="text-destructive-ink text-xs">
              Floating notch label automatically tracks invalid state.
            </Typography>
          </div>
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
      title="PhoneInput sizes and shapes"
      description="Compare three proportional heights and three corner geometries aligned horizontally."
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
                <PhoneInput
                  size={size}
                  defaultCountry="US"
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
                <PhoneInput
                  shape={shape}
                  defaultCountry="US"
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
