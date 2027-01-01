import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import { FloatingField } from "#components/fields/field";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { SearchInput } from "../index";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const RESULTS = [
  { id: "1", title: "Button", description: "Action trigger primitive" },
  { id: "2", title: "Badge", description: "Status and category chip" },
  { id: "3", title: "Card", description: "Structured surface container" },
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
    usage: "Standard bordered search combobox with focus halo",
  },
  {
    variant: "filled" as const,
    label: "Filled",
    usage: "Soft inset bar suited for headers and filter toolbars",
  },
  {
    variant: "ghost" as const,
    label: "Ghost (underline)",
    usage: "Minimal bottom rule for inline command or table search",
  },
];

const meta = preview.meta({
  ...title("fields", "search-input", "Base"),
  component: SearchInput,
  args: {
    placeholder: "Search components...",
    variant: "default",
    size: "md",
    shape: "rounded",
    enableShortcut: false,
    results: RESULTS,
    suggestions: ["Button", "Badge", "Card"],
  },
  argTypes: {
    variant: { control: "select", options: ["default", "filled", "ghost"] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "select", options: ["rounded", "pill", "sharp"] },
    behavior: { control: "select", options: ["floating", "inline"] },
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
      title="SearchInput playground"
      description="Autocomplete search combobox with Tab ghost suffix, history mode, typo suggestions, shortcut hint, and floating/inline dropdowns."
      specs={["ghost Tab", "history", "floating / inline"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex w-full max-w-md flex-col gap-1.5">
        <Label htmlFor="search-playground">Search workspace</Label>
        <SearchInput id="search-playground" {...args} />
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
      title="SearchInput variants"
      description="Structured reference comparing default, filled, and ghost treatments alongside FloatingField wrapping."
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
                <SearchInput
                  variant={row.variant}
                  enableShortcut={false}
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
              Shared notch wrapper positioned cleanly on the outer container
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <FloatingField label="Search docs" htmlFor="search-var-ff">
                <SearchInput
                  id="search-var-ff"
                  enableShortcut={false}
                  defaultValue="Typography"
                  placeholder="Search docs"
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
      title="SearchInput states"
      description="Inspect shortcut badge, loading spinner, typo suggestion, error, disabled, and floating-label states."
      specs={["shortcut", "isLoading", "isError", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-section divide-line mx-auto flex w-full max-w-2xl flex-col divide-y rounded-xl border">
        {[
          {
            id: "search-state-shortcut",
            label: "Global search",
            helper: "Displays the keyboard shortcut hint while empty.",
            badge: "Shortcut",
            tone: "primary" as const,
            isError: false,
            props: { enableShortcut: true, placeholder: "Jump to anything..." },
          },
          {
            id: "search-state-loading",
            label: "Async lookup",
            helper: "Spinner communicates active remote query.",
            badge: "Loading",
            tone: "info" as const,
            isError: false,
            props: { isLoading: true, enableShortcut: false },
          },
          {
            id: "search-state-error",
            label: "Query syntax",
            helper: "Unclosed quotes in filter expression.",
            badge: "Error",
            tone: "destructive" as const,
            isError: true,
            props: {
              isError: true,
              enableShortcut: false,
              defaultValue: 'tag:"unclosed',
            },
          },
          {
            id: "search-state-disabled",
            label: "Index offline",
            helper: "Search is temporarily unavailable during reindex.",
            badge: "Disabled",
            tone: "neutral" as const,
            isError: false,
            props: { disabled: true, enableShortcut: false },
          },
        ].map((row) => (
          <div key={row.id} className="flex flex-col gap-2 px-5 py-4">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor={row.id}>{row.label}</Label>
              <Badge variant="tint" color={row.tone} size="xs">
                {row.badge}
              </Badge>
            </div>
            <SearchInput id={row.id} {...row.props} />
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
      title="SearchInput sizes and shapes"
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
                <SearchInput
                  size={size}
                  enableShortcut={false}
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
                <SearchInput
                  shape={shape}
                  enableShortcut={false}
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
