import { Checkbox, CheckboxCard, type CheckboxVariant } from "../index";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const SIZES = [
  { size: "sm" as const, px: "14px" },
  { size: "md" as const, px: "16px" },
  { size: "lg" as const, px: "20px" },
];

const VARIANT_OPTIONS: ReadonlyArray<CheckboxVariant> = [
  "solid",
  "tint",
  "secondary",
  "secondary-tint",
  "success",
  "success-tint",
  "warning",
  "warning-tint",
  "info",
  "info-tint",
  "destructive",
  "destructive-tint",
  "rose",
  "rose-tint",
  "orange",
  "orange-tint",
  "amber",
  "amber-tint",
  "gold",
  "gold-tint",
  "olive",
  "olive-tint",
  "emerald",
  "emerald-tint",
  "teal",
  "teal-tint",
  "cyan",
  "cyan-tint",
  "indigo",
  "indigo-tint",
  "violet",
  "violet-tint",
  "fuchsia",
  "fuchsia-tint",
];

const COLOR_GROUPS: ReadonlyArray<{
  group: string;
  caption: string;
  rows: ReadonlyArray<{
    name: string;
    dotClass: string;
    solid: CheckboxVariant;
    tint: CheckboxVariant;
  }>;
}> = [
  {
    group: "Brand",
    caption: "Primary and supporting hierarchy roles",
    rows: [
      {
        name: "Primary",
        dotClass: "bg-primary",
        solid: "solid",
        tint: "tint",
      },
      {
        name: "Secondary",
        dotClass: "bg-secondary-ink",
        solid: "secondary",
        tint: "secondary-tint",
      },
    ],
  },
  {
    group: "Status",
    caption: "Semantic confirmation, alert, and error roles",
    rows: [
      {
        name: "Success",
        dotClass: "bg-success",
        solid: "success",
        tint: "success-tint",
      },
      {
        name: "Warning",
        dotClass: "bg-warning",
        solid: "warning",
        tint: "warning-tint",
      },
      {
        name: "Info",
        dotClass: "bg-info",
        solid: "info",
        tint: "info-tint",
      },
      {
        name: "Destructive",
        dotClass: "bg-destructive",
        solid: "destructive",
        tint: "destructive-tint",
      },
    ],
  },
  {
    group: "Accent Hues",
    caption: "Categorical roles for tags, filters, and workspaces",
    rows: [
      { name: "Rose", dotClass: "bg-rose", solid: "rose", tint: "rose-tint" },
      {
        name: "Orange",
        dotClass: "bg-orange",
        solid: "orange",
        tint: "orange-tint",
      },
      {
        name: "Amber",
        dotClass: "bg-amber",
        solid: "amber",
        tint: "amber-tint",
      },
      { name: "Gold", dotClass: "bg-gold", solid: "gold", tint: "gold-tint" },
      {
        name: "Olive",
        dotClass: "bg-olive",
        solid: "olive",
        tint: "olive-tint",
      },
      {
        name: "Emerald",
        dotClass: "bg-emerald",
        solid: "emerald",
        tint: "emerald-tint",
      },
      { name: "Teal", dotClass: "bg-teal", solid: "teal", tint: "teal-tint" },
      { name: "Cyan", dotClass: "bg-cyan", solid: "cyan", tint: "cyan-tint" },
      {
        name: "Indigo",
        dotClass: "bg-indigo",
        solid: "indigo",
        tint: "indigo-tint",
      },
      {
        name: "Violet",
        dotClass: "bg-violet",
        solid: "violet",
        tint: "violet-tint",
      },
      {
        name: "Fuchsia",
        dotClass: "bg-fuchsia",
        solid: "fuchsia",
        tint: "fuchsia-tint",
      },
    ],
  },
];

