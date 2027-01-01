import {
  ArrowDownToLine,
  ArrowLeftToLine,
  ArrowRightToLine,
  ArrowUpFromLine,
  Check,
  Filter,
  ShoppingBag,
} from "lucide-react";

import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  type DrawerDirection,
  DrawerExpanded,
  DrawerFooter,
  DrawerHeader,
  DrawerPeek,
  DrawerTitle,
  DrawerTrigger,
  type DrawerVariant,
} from "../index";
import { Matrix, Section, Stage, StageItem } from "../../../../storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS: ReadonlyArray<DrawerVariant> = ["default", "tinted"];

const DIRECTIONS: ReadonlyArray<{
  direction: DrawerDirection;
  label: string;
  summary: string;
  icon: typeof ArrowUpFromLine;
}> = [
  {
    direction: "bottom",
    label: "Bottom",
    summary: "Pull-up tray with single built-in drag handle.",
    icon: ArrowUpFromLine,
  },
  {
    direction: "top",
    label: "Top",
    summary: "Top-edge announcement or quick filter sheet.",
    icon: ArrowDownToLine,
  },
  {
    direction: "left",
    label: "Left",
    summary: "Compact left drawer for navigation or workspace switching.",
    icon: ArrowRightToLine,
  },
  {
    direction: "right",
    label: "Right",
    summary: "Right-edge detail tray for contextual inspection.",
    icon: ArrowLeftToLine,
  },
];

const meta = preview.meta({
  ...title("overlay", "drawer", "Base"),
  component: Drawer,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Base"
      subtitle="Interactive preview"
      title="Drawer playground"
      description="Gesture-driven drawer powered by Vaul with a single built-in drag handle, edge directions, and default/tinted surfaces."
      specs={["default / tinted", "4 directions", "single handle"]}
      surface="ambient"
      height="medium"
    >
      <Drawer>
        <DrawerTrigger asChild>
          <Button variant="primary">Open drawer</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Quick details</DrawerTitle>
            <DrawerDescription>
              Drag the handle down or press Escape to dismiss the drawer.
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <Typography variant="subtext" color="muted">
              Drawer content adapts smoothly across desktop and mobile viewports
              with a single integrated drag handle.
            </Typography>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Close</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </Stage>
  ),
});

export const Directions = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Edge placement"
      title="Drawer directions"
      description="Preview all four slide directions. Bottom drawers render a single automatic grab handle."
      specs={["bottom", "top", "left", "right"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        {DIRECTIONS.map((item) => {
          const Icon = item.icon;
          return (
            <StageItem key={item.direction} label={item.label}>
              <div className="bg-section border-line flex w-full flex-col justify-between gap-4 rounded-xl border p-4">
                <Typography
                  variant="caption"
                  className="text-section-foreground-muted"
                >
                  {item.summary}
                </Typography>
                <Drawer direction={item.direction}>
                  <DrawerTrigger asChild>
                    <Button variant="outline" size="sm" className="self-start">
                      <Icon aria-hidden="true" className="size-3.5" />
                      Open {item.label.toLowerCase()}
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent direction={item.direction}>
                    <DrawerHeader>
                      <DrawerTitle>{item.label} drawer</DrawerTitle>
                      <DrawerDescription>{item.summary}</DrawerDescription>
                    </DrawerHeader>
                    <DrawerBody>
                      <Typography variant="subtext" color="muted">
                        Dismiss via backdrop click, Escape key, or the action
                        below.
                      </Typography>
                    </DrawerBody>
                    <DrawerFooter>
                      <DrawerClose asChild>
                        <Button variant="outline" size="sm">
                          Done
                        </Button>
                      </DrawerClose>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              </div>
            </StageItem>
          );
        })}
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
      title="Drawer surface variants"
      description="Compare default and primary-tinted drawer surfaces."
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
                  ? "Standard elevated dialog surface with subtle hairline border."
                  : "Soft primary-tinted surface with matching accent edge."}
              </Typography>
              <Drawer>
                <DrawerTrigger asChild>
                  <Button
                    variant={variant === "tinted" ? "primary-tint" : "outline"}
                    size="sm"
                    className="capitalize"
                  >
                    Open {variant}
                  </Button>
                </DrawerTrigger>
                <DrawerContent variant={variant}>
                  <DrawerHeader>
                    <DrawerTitle className="capitalize">
                      {variant} drawer
                    </DrawerTitle>
                    <DrawerDescription>
                      Single drag handle with balanced header and footer
                      spacing.
                    </DrawerDescription>
                  </DrawerHeader>
                  <DrawerBody>
                    <Typography variant="subtext" color="muted">
                      Previewing the {variant} surface across both color modes.
                    </Typography>
                  </DrawerBody>
                  <DrawerFooter>
                    <DrawerClose asChild>
                      <Button variant="primary" size="sm">
                        Done
                      </Button>
                    </DrawerClose>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>
            </div>
          </Section>
        ))}
      </Grid>
    </Stage>
  ),
});

