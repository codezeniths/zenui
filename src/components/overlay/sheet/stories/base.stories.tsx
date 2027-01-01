import {
  ArrowDownToLine,
  ArrowUpFromLine,
  PanelLeft,
  PanelRight,
} from "lucide-react";

import { Matrix, Section, Stage, StageItem } from "../../../../storybook/kit";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  type SheetSide,
  type SheetSize,
  SheetTitle,
  SheetTrigger,
  type SheetVariant,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const SIZES: ReadonlyArray<SheetSize> = ["sm", "md", "lg", "xl", "full"];
const VARIANTS: ReadonlyArray<SheetVariant> = ["default", "tinted"];

const SIDE_ITEMS: ReadonlyArray<{
  side: SheetSide;
  label: string;
  heading: string;
  summary: string;
  icon: typeof PanelRight;
}> = [
  {
    side: "right",
    label: "Right (Inspector)",
    heading: "Item details",
    summary: "Contextual panel anchored to the right viewport edge.",
    icon: PanelRight,
  },
  {
    side: "left",
    label: "Left (Navigation)",
    heading: "Workspace menu",
    summary: "Compact sidebar navigation sliding from the left edge.",
    icon: PanelLeft,
  },
  {
    side: "bottom",
    label: "Bottom (Summary)",
    heading: "Activity summary",
    summary: "Bottom sheet suited for compact previews and quick metrics.",
    icon: ArrowUpFromLine,
  },
  {
    side: "top",
    label: "Top (Notice)",
    heading: "System announcement",
    summary: "Top-edge banner for high-visibility updates and notices.",
    icon: ArrowDownToLine,
  },
];

const meta = preview.meta({
  ...title("overlay", "sheet", "Base"),
  component: Sheet,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Base"
      subtitle="Interactive preview"
      title="Sheet playground"
      description="Edge-anchored slide-over panel supporting four sides, five sizes, and default/tinted surfaces."
      specs={["4 sides", "sm–full", "default / tinted"]}
      surface="ambient"
      height="medium"
    >
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="primary">
            <PanelRight aria-hidden="true" className="size-4" />
            Open sheet
          </Button>
        </SheetTrigger>
        <SheetContent side="right" size="md">
          <SheetHeader>
            <SheetTitle>Inspector panel</SheetTitle>
            <SheetDescription>
              Edge-anchored container for contextual details and actions.
            </SheetDescription>
          </SheetHeader>
          <SheetBody>
            <Grid
              cols="none"
              gap="sm"
              className="bg-dialog-inset border-line rounded-xl border p-4"
            >
              <div className="flex items-center justify-between">
                <Typography variant="label" color="heading">
                  Status
                </Typography>
                <Badge variant="tint" color="success" size="xs">
                  Ready
                </Badge>
              </div>
              <Typography variant="subtext" color="muted">
                Scrollable body content sits cleanly between the header and
                footer regions.
              </Typography>
            </Grid>
          </SheetBody>
          <SheetFooter>
            <SheetClose asChild>
              <Button variant="outline" size="sm">
                Close
              </Button>
            </SheetClose>
            <SheetClose asChild>
              <Button variant="primary" size="sm">
                Save
              </Button>
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </Stage>
  ),
});

export const Sides = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="All four viewport edges"
      title="Sheet sides"
      description="Open each trigger to inspect slide-in transitions and layout structure across right, left, bottom, and top edges."
      specs={["right", "left", "bottom", "top"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        {SIDE_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Section key={item.side} title={item.label}>
              <div className="bg-section border-line flex flex-col justify-between gap-4 rounded-xl border p-5">
                <Typography
                  variant="subtext"
                  className="text-section-foreground-muted"
                >
                  {item.summary}
                </Typography>
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="self-start">
                      <Icon aria-hidden="true" className="size-3.5" />
                      Open {item.side}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side={item.side} size="md">
                    <SheetHeader>
                      <SheetTitle>{item.heading}</SheetTitle>
                      <SheetDescription>{item.summary}</SheetDescription>
                    </SheetHeader>
                    <SheetBody>
                      <Grid
                        cols="none"
                        gap="sm"
                        className="bg-dialog-inset border-line rounded-xl border p-4"
                      >
                        <Typography variant="label" color="heading">
                          Overview
                        </Typography>
                        <Typography variant="subtext" color="muted">
                          Structured content keeps headers, scrollable details,
                          and actions clearly separated on every edge.
                        </Typography>
                      </Grid>
                    </SheetBody>
                    <SheetFooter>
                      <SheetClose asChild>
                        <Button variant="outline" size="sm">
                          Close
                        </Button>
                      </SheetClose>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>
              </div>
            </Section>
          );
        })}
      </Matrix>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Responsive width presets"
      title="Sheet sizes"
      description="Inspect all five width presets anchored to the right edge."
      specs={["sm", "md", "lg", "xl", "full"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={3}>
        {SIZES.map((size) => (
          <StageItem key={size} label={size.toUpperCase()}>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="subtle" size="sm">
                  Open {size}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" size={size}>
                <SheetHeader>
                  <SheetTitle>Size {size.toUpperCase()}</SheetTitle>
                  <SheetDescription>
                    Right-edge sheet width preset demonstration.
                  </SheetDescription>
                </SheetHeader>
                <SheetBody>
                  <Typography variant="subtext" color="muted">
                    Choose narrower widths for quick settings and wider presets
                    for detailed inspectors.
                  </Typography>
                </SheetBody>
              </SheetContent>
            </Sheet>
          </StageItem>
        ))}
      </Matrix>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Surface treatments"
      title="Sheet variants"
      description="Compare default and primary-tinted slide-over surfaces."
      specs={[...VARIANTS]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid cols="none" gap="lg">
        {VARIANTS.map((variant) => (
          <Section
            key={variant}
            title={variant === "default" ? "Default surface" : "Tinted surface"}
          >
            <div className="bg-section border-line flex flex-col justify-between gap-4 rounded-xl border p-5 sm:flex-row sm:items-center">
              <Typography
                variant="subtext"
                className="text-section-foreground-muted"
              >
                {variant === "default"
                  ? "Standard neutral dialog elevation with hairline edge border."
                  : "Soft primary-tinted surface sheen with matched accent border."}
              </Typography>
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant={variant === "tinted" ? "primary-tint" : "outline"}
                    size="sm"
                    className="capitalize"
                  >
                    Open {variant}
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" size="md" variant={variant}>
                  <SheetHeader>
                    <SheetTitle className="capitalize">
                      {variant} sheet
                    </SheetTitle>
                    <SheetDescription>
                      Previewing the {variant} surface across both color modes.
                    </SheetDescription>
                  </SheetHeader>
                  <SheetBody>
                    <Typography variant="subtext" color="muted">
                      Header, body, and footer slots maintain clear contrast on
                      both variants.
                    </Typography>
                  </SheetBody>
                  <SheetFooter>
                    <SheetClose asChild>
                      <Button variant="primary" size="sm">
                        Done
                      </Button>
                    </SheetClose>
                  </SheetFooter>
                </SheetContent>
              </Sheet>
            </div>
          </Section>
        ))}
      </Grid>
    </Stage>
  ),
});
