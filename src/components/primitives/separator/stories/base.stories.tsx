import { Separator, type SeparatorVariant } from "../index";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

const VARIANTS: ReadonlyArray<{ variant: SeparatorVariant; hint: string }> = [
  { variant: "subtle", hint: "Quiet hairline (60% opacity)" },
  { variant: "default", hint: "Standard line token" },
  { variant: "strong", hint: "High-contrast control rule" },
  { variant: "gradient", hint: "Fading edge-to-edge rule" },
  { variant: "dashed", hint: "Dashed section guide" },
];

const meta = preview.meta({
  ...title("primitives", "separator", "Base"),
  component: Separator,
  args: {
    orientation: "horizontal",
    variant: "default",
    decorative: true,
  },
  argTypes: {
    orientation: {
      control: "radio",
      options: ["horizontal", "vertical"],
    },
    variant: {
      control: "select",
      options: VARIANTS.map((v) => v.variant),
    },
    decorative: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => {
    const isVertical = args.orientation === "vertical";
    const variant = args.variant ?? "default";

    return (
      <Stage
        category="Interactive"
        subtitle="Base preview"
        title="Separator playground"
        description="Semantic rule divider built on Radix UI Separator supporting horizontal and vertical orientations and five stroke treatments."
        specs={[
          `orientation='${args.orientation ?? "horizontal"}'`,
          `variant='${variant}'`,
        ]}
        surface="ambient"
        height="medium"
      >
        {isVertical ? (
          <div className="flex items-center justify-center gap-6">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Overview
            </Typography>
            <Separator
              orientation="vertical"
              variant={variant}
              decorative={args.decorative}
              className="h-5"
            />
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Analytics
            </Typography>
            <Separator
              orientation="vertical"
              variant={variant}
              decorative={args.decorative}
              className="h-5"
            />
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Settings
            </Typography>
          </div>
        ) : (
          <div className="flex w-full max-w-md flex-col gap-4">
            <Typography
              as="span"
              className="text-foreground text-sm font-semibold"
            >
              Module A: Ingestion Gate
            </Typography>
            <Separator
              orientation="horizontal"
              variant={variant}
              decorative={args.decorative}
            />
            <Typography
              as="span"
              className="text-foreground text-sm font-semibold"
            >
              Module B: Vector Index
            </Typography>
            <Separator
              orientation="horizontal"
              variant={variant}
              decorative={args.decorative}
            />
            <Typography
              as="span"
              className="text-foreground text-sm font-semibold"
            >
              Module C: Inference Lane
            </Typography>
          </div>
        )}
      </Stage>
    );
  },
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Stroke hierarchy"
      title="Separator rule variants"
      description="Five stroke styles cover quiet list rules, standard dividers, high-contrast splits, smooth fading gradients, and dashed guides."
      specs={["subtle", "default", "strong", "gradient", "dashed"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
        {VARIANTS.map(({ variant, hint }) => (
          <div key={variant} className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <Typography
                  as="span"
                  className="text-foreground text-xs font-medium capitalize"
                >
                  {variant}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle text-xs"
                >
                  {hint}
                </Typography>
              </div>
              <Typography
                as="span"
                className="text-foreground-muted font-mono text-xs"
              >
                variant=&apos;{variant}&apos;
              </Typography>
            </div>
            <Separator variant={variant} />
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const Orientations = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Orientations"
      subtitle="Horizontal & vertical sub-stages"
      title="Horizontal and vertical dividers"
      description="Horizontal rules separate stacked sections; vertical rules delineate adjacent navigation items, metrics, and toolbar controls."
      specs={["orientation='horizontal'", "orientation='vertical'"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Typography
            as="span"
            className="text-foreground-muted text-center font-mono text-xs"
          >
            Horizontal dividers (stacked sections)
          </Typography>
          <div className="border-line bg-section flex flex-col gap-4 rounded-xl border p-5">
            <div className="flex flex-col gap-1">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                General workspace
              </Typography>
              <Typography as="span" className="text-foreground-muted text-xs">
                Default name, region, and display density.
              </Typography>
            </div>
            <Separator />
            <div className="flex flex-col gap-1">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Access policies
              </Typography>
              <Typography as="span" className="text-foreground-muted text-xs">
                Session lifetimes and single sign-on requirements.
              </Typography>
            </div>
            <Separator variant="gradient" />
            <div className="flex flex-col gap-1">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Webhook endpoints
              </Typography>
              <Typography as="span" className="text-foreground-muted text-xs">
                Delivery targets for real-time workspace events.
              </Typography>
            </div>
          </div>
        </div>

        <div className="border-line border-t pt-6">
          <Typography
            as="span"
            className="text-foreground-muted mb-3 block text-center font-mono text-xs"
          >
            Vertical dividers (inline navigation &amp; gradient)
          </Typography>
          <div className="flex flex-col items-center gap-4">
            <div className="border-line bg-section flex flex-wrap items-center justify-center gap-5 rounded-xl border px-6 py-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Dashboard
              </Typography>
              <Separator orientation="vertical" className="h-4" />
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Analytics
              </Typography>
              <Separator
                orientation="vertical"
                variant="gradient"
                className="h-5"
              />
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Deployments
              </Typography>
              <Separator
                orientation="vertical"
                variant="dashed"
                className="h-4"
              />
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Settings
              </Typography>
            </div>
          </div>
        </div>
      </div>
    </Stage>
  ),
});

export const LabelsAndBadges = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Dual-rule centered content"
      title="Centered text and badge dividers"
      description="Passing label or children automatically splits horizontal separators into balanced dual rules across default, gradient, and dashed styles."
      specs={["label", "Badge", "variant='gradient'", "variant='dashed'"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col gap-8">
        <div className="flex flex-col gap-2">
          <Typography
            as="span"
            className="text-foreground-subtle font-mono text-xs"
          >
            Default text divider
          </Typography>
          <Separator label="Or continue with" />
        </div>

        <div className="flex flex-col gap-2">
          <Typography
            as="span"
            className="text-foreground-subtle font-mono text-xs"
          >
            Gradient text divider
          </Typography>
          <Separator variant="gradient" label="Section overview" />
        </div>

        <div className="flex flex-col gap-2">
          <Typography
            as="span"
            className="text-foreground-subtle font-mono text-xs"
          >
            Dashed text divider
          </Typography>
          <Separator variant="dashed" label="End of session logs" />
        </div>

        <div className="flex flex-col gap-2">
          <Typography
            as="span"
            className="text-foreground-subtle font-mono text-xs"
          >
            Badge divider (tint)
          </Typography>
          <Separator>
            <Badge variant="tint" color="primary" size="xs">
              New release
            </Badge>
          </Separator>
        </div>

        <div className="flex flex-col gap-2">
          <Typography
            as="span"
            className="text-foreground-subtle font-mono text-xs"
          >
            Gradient badge divider (outline)
          </Typography>
          <Separator variant="gradient">
            <Badge variant="outline" color="secondary" size="xs">
              Archived
            </Badge>
          </Separator>
        </div>
      </div>
    </Stage>
  ),
});
