import { Filter, MessageSquare, Sliders } from "lucide-react";

import { Matrix, Section, Stage, StageItem } from "../../../../storybook/kit";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  type PopoverVariant,
} from "../index";
import { Button } from "#components/primitives/button";
import { Input } from "#components/fields/input";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { Textarea } from "#components/fields/textarea";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS: ReadonlyArray<PopoverVariant> = ["default", "tinted"];
const SIDES = ["top", "right", "bottom", "left"] as const;

const meta = preview.meta({
  ...title("overlay", "popover", "Base"),
  component: Popover,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Base"
      subtitle="Interactive preview"
      title="Popover playground"
      description="Anchored floating surface with header, description, and close controls."
      specs={["default / tinted", "4 sides"]}
      surface="ambient"
      height="medium"
    >
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline">
            <Sliders aria-hidden="true" className="size-4" />
            Display options
          </Button>
        </PopoverTrigger>
        <PopoverContent aria-label="Display options">
          <PopoverHeader>
            <PopoverTitle>Display options</PopoverTitle>
            <PopoverDescription>
              Compact settings anchored directly to the trigger control.
            </PopoverDescription>
          </PopoverHeader>
          <div className="py-3">
            <Typography variant="caption" color="muted">
              Press Escape or click outside to dismiss this popover.
            </Typography>
          </div>
          <div className="border-line flex justify-end border-t pt-2.5">
            <PopoverClose asChild>
              <Button variant="primary" size="xs">
                Done
              </Button>
            </PopoverClose>
          </div>
        </PopoverContent>
      </Popover>
    </Stage>
  ),
});

export const Sides = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Anchor placement"
      title="Popover sides"
      description="Open each trigger to inspect placement on all four anchor sides."
      specs={["top", "right", "bottom", "left"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={4}>
        {SIDES.map((side) => (
          <StageItem key={side} label={side}>
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="sm" className="capitalize">
                  {side}
                </Button>
              </PopoverTrigger>
              <PopoverContent side={side} aria-label={`${side} popover`}>
                <PopoverHeader>
                  <PopoverTitle className="capitalize">
                    {side} placement
                  </PopoverTitle>
                  <PopoverDescription>
                    Anchored to the {side} edge of the trigger.
                  </PopoverDescription>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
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
      title="Popover variants"
      description="Compare default popover elevation and the soft primary-tinted variant."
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
                  ? "Standard popover surface for menus, quick forms, and filters."
                  : "Soft primary-tinted sheen paired with a matched accent border."}
              </Typography>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={variant === "tinted" ? "primary-tint" : "outline"}
                    size="sm"
                    className="capitalize"
                  >
                    Open {variant}
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  variant={variant}
                  aria-label={`${variant} popover`}
                >
                  <PopoverHeader>
                    <PopoverTitle className="capitalize">
                      {variant} surface
                    </PopoverTitle>
                    <PopoverDescription>
                      Previewing {variant} elevation and border pairing.
                    </PopoverDescription>
                  </PopoverHeader>
                </PopoverContent>
              </Popover>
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
      subtitle="Interactive forms"
      title="Popover patterns"
      description="Compose compact filter controls and quick note editors directly inside popovers."
      specs={["filter form", "quick note"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        <StageItem label="Filter controls">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter aria-hidden="true" className="size-3.5" />
                Filter view
              </Button>
            </PopoverTrigger>
            <PopoverContent aria-label="Filter view">
              <PopoverHeader>
                <PopoverTitle>Filter parameters</PopoverTitle>
                <PopoverDescription>
                  Refine results using quick constraints.
                </PopoverDescription>
              </PopoverHeader>
              <Grid cols="none" gap="none" className="gap-3 py-3">
                <Grid cols="none" gap="none" className="gap-1.5">
                  <Label htmlFor="popover-filter-category" size="sm">
                    Category
                  </Label>
                  <Input id="popover-filter-category" defaultValue="Design" />
                </Grid>
                <Grid cols="none" gap="none" className="gap-1.5">
                  <Label htmlFor="popover-filter-limit" size="sm">
                    Max items
                  </Label>
                  <Input
                    id="popover-filter-limit"
                    type="number"
                    defaultValue="25"
                  />
                </Grid>
              </Grid>
              <div className="border-line flex justify-end gap-2 border-t pt-2.5">
                <PopoverClose asChild>
                  <Button variant="ghost" size="xs">
                    Cancel
                  </Button>
                </PopoverClose>
                <PopoverClose asChild>
                  <Button variant="primary" size="xs">
                    Apply
                  </Button>
                </PopoverClose>
              </div>
            </PopoverContent>
          </Popover>
        </StageItem>
        <StageItem label="Quick note">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="primary-tint" size="sm">
                <MessageSquare aria-hidden="true" className="size-3.5" />
                Quick note
              </Button>
            </PopoverTrigger>
            <PopoverContent variant="tinted" aria-label="Quick note">
              <PopoverHeader>
                <PopoverTitle>Quick note</PopoverTitle>
                <PopoverDescription>
                  Attach a short reminder to this item.
                </PopoverDescription>
              </PopoverHeader>
              <div className="py-3">
                <Textarea
                  rows={3}
                  placeholder="Write a brief note..."
                  aria-label="Note text"
                />
              </div>
              <div className="border-line flex justify-end gap-2 border-t pt-2.5">
                <PopoverClose asChild>
                  <Button variant="primary" size="xs">
                    Save note
                  </Button>
                </PopoverClose>
              </div>
            </PopoverContent>
          </Popover>
        </StageItem>
      </Matrix>
    </Stage>
  ),
});
