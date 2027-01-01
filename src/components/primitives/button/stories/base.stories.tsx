import * as React from "react";
import {
  ArrowRight,
  Bell,
  Download,
  Heart,
  Plus,
  Search,
  Settings,
  Trash2,
} from "lucide-react";

import { Button, ButtonGroup, type ButtonVariant } from "../index";
import { cn } from "#lib/cn";
import { fixtures } from "../../../../storybook/fixtures";
import preview from "#.storybook/preview";
import { Spinner } from "#components/feedback/spinner";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANT_GROUPS: ReadonlyArray<{
  group: string;
  caption: string;
  items: ReadonlyArray<{
    variant: ButtonVariant;
    label: string;
    usage: string;
    actionLabel: string;
  }>;
}> = [
  {
    group: "Hierarchy",
    caption: "Primary and supporting brand actions",
    items: [
      {
        variant: "primary",
        label: "Primary",
        usage: "Lead call to action and form confirmation",
        actionLabel: "Save changes",
      },
      {
        variant: "primary-tint",
        label: "Primary tint",
        usage: "Soft accent fill with role-matched 30% border",
        actionLabel: "Add member",
      },
      {
        variant: "primary-outline",
        label: "Primary outline",
        usage: "Framed accent action with role-matched 45% border",
        actionLabel: "View plans",
      },
      {
        variant: "secondary",
        label: "Secondary",
        usage: "Supporting action paired beside a primary trigger",
        actionLabel: "Save draft",
      },
      {
        variant: "secondary-tint",
        label: "Secondary tint",
        usage: "Muted supporting fill with role-matched 30% border",
        actionLabel: "Duplicate",
      },
      {
        variant: "secondary-outline",
        label: "Secondary outline",
        usage: "Lightly framed supporting control",
        actionLabel: "Compare",
      },
    ],
  },
  {
    group: "Neutral & Utility",
    caption: "Low-emphasis chrome, toolbars, and inline links",
    items: [
      {
        variant: "outline",
        label: "Outline",
        usage: "Standard bordered resting action for dialogs and filters",
        actionLabel: "Cancel",
      },
      {
        variant: "subtle",
        label: "Subtle",
        usage: "Inset neutral surface chip for secondary controls",
        actionLabel: "Filter view",
      },
      {
        variant: "ghost",
        label: "Ghost",
        usage: "Frameless trigger for dense toolbars and headers",
        actionLabel: "Reset",
      },
      {
        variant: "link",
        label: "Link",
        usage: "Inline underlined action matching body flow",
        actionLabel: "Learn more",
      },
    ],
  },
];

const STATUS_ROWS: ReadonlyArray<{
  label: string;
  dotClass: string;
  solid: ButtonVariant;
  tint: ButtonVariant;
  outline: ButtonVariant;
}> = [
  {
    label: "Destructive",
    dotClass: "bg-destructive",
    solid: "destructive",
    tint: "destructive-tint",
    outline: "destructive-outline",
  },
  {
    label: "Success",
    dotClass: "bg-success",
    solid: "success",
    tint: "success-tint",
    outline: "success-outline",
  },
  {
    label: "Warning",
    dotClass: "bg-warning",
    solid: "warning",
    tint: "warning-tint",
    outline: "warning-outline",
  },
  {
    label: "Info",
    dotClass: "bg-info",
    solid: "info",
    tint: "info-tint",
    outline: "info-outline",
  },
];

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const ICON_SIZES = ["icon-xs", "icon-sm", "icon-md", "icon-lg"] as const;
const ICON_CIRCLE_SIZES = [
  "icon-xs-full",
  "icon-sm-full",
  "icon-md-full",
  "icon-lg-full",
] as const;
const RADII = [
  "none",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "full",
  "default",
] as const;