const meta = preview.meta({
  ...title("controls", "checkbox", "Base"),
  component: Checkbox,
  args: {
    size: "md",
    shape: "minimal",
    variant: "solid",
    disabled: false,
    isError: false,
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "radio", options: ["minimal", "circle"] },
    variant: { control: "select", options: [...VARIANT_OPTIONS] },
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
      title="Checkbox playground"
      description="Accessible boolean selection control built on Radix UI Checkbox with solid/tint styles, square and circular geometry, and 17 chromatic roles."
      specs={["minimal / circle", "sm / md / lg", "solid / tint", "17 roles"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex items-start gap-3">
        <div className="pt-0.5">
          <Checkbox id="cb-playground" {...args} defaultChecked />
        </div>
        <div className="flex flex-col gap-0.5">
          <Label htmlFor="cb-playground">Enable notifications</Label>
          <Typography as="span" className="text-foreground-muted text-xs">
            Receive real-time workspace updates and deployment alerts.
          </Typography>
        </div>
      </div>
    </Stage>
  ),
});

export const PrimaryVariants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Default primary styles"
      title="Primary solid and tint variants"
      description="Compare default solid fills and soft tinted surfaces with role-matched borders across both square and circular shapes."
      specs={["solid", "tint", "square (minimal)", "circle"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Grid
        cols={2}
        gap="md"
        className="border-line bg-section mx-auto max-w-3xl rounded-xl border p-5"
      >
        {[
          {
            id: "cb-pri-sq-solid",
            shape: "minimal" as const,
            variant: "solid" as const,
            title: "Square solid",
            description: "High-emphasis primary fill for default forms.",
            hint: "shape='minimal' · variant='solid'",
          },
          {
            id: "cb-pri-sq-tint",
            shape: "minimal" as const,
            variant: "tint" as const,
            title: "Square tint",
            description: "Soft tinted surface with primary ink and 45% border.",
            hint: "shape='minimal' · variant='tint'",
          },
          {
            id: "cb-pri-ci-solid",
            shape: "circle" as const,
            variant: "solid" as const,
            title: "Circle solid",
            description: "Rounded checklist style with full primary fill.",
            hint: "shape='circle' · variant='solid'",
          },
          {
            id: "cb-pri-ci-tint",
            shape: "circle" as const,
            variant: "tint" as const,
            title: "Circle tint",
            description: "Subtle circular tick suited for calm task lists.",
            hint: "shape='circle' · variant='tint'",
          },
        ].map((item) => (
          <div
            key={item.id}
            className="border-line bg-card flex items-start gap-3 rounded-xl border p-4"
          >
            <div className="pt-0.5">
              <Checkbox
                id={item.id}
                shape={item.shape}
                variant={item.variant}
                defaultChecked
              />
            </div>
            <div className="flex min-w-0 flex-col gap-1">
              <Label htmlFor={item.id}>{item.title}</Label>
              <Typography as="span" className="text-foreground-muted text-xs">
                {item.description}
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                {item.hint}
              </Typography>
            </div>
          </div>
        ))}
      </Grid>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Square & circle sub-stages"
      title="Checkbox sizes"
      description="Three proportional steps displayed separately for square (minimal) and circular shapes."
      specs={["sm: 14px", "md: 16px", "lg: 20px"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
        <div className="flex flex-col gap-4">
          <Typography
            as="span"
            className="text-foreground-muted text-center font-mono text-xs"
          >
            Square sizes (minimal)
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-10">
            {SIZES.map(({ size, px }) => (
              <div key={size} className="flex items-center gap-2.5">
                <Checkbox
                  id={`cb-sq-${size}`}
                  size={size}
                  shape="minimal"
                  defaultChecked
                />
                <div className="flex flex-col">
                  <Label
                    htmlFor={`cb-sq-${size}`}
                    className="font-mono text-xs"
                  >
                    {size}
                  </Label>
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
        </div>

        <div className="border-line border-t pt-6">
          <Typography
            as="span"
            className="text-foreground-muted mb-4 block text-center font-mono text-xs"
          >
            Circle sizes (round)
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-10">
            {SIZES.map(({ size, px }) => (
              <div key={size} className="flex items-center gap-2.5">
                <Checkbox
                  id={`cb-ci-${size}`}
                  size={size}
                  shape="circle"
                  defaultChecked
                />
                <div className="flex flex-col">
                  <Label
                    htmlFor={`cb-ci-${size}`}
                    className="font-mono text-xs"
                  >
                    {size}
                  </Label>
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
      subtitle="Interactive & validation feedback"
      title="Checkbox states"
      description="Realistic preference rows illustrating unchecked, checked, indeterminate, validation error, and disabled states."
      specs={["unchecked", "checked", "indeterminate", "isError", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-section divide-line mx-auto flex w-full max-w-2xl flex-col divide-y rounded-xl border">
        {[
          {
            id: "cb-state-unchecked",
            title: "Enable weekly digest",
            description: "Send a summary of workspace metrics every Monday.",
            badge: "Unchecked",
            badgeTone: "neutral" as const,
            props: {},
          },
          {
            id: "cb-state-checked",
            title: "Sync preferences across devices",
            description: "Keep theme, density, and pinned views in sync.",
            badge: "Checked",
            badgeTone: "primary" as const,
            props: { defaultChecked: true },
          },
          {
            id: "cb-state-indeterminate",
            title: "Select all notification channels",
            description: "2 of 4 channels are currently enabled.",
            badge: "Indeterminate",
            badgeTone: "info" as const,
            props: { checked: "indeterminate" as const },
          },
          {
            id: "cb-state-error",
            title: "Accept terms of service",
            description: "Please acknowledge the policy before continuing.",
            badge: "Error",
            badgeTone: "destructive" as const,
            isError: true,
            props: { isError: true },
          },
          {
            id: "cb-state-disabled-off",
            title: "Hardware security key required",
            description: "Managed by your organization security policy.",
            badge: "Disabled",
            badgeTone: "neutral" as const,
            props: { disabled: true },
          },
          {
            id: "cb-state-disabled-on",
            title: "Immutable audit logging",
            description:
              "Required for SOC 2 compliance and cannot be turned off.",
            badge: "Locked",
            badgeTone: "neutral" as const,
            props: { disabled: true, defaultChecked: true },
          },
        ].map((row) => (
          <div
            key={row.id}
            className="flex items-start justify-between gap-4 px-5 py-3.5"
          >
            <div className="flex min-w-0 items-start gap-3">
              <div className="pt-0.5">
                <Checkbox id={row.id} {...row.props} />
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <Label htmlFor={row.id}>{row.title}</Label>
                <Typography
                  as="span"
                  className={cn(
                    "text-xs",
                    row.isError
                      ? "text-destructive-ink"
                      : "text-foreground-muted",
                  )}
                >
                  {row.description}
                </Typography>
              </div>
            </div>
            <Badge
              variant="tint"
              color={row.badgeTone}
              size="xs"
              className="shrink-0"
            >
              {row.badge}
            </Badge>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const ColorMatrix = meta.story({
  parameters: { controls: { disable: true } },
  render: () => {
    const gridStyle = {
      gridTemplateColumns: "minmax(160px, 1.3fr) repeat(4, minmax(96px, 1fr))",
    };

    return (
      <Stage
        category="Colors"
        subtitle="Full palette × shape matrix"
        title="Checkbox color tokens: Solid & Tint"
        description="Every brand, status, and categorical accent hue across square and circular geometry for both solid fills and soft tinted surfaces."
        specs={["2 brand", "4 status", "11 accent hues", "solid + tint"]}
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
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-semibold"
              >
                Color Role
              </Typography>
              {[
                "Solid square",
                "Solid circle",
                "Tint square",
                "Tint circle",
              ].map((heading) => (
                <Typography
                  key={heading}
                  as="span"
                  className="text-foreground text-center font-mono text-xs font-semibold"
                >
                  {heading}
                </Typography>
              ))}
            </Grid>

            {COLOR_GROUPS.map(({ group, caption, rows }) => (
              <div key={group}>
                <div className="border-line bg-section flex flex-wrap items-baseline justify-between gap-2 border-y px-6 py-2.5">
                  <Typography
                    as="span"
                    className="text-foreground text-xs font-semibold"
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
                  {rows.map((row) => (
                    <Grid
                      cols="none"
                      gap="md"
                      key={row.name}
                      className="hover:bg-highlight items-center px-6 py-3 transition-colors"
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
                          {row.name}
                        </Typography>
                      </div>
                      <div className="flex justify-center">
                        <Checkbox
                          variant={row.solid}
                          shape="minimal"
                          defaultChecked
                          aria-label={`${row.name} solid square`}
                        />
                      </div>
                      <div className="flex justify-center">
                        <Checkbox
                          variant={row.solid}
                          shape="circle"
                          defaultChecked
                          aria-label={`${row.name} solid circle`}
                        />
                      </div>
                      <div className="flex justify-center">
                        <Checkbox
                          variant={row.tint}
                          shape="minimal"
                          defaultChecked
                          aria-label={`${row.name} tint square`}
                        />
                      </div>
                      <div className="flex justify-center">
                        <Checkbox
                          variant={row.tint}
                          shape="circle"
                          defaultChecked
                          aria-label={`${row.name} tint circle`}
                        />
                      </div>
                    </Grid>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Stage>
    );
  },
});

export const CheckboxCards = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Built on Card primitive"
      title="Selectable checkbox cards (solid & tint)"
      description="Clean selectable cards composed directly with CardHeader, CardAction, and CardFooter. Checked borders and subtle washes match the checkbox role."
      specs={["Card primitive", "solid + tint", "role-matched border"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="lg"
        className="mx-auto max-w-4xl grid-cols-1 md:grid-cols-2"
      >
        <CheckboxCard
          variant="solid"
          defaultChecked
          title="Pro workspace"
          description="Unlimited projects and shared design libraries."
          badge={
            <Badge variant="tint" color="primary" size="xs">
              Solid
            </Badge>
          }
          footer={
            <div className="flex w-full items-center justify-between text-xs">
              <Typography as="span" className="text-foreground-muted">
                Per seat, monthly
              </Typography>
              <Typography
                as="span"
                className="text-foreground font-mono font-medium"
              >
                $18 / mo
              </Typography>
            </div>
          }
        />

        <CheckboxCard
          variant="tint"
          shape="circle"
          defaultChecked
          title="Team notifications"
          description="Weekly digests, Slack routing, and alert rules."
          badge={
            <Badge variant="tint" color="primary" size="xs">
              Tint
            </Badge>
          }
          footer={
            <div className="flex w-full items-center justify-between text-xs">
              <Typography as="span" className="text-foreground-muted">
                Included with plan
              </Typography>
              <Typography
                as="span"
                className="text-foreground font-mono font-medium"
              >
                Free
              </Typography>
            </div>
          }
        />

        <CheckboxCard
          variant="success-tint"
          defaultChecked
          title="Security scans"
          description="Dependency checks and secret alerts on every PR."
          badge={
            <Badge variant="tint" color="success" size="xs">
              Success tint
            </Badge>
          }
        />

        <CheckboxCard
          variant="destructive-tint"
          shape="circle"
          title="Auto-purge logs"
          description="Delete expired preview logs automatically after 30 days."
          badge={
            <Badge variant="tint" color="destructive" size="xs">
              Destructive tint
            </Badge>
          }
        />
      </Grid>
    </Stage>
  ),
});
