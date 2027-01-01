import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { SignaturePad } from "../index";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS = ["default", "surface", "subtle", "glass", "outline"] as const;
const SIZES = [
  { size: "sm" as const, px: "144px" },
  { size: "md" as const, px: "208px" },
  { size: "lg" as const, px: "256px" },
];
const RADII = [
  { radius: "none" as const, hint: "rounded-none" },
  { radius: "sm" as const, hint: "rounded-lg" },
  { radius: "default" as const, hint: "rounded-xl" },
  { radius: "lg" as const, hint: "rounded-2xl" },
];
const INKS = ["ballpoint", "primary", "secondary", "neutral"] as const;

const meta = preview.meta({
  ...title("fields", "signature-pad", "Base"),
  component: SignaturePad,
  args: {
    variant: "default",
    size: "md",
    radius: "default",
    ink: "ballpoint",
    label: "Authorized signature",
    showGuideLine: true,
    showFooter: true,
    disabled: false,
    readOnly: false,
    isError: false,
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    radius: { control: "select", options: ["sm", "default", "lg", "none"] },
    ink: { control: "select", options: [...INKS] },
    showGuideLine: { control: "boolean" },
    showFooter: { control: "boolean" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
    isError: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="SignaturePad playground"
      description="Pointer and keyboard accessible signature capture pad outputting standalone SVG paths with undo/clear controls."
      specs={["5 variants", "4 inks", "sm / md / lg", "4 radii"]}
      surface="ambient"
      height="medium"
    >
      <div className="w-full max-w-md">
        <SignaturePad {...args} />
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Surfaces & ink roles"
      title="SignaturePad variants and ink colors"
      description="Compare all five surface treatments plus semantic ink roles."
      specs={[...VARIANTS, ...INKS]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="none"
        className="mx-auto max-w-4xl grid-cols-1 gap-5 md:grid-cols-2"
      >
        {VARIANTS.map((variant) => (
          <div key={variant} className="flex flex-col gap-1.5">
            <SignaturePad
              variant={variant}
              size="sm"
              label={`${variant} signature`}
            />
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              variant=&apos;{variant}&apos;
            </Typography>
          </div>
        ))}
        <div className="border-line bg-section flex flex-col justify-center gap-3 rounded-xl border p-4">
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold"
          >
            Available ink tokens
          </Typography>
          <div className="flex flex-wrap gap-2">
            {INKS.map((ink) => (
              <Badge key={ink} variant="tint" color="primary" size="xs">
                ink=&apos;{ink}&apos;
              </Badge>
            ))}
          </div>
          <Typography as="span" className="text-foreground-muted text-xs">
            Select an ink in Playground controls to preview strokes on the
            canvas.
          </Typography>
        </div>
      </Grid>
    </Stage>
  ),
});

export const SizesAndRadii = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Heights & corner radii"
      title="SignaturePad sizes and radii"
      description="Compare three canvas heights and four container radius presets."
      specs={["sm: 144px", "md: 208px", "lg: 256px", "4 radii"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <Grid cols={3} gap="none" className="gap-5">
          {SIZES.map(({ size, px }) => (
            <div key={size} className="flex flex-col gap-1.5">
              <SignaturePad
                size={size}
                showFooter={false}
                label={`Size ${size}`}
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

        <Grid cols={4} gap="none" className="border-line gap-5 border-t pt-6">
          {RADII.map(({ radius, hint }) => (
            <div key={radius} className="flex flex-col gap-1.5">
              <SignaturePad
                radius={radius}
                size="sm"
                showFooter={false}
                label={`Radius ${radius}`}
              />
              <div className="flex items-center justify-between px-0.5">
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs font-medium"
                >
                  {radius}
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
    </Stage>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States"
      subtitle="Chrome & validation"
      title="SignaturePad states"
      description="Inspect minimal chrome (no guide line / no footer), invalid error feedback, read-only, and disabled states."
      specs={["showGuideLine", "showFooter", "isError", "readOnly", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="none"
        className="mx-auto max-w-4xl grid-cols-1 gap-5 md:grid-cols-2"
      >
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Typography
              as="span"
              className="text-foreground text-xs font-medium"
            >
              Minimal canvas
            </Typography>
            <Badge variant="tint" color="neutral" size="xs">
              No guide / footer
            </Badge>
          </div>
          <SignaturePad
            size="sm"
            showGuideLine={false}
            showFooter={false}
            label="Minimal signature"
          />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Typography
              as="span"
              className="text-foreground text-xs font-medium"
            >
              Validation error
            </Typography>
            <Badge variant="tint" color="destructive" size="xs">
              Error
            </Badge>
          </div>
          <SignaturePad size="sm" isError label="Required signature" />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Typography
              as="span"
              className="text-foreground text-xs font-medium"
            >
              Read-only record
            </Typography>
            <Badge variant="tint" color="info" size="xs">
              Read-only
            </Badge>
          </div>
          <SignaturePad size="sm" readOnly label="Read-only signature" />
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <Typography
              as="span"
              className="text-foreground text-xs font-medium"
            >
              Locked pad
            </Typography>
            <Badge variant="tint" color="neutral" size="xs">
              Disabled
            </Badge>
          </div>
          <SignaturePad size="sm" disabled label="Locked signature" />
        </div>
      </Grid>
    </Stage>
  ),
});