export const Patterns = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Common tray layouts"
      title="Drawer layouts"
      description="Structured summary and filter drawer compositions using generic items and semantic surfaces."
      specs={["summary tray", "filter tray"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        <Section title="Order summary tray">
          <div className="bg-section border-line flex flex-col gap-4 rounded-xl border p-5">
            <Typography
              variant="subtext"
              className="text-section-foreground-muted"
            >
              Bottom tray pairing itemized rows with a clear subtotal footer.
            </Typography>
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="primary" size="sm" className="self-start">
                  <ShoppingBag aria-hidden="true" className="size-3.5" />
                  View bag (2 items)
                </Button>
              </DrawerTrigger>
              <DrawerContent direction="bottom" variant="tinted">
                <DrawerHeader>
                  <DrawerTitle>Order summary</DrawerTitle>
                  <DrawerDescription>
                    Review selected items before confirming checkout.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerBody>
                  <Grid cols="none" gap="none" className="gap-3">
                    <div className="bg-dialog-inset border-line flex items-center justify-between rounded-xl border p-3">
                      <Grid cols="none" gap="none" className="gap-0.5">
                        <Typography variant="label" color="heading">
                          Desk mat (large)
                        </Typography>
                        <Typography variant="caption" color="muted">
                          Charcoal · Qty 1
                        </Typography>
                      </Grid>
                      <Typography variant="label" family="mono" color="heading">
                        $45.00
                      </Typography>
                    </div>
                    <div className="bg-dialog-inset border-line flex items-center justify-between rounded-xl border p-3">
                      <Grid cols="none" gap="none" className="gap-0.5">
                        <Typography variant="label" color="heading">
                          Cable organizer
                        </Typography>
                        <Typography variant="caption" color="muted">
                          Matte slate · Qty 1
                        </Typography>
                      </Grid>
                      <Typography variant="label" family="mono" color="heading">
                        $29.00
                      </Typography>
                    </div>
                  </Grid>
                </DrawerBody>
                <DrawerFooter className="justify-between">
                  <Typography variant="label" family="mono" color="heading">
                    Total: $74.00
                  </Typography>
                  <DrawerClose asChild>
                    <Button variant="primary" size="sm">
                      Continue
                    </Button>
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </div>
        </Section>
        <Section title="Filter tray">
          <div className="bg-section border-line flex flex-col gap-4 rounded-xl border p-5">
            <Typography
              variant="subtext"
              className="text-section-foreground-muted"
            >
              Compact bottom tray showing grouped status tags and selectable
              items.
            </Typography>
            <Drawer>
              <DrawerTrigger asChild>
                <Button variant="outline" size="sm" className="self-start">
                  <Filter aria-hidden="true" className="size-3.5" />
                  Filter items
                </Button>
              </DrawerTrigger>
              <DrawerContent direction="bottom">
                <DrawerHeader>
                  <DrawerTitle>Filter results</DrawerTitle>
                  <DrawerDescription>
                    Narrow down visible entries by status and category.
                  </DrawerDescription>
                </DrawerHeader>
                <DrawerBody>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="tint" color="primary" size="sm">
                      Active
                    </Badge>
                    <Badge variant="tint" color="success" size="sm">
                      Verified
                    </Badge>
                    <Badge variant="tint" color="warning" size="sm">
                      Pending
                    </Badge>
                    <Badge variant="outline" size="sm">
                      Archived
                    </Badge>
                  </div>
                  <Grid cols="none" gap="sm">
                    {["Documents", "Templates"].map((category) => (
                      <div
                        key={category}
                        className="bg-dialog-inset border-line flex items-center justify-between rounded-lg border p-3"
                      >
                        <Typography variant="label" color="heading">
                          {category}
                        </Typography>
                        <Check
                          aria-hidden="true"
                          className="text-primary-ink size-4"
                        />
                      </div>
                    ))}
                  </Grid>
                </DrawerBody>
                <DrawerFooter>
                  <DrawerClose asChild>
                    <Button variant="ghost" size="sm">
                      Reset
                    </Button>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Button variant="primary" size="sm">
                      Apply
                    </Button>
                  </DrawerClose>
                </DrawerFooter>
              </DrawerContent>
            </Drawer>
          </div>
        </Section>
      </Matrix>
    </Stage>
  ),
});

export const Expandable = meta.story({
  render: () => (
    <Stage
      category="Behavior"
      subtitle="Built-in snap expansion"
      title="Smooth expanding drawer"
      description="Enable expandable on Drawer to smoothly snap between a compact DrawerPeek summary and full DrawerExpanded content with an optional tap-to-expand hint."
      specs={["expandable", "DrawerPeek", "DrawerExpanded", "showExpandHint"]}
      surface="ambient"
      height="medium"
    >
      <Drawer expandable>
        <DrawerTrigger asChild>
          <Button variant="primary">Open expandable drawer</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Deployment details</DrawerTitle>
            <DrawerDescription>
              Swipe up or tap the hint to expand the full timeline.
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <DrawerPeek>
              <Grid
                cols="none"
                gap="sm"
                className="bg-dialog-inset border-line rounded-xl border p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <Typography variant="label" color="heading">
                    Production cluster
                  </Typography>
                  <Badge variant="tint" color="success" size="xs">
                    Healthy
                  </Badge>
                </div>
                <Typography variant="subtext" color="muted">
                  Build v2.8.0 rolled out across 12 edge nodes in 38s.
                </Typography>
              </Grid>
            </DrawerPeek>
            <DrawerExpanded>
              <Grid cols="none" gap="none" className="gap-3">
                {[
                  {
                    step: "Asset compilation",
                    meta: "Completed in 14s",
                  },
                  {
                    step: "Edge propagation",
                    meta: "12 of 12 regions active",
                  },
                  {
                    step: "Health verification",
                    meta: "Zero errors detected",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="bg-dialog-inset border-line flex items-center justify-between rounded-lg border px-4 py-3"
                  >
                    <Typography variant="label" color="heading">
                      {item.step}
                    </Typography>
                    <Typography variant="caption" color="muted">
                      {item.meta}
                    </Typography>
                  </div>
                ))}
              </Grid>
            </DrawerExpanded>
          </DrawerBody>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="ghost" size="sm">
                Close
              </Button>
            </DrawerClose>
            <DrawerClose asChild>
              <Button variant="primary" size="sm">
                Done
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </Stage>
  ),
});
