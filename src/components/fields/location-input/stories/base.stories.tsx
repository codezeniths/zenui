import { LocationInput, type LocationOption } from "../index";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import { FloatingField } from "#components/fields/field";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const STATIC_LOCATIONS: LocationOption[] = [
  {
    id: "sf",
    label: "San Francisco, California, United States",
    city: "San Francisco",
    state: "California",
    country: "United States",
    countryCode: "US",
  },
  {
    id: "ldn",
    label: "London, United Kingdom",
    city: "London",
    country: "United Kingdom",
    countryCode: "GB",
  },
  {
    id: "tyo",
    label: "Tokyo, Japan",
    city: "Tokyo",
    country: "Japan",
    countryCode: "JP",
  },
];

const SIZES = [
  { size: "sm" as const, px: "32px" },
  { size: "md" as const, px: "40px" },
  { size: "lg" as const, px: "48px" },
];
const SHAPES = [
  { shape: "sharp" as const, hint: "rounded-none" },
  { shape: "rounded" as const, hint: "rounded-lg" },
  { shape: "pill" as const, hint: "rounded-full" },
];

const VARIANT_ROWS = [
  {
    variant: "default" as const,
    label: "Default (outline)",
    usage: "Standard bordered location combobox with focus halo",
  },
  {
    variant: "filled" as const,
    label: "Filled",
    usage: "Soft inset field suited for compact filter bars",
  },
  {
    variant: "ghost" as const,
    label: "Ghost (underline)",
    usage: "Minimal bottom rule for inline address rows",
  },
];

const meta = preview.meta({
  ...title("fields", "location-input", "Base"),
  component: LocationInput,
  args: {
    options: STATIC_LOCATIONS,
    placeholder: "Search city...",
    variant: "default",
    size: "md",
    shape: "rounded",
    disabled: false,
    isError: false,
  },
  argTypes: {
    variant: { control: "select", options: ["default", "filled", "ghost"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "select", options: ["rounded", "pill", "sharp"] },
    isLoading: { control: "boolean" },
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
      title="LocationInput playground"
      description="Accessible geocoder combobox using offline static fixtures in Storybook with pluggable async fetcher support."
      specs={["default / filled / ghost", "sm / md / lg", "static options"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex w-full max-w-sm flex-col gap-1.5">
        <Label htmlFor="loc-playground">Office city</Label>
        <LocationInput id="loc-playground" {...args} />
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
      title="LocationInput variants"
      description="Structured reference comparing default, filled, and ghost treatments alongside FloatingField composition."
      specs={["default", "filled", "ghost", "FloatingField"]}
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
                <LocationInput
                  variant={row.variant}
                  options={STATIC_LOCATIONS}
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
              Shared notch wrapper aligned above the pin icon and input
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <FloatingField
                label="Office location"
                htmlFor="loc-var-ff"
                required
              >
                <LocationInput
                  id="loc-var-ff"
                  options={STATIC_LOCATIONS}
                  defaultValue="San Francisco, California, United States"
                  placeholder="Office location"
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
      subtitle="Validation & async states"
      title="LocationInput states"
      description="Inspect empty, populated selection, loading indicator, validation error, and disabled states."
      specs={["empty", "filled", "isLoading", "isError", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-section divide-line mx-auto flex w-full max-w-2xl flex-col divide-y rounded-xl border">
        {[
          {
            id: "loc-state-empty",
            label: "Headquarters",
            helper: "Search by city or country name.",
            badge: "Empty",
            tone: "neutral" as const,
            isError: false,
            props: { options: STATIC_LOCATIONS },
          },
          {
            id: "loc-state-filled",
            label: "Billing city",
            helper: "Includes clear button when populated.",
            badge: "Filled",
            tone: "primary" as const,
            isError: false,
            props: {
              options: STATIC_LOCATIONS,
              defaultValue: STATIC_LOCATIONS[1],
            },
          },
          {
            id: "loc-state-loading",
            label: "Remote region",
            helper: "Shows spinner while fetching suggestions.",
            badge: "Loading",
            tone: "info" as const,
            isError: false,
            props: { isLoading: true, options: [] },
          },
          {
            id: "loc-state-error",
            label: "Required region",
            helper: "Select a valid city before saving.",
            badge: "Error",
            tone: "destructive" as const,
            isError: true,
            props: { isError: true, options: [] },
          },
          {
            id: "loc-state-disabled",
            label: "Locked region",
            helper: "Controlled by organization billing settings.",
            badge: "Disabled",
            tone: "neutral" as const,
            isError: false,
            props: { disabled: true, options: [] },
          },
        ].map((row) => (
          <div key={row.id} className="flex flex-col gap-2 px-5 py-4">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor={row.id}>{row.label}</Label>
              <Badge variant="tint" color={row.tone} size="xs">
                {row.badge}
              </Badge>
            </div>
            <LocationInput id={row.id} {...row.props} />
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
      title="LocationInput sizes and shapes"
      description="Compare three proportional heights and three corner geometries aligned horizontally."
      specs={["sm: 32px", "md: 40px", "lg: 48px", "sharp / rounded / pill"]}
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
                <LocationInput
                  size={size}
                  options={STATIC_LOCATIONS}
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
                <LocationInput
                  shape={shape}
                  options={STATIC_LOCATIONS}
                  placeholder={shape}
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