const ALL_VARIANT_OPTIONS: ReadonlyArray<ButtonVariant> = [
  "primary",
  "primary-tint",
  "primary-outline",
  "secondary",
  "secondary-tint",
  "secondary-outline",
  "outline",
  "subtle",
  "ghost",
  "destructive",
  "destructive-tint",
  "destructive-outline",
  "success",
  "success-tint",
  "success-outline",
  "warning",
  "warning-tint",
  "warning-outline",
  "info",
  "info-tint",
  "info-outline",
  "link",
];

const meta = preview.meta({
  ...title("primitives", "button", "Base"),
  component: Button,
  args: {
    children: fixtures.actions.save,
    variant: "primary",
    size: "md",
    radius: "default",
    disabled: false,
    isLoading: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: [...ALL_VARIANT_OPTIONS],
    },
    size: {
      control: "select",
      options: [...SIZES, ...ICON_SIZES, ...ICON_CIRCLE_SIZES],
    },
    radius: {
      control: "select",
      options: [...RADII],
    },
    disabled: { control: "boolean" },
    isLoading: { control: "boolean" },
    asChild: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Interactive Button Playground"
      description="Core action trigger supporting semantic variants, tinted and outlined pairs, icon sizes, radius overrides, and color-retaining loading feedback."
      specs={["data-slot=button", "asChild", "isLoading"]}
      surface="ambient"
      height="medium"
    >
      <Button {...args} />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => {
    const gridStyle = {
      gridTemplateColumns: "minmax(150px, 0.9fr) minmax(220px, 1.5fr) auto",
    };

    return (
      <Stage
        category="Variants"
        subtitle="Hierarchy & utility"
        title="Core Button Variants"
        description="Structured reference separating brand hierarchy actions from neutral utility controls. Tinted and outlined buttons use soft role-matched borders across every theme."
        specs={[
          "primary + tint/outline",
          "secondary + tint/outline",
          "neutral",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
          {VARIANT_GROUPS.map(({ group, caption, items }) => (
            <div
              key={group}
              className="border-line bg-card overflow-x-auto rounded-xl border"
            >
              <div className="border-line bg-section flex flex-wrap items-baseline justify-between gap-2 border-b px-6 py-3">
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
                >
                  {group}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {caption}
                </Typography>
              </div>
              <div className="divide-line divide-y">
                {items.map(({ variant, label, usage, actionLabel }) => (
                  <Grid
                    cols="none"
                    gap="md"
                    key={variant}
                    className="hover:bg-highlight items-center px-6 py-3.5 transition-colors"
                    style={gridStyle}
                  >
                    <div className="flex flex-col gap-0.5">
                      <Typography
                        as="span"
                        className="text-foreground text-sm font-medium"
                      >
                        {label}
                      </Typography>
                      <Typography
                        as="span"
                        className="text-foreground-subtle font-mono text-xs"
                      >
                        variant=&apos;{variant}&apos;
                      </Typography>
                    </div>
                    <Typography
                      as="span"
                      className="text-foreground-muted text-xs"
                    >
                      {usage}
                    </Typography>
                    <div className="flex items-center justify-end">
                      <Button variant={variant} size="sm">
                        {actionLabel}
                      </Button>
                    </div>
                  </Grid>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Stage>
    );
  },
});

export const StatusColors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => {
    const gridStyle = {
      gridTemplateColumns: "minmax(160px, 1.2fr) repeat(3, minmax(140px, 1fr))",
    };

    return (
      <Stage
        category="Variants"
        subtitle="Semantic × style matrix"
        title="Status Buttons: Solid, Tint & Outline"
        description="Aligned side-by-side matrix for every semantic status color comparing solid fills, soft tinted surfaces with 30% role borders, and framed outline variants with 45% role borders."
        specs={[
          "solid: fill + foreground",
          "tint: subtle + ink + 30% border",
          "outline: transparent + ink + 45% border",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card mx-auto w-full max-w-4xl overflow-x-auto rounded-xl border">
          <div className="min-w-max">
            <Grid
              cols="none"
              gap="md"
              className="border-line bg-section items-center border-b px-6 py-3.5"
              style={gridStyle}
            >
              <div className="flex flex-col gap-0.5">
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
                >
                  Status Role
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  4 semantic tones
                </Typography>
              </div>
              {[
                { label: "Solid", hint: "fill + foreground" },
                { label: "Tint", hint: "subtle + 30% border" },
                { label: "Outline", hint: "transparent + 45% border" },
              ].map((col) => (
                <div key={col.label} className="flex flex-col gap-0.5">
                  <Typography
                    as="span"
                    className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
                  >
                    {col.label}
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    {col.hint}
                  </Typography>
                </div>
              ))}
            </Grid>

            <div className="divide-line divide-y">
              {STATUS_ROWS.map((row) => (
                <Grid
                  cols="none"
                  gap="md"
                  key={row.label}
                  className="hover:bg-highlight items-center px-6 py-4 transition-colors"
                  style={gridStyle}
                >
                  <div className="flex items-center gap-2.5">
                    <div
                      aria-hidden="true"
                      className={cn(
                        "size-2 shrink-0 rounded-full",
                        row.dotClass,
                      )}
                    />
                    <Typography
                      as="span"
                      className="text-foreground font-mono text-xs font-medium"
                    >
                      {row.label}
                    </Typography>
                  </div>
                  <div className="flex items-center justify-start">
                    <Button variant={row.solid} size="sm">
                      {row.label}
                    </Button>
                  </div>
                  <div className="flex items-center justify-start">
                    <Button variant={row.tint} size="sm">
                      {row.label}
                    </Button>
                  </div>
                  <div className="flex items-center justify-start">
                    <Button variant={row.outline} size="sm">
                      {row.label}
                    </Button>
                  </div>
                </Grid>
              ))}
            </div>
          </div>
        </div>
      </Stage>
    );
  },
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Sizes"
      subtitle="Density ladder"
      title="Button Sizes"
      description="Five horizontal height steps align cleanly alongside inputs, toolbars, and primary calls to action."
      specs={["xs: 28px", "sm: 32px", "md: 40px", "lg: 48px", "xl: 56px"]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-end justify-center gap-6">
        {SIZES.map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <Button size={size}>Action</Button>
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs uppercase"
            >
              {size}
            </Typography>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const Shapes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Shapes"
      subtitle="Radius tokens"
      title="Corner Radius Options"
      description="Override border radius independently of size for sharp toolbars, rounded cards, or full pill controls."
      specs={["none", "xs–xl", "full"]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-center justify-center gap-5">
        {RADII.map((radius) => (
          <div key={radius} className="flex flex-col items-center gap-2">
            <Button variant="primary-outline" radius={radius} size="sm">
              Radius
            </Button>
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs"
            >
              {radius}
            </Typography>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const IconButtonVariants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Icon Buttons"
      subtitle="Square & circular styles"
      title="Icon Button Variants"
      description="Icon-only triggers in square and circular geometry across primary, primary-tint, primary-outline, neutral outline, and ghost styles."
      specs={["primary", "primary-tint", "primary-outline", "outline", "ghost"]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-center justify-center gap-8">
        {[
          {
            variant: "primary" as const,
            label: "primary",
            icon: <Plus aria-hidden="true" className="size-4" />,
          },
          {
            variant: "primary-tint" as const,
            label: "primary-tint",
            icon: <Bell aria-hidden="true" className="size-4" />,
          },
          {
            variant: "primary-outline" as const,
            label: "primary-outline",
            icon: <Heart aria-hidden="true" className="size-4" />,
          },
          {
            variant: "outline" as const,
            label: "outline",
            icon: <Settings aria-hidden="true" className="size-4" />,
          },
          {
            variant: "ghost" as const,
            label: "ghost",
            icon: <Search aria-hidden="true" className="size-4" />,
          },
        ].map(({ variant, label, icon }) => (
          <div key={variant} className="flex flex-col items-center gap-2.5">
            <div className="flex items-center gap-2">
              <Button variant={variant} size="icon-md" aria-label={label}>
                {icon}
              </Button>
              <Button
                variant={variant}
                size="icon-md-full"
                aria-label={`${label} circle`}
              >
                {icon}
              </Button>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs"
            >
              {label}
            </Typography>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const IconButtonScales = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Icon Buttons"
      subtitle="Default primary scale"
      title="Icon Button Scales"
      description="Proportional square and circular icon buttons using the default primary variant from icon-xs (28px) to icon-lg (48px)."
      specs={[
        "icon-xs: 28px",
        "icon-sm: 32px",
        "icon-md: 40px",
        "icon-lg: 48px",
      ]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-end justify-center gap-8">
        {ICON_SIZES.map((size, index) => {
          const circleSize = ICON_CIRCLE_SIZES[index] ?? "icon-md-full";
          const iconClass =
            size === "icon-xs"
              ? "size-3.5"
              : size === "icon-sm"
                ? "size-4"
                : size === "icon-md"
                  ? "size-4"
                  : "size-5";

          return (
            <div key={size} className="flex flex-col items-center gap-2.5">
              <div className="flex items-center gap-2">
                <Button size={size} aria-label={size}>
                  <Heart aria-hidden="true" className={iconClass} />
                </Button>
                <Button size={circleSize} aria-label={circleSize}>
                  <Heart aria-hidden="true" className={iconClass} />
                </Button>
              </div>
              <Typography
                as="span"
                className="text-foreground-muted font-mono text-xs"
              >
                {size}
              </Typography>
            </div>
          );
        })}
      </div>
    </Stage>
  ),
});

function InteractiveLoadingFixture() {
  const [activeKey, setActiveKey] = React.useState<string | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const triggerLoad = (key: string) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setActiveKey(key);
    timerRef.current = setTimeout(() => {
      setActiveKey(null);
    }, 1800);
  };

  const samples: ReadonlyArray<{
    key: string;
    variant: ButtonVariant;
    idle: string;
    busy: string;
  }> = [
    { key: "primary", variant: "primary", idle: "Save", busy: "Saving..." },
    {
      key: "primary-tint",
      variant: "primary-tint",
      idle: "Apply tint",
      busy: "Applying...",
    },
    {
      key: "secondary",
      variant: "secondary",
      idle: "Draft",
      busy: "Saving...",
    },
    {
      key: "success",
      variant: "success",
      idle: "Deploy",
      busy: "Deploying...",
    },
    {
      key: "warning",
      variant: "warning",
      idle: "Retry",
      busy: "Retrying...",
    },
    {
      key: "info",
      variant: "info",
      idle: "Sync",
      busy: "Syncing...",
    },
    {
      key: "destructive",
      variant: "destructive",
      idle: "Delete",
      busy: "Deleting...",
    },
  ];

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="border-line bg-section flex flex-col gap-4 rounded-xl border p-5">
        <div className="flex flex-col gap-0.5">
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
          >
            Click any button to simulate loading
          </Typography>
          <Typography as="span" className="text-foreground-muted text-xs">
            Loading retains the button&apos;s semantic fill and border, dims
            subtle opacity (75%), and displays the spinner to the left—never
            turning grey like a disabled button.
          </Typography>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {samples.map(({ key, variant, idle, busy }) => (
            <Button
              key={key}
              variant={variant}
              size="sm"
              isLoading={activeKey === key}
              loadingText={busy}
              onClick={() => triggerLoad(key)}
            >
              {idle}
            </Button>
          ))}
        </div>
      </div>

      <div className="border-line bg-section flex flex-col gap-4 rounded-xl border p-5">
        <div className="flex flex-col gap-0.5">
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
          >
            Curated spinner variants
          </Typography>
          <Typography as="span" className="text-foreground-muted text-xs">
            Pass any Spinner variant via the spinner prop to match the async
            context while inheriting button currentColor.
          </Typography>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            isLoading
            loadingText="Saving..."
            spinner={<Spinner variant="loader" size="xs" color="current" />}
          />
          <Button
            variant="primary-tint"
            size="sm"
            isLoading
            loadingText="Indexing..."
            spinner={
              <Spinner variant="loaderCircle" size="xs" color="current" />
            }
          />
          <Button
            variant="info"
            size="sm"
            isLoading
            loadingText="Compiling..."
            spinner={
              <Spinner variant="loaderPinwheel" size="xs" color="current" />
            }
          />
          <Button
            variant="success-tint"
            size="sm"
            isLoading
            loadingText="Streaming..."
            spinner={<Spinner variant="dotWave" size="xs" color="current" />}
          />
          <Button
            variant="outline"
            size="sm"
            isLoading
            loadingText="Encoding..."
            spinner={<Spinner variant="bars" size="xs" color="current" />}
          />
          <Button
            variant="destructive"
            size="sm"
            isLoading
            loadingText="Purging..."
            spinner={<Spinner variant="dotShimmer" size="xs" color="current" />}
          />
        </div>
      </div>

      <div className="border-line bg-section flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5">
        <div className="flex flex-col gap-0.5">
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
          >
            Loading vs Disabled vs Icons
          </Typography>
          <Typography as="span" className="text-foreground-muted text-xs">
            Compare retained color while loading against neutral muted disabled
            controls and leading/trailing icon alignment.
          </Typography>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primary" size="sm">
            <Download aria-hidden="true" className="size-3.5" />
            Export
          </Button>
          <Button variant="outline" size="sm">
            Continue
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Button>
          <Button
            variant="primary"
            size="sm"
            isLoading
            loadingText="Saving..."
          />
          <Button variant="primary" size="sm" disabled>
            Disabled
          </Button>
          <Button variant="destructive-tint" size="sm" disabled>
            <Trash2 aria-hidden="true" className="size-3.5" />
            Remove
          </Button>
        </div>
      </div>
    </div>
  );
}

export const LoadingAndSpinners = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States"
      subtitle="Loading fixture & spinners"
      title="Loading States & Curated Spinners"
      description="Interactive click-to-load fixture alongside curated Spinner variants. Loading preserves each button's semantic fill and border with subtle dimming instead of turning grey."
      specs={["isLoading", "spinner", "loadingText", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <InteractiveLoadingFixture />
    </Stage>
  ),
});

export const Composite = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Grouped actions"
      title="ButtonGroup Composition"
      description="Combine related controls inside ButtonGroup for compact segmented or attached toolbars."
      specs={["ButtonGroup", "attached", "orientation"]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-center justify-center gap-8">
        <div className="flex flex-col items-center gap-2">
          <ButtonGroup>
            <Button variant="outline" size="sm">
              Day
            </Button>
            <Button variant="outline" size="sm">
              Week
            </Button>
            <Button variant="outline" size="sm">
              Month
            </Button>
          </ButtonGroup>
          <Typography
            as="span"
            className="text-foreground-muted font-mono text-xs"
          >
            Attached horizontal
          </Typography>
        </div>

        <div className="flex flex-col items-center gap-2">
          <ButtonGroup>
            <Button variant="primary" size="sm">
              {fixtures.actions.save}
            </Button>
            <Button
              variant="primary"
              size="icon-sm"
              aria-label="More save options"
            >
              <ArrowRight aria-hidden="true" className="size-3.5" />
            </Button>
          </ButtonGroup>
          <Typography
            as="span"
            className="text-foreground-muted font-mono text-xs"
          >
            Split primary action
          </Typography>
        </div>
      </div>
    </Stage>
  ),
});
