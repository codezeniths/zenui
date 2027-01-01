import {
  RadioGroup,
  RadioGroupCard,
  RadioGroupItem,
  RadioGroupPill,
} from "../index";
import { Badge } from "#components/primitives/badge";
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

const meta = preview.meta({
  ...title("controls", "radio", "Base"),
  component: RadioGroup,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="RadioGroup playground"
      description="Accessible single-choice group built on Radix UI RadioGroup supporting standard items, cards, and compact pills."
      specs={["RadioGroupItem", "RadioGroupCard", "RadioGroupPill", "sm–lg"]}
      surface="ambient"
      height="medium"
    >
      <RadioGroup
        defaultValue="monthly"
        aria-label="Plan cadence"
        className="w-auto"
      >
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="monthly" id="rg-play-1" />
          <Label htmlFor="rg-play-1">Monthly billing</Label>
        </div>
        <div className="flex items-center gap-2.5">
          <RadioGroupItem value="annual" id="rg-play-2" />
          <Label htmlFor="rg-play-2">Annual billing</Label>
        </div>
      </RadioGroup>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Default, card & pill styles"
      title="RadioGroup variants"
      description="Compare default radio items, descriptive card tiles, and compact inline pill selectors."
      specs={["RadioGroupItem", "RadioGroupCard", "RadioGroupPill"]}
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
            className="text-foreground font-mono text-xs font-semibold md:col-span-3"
          >
            Purpose
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-6"
          >
            Preview
          </Typography>
        </div>

        <div className="divide-line divide-y">
          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Default item
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                RadioGroupItem
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-3"
            >
              Classic indicator for vertical or inline forms
            </Typography>
            <div className="flex min-w-0 justify-center md:col-span-6">
              <RadioGroup
                defaultValue="email"
                className="flex w-auto flex-wrap items-center justify-center gap-5"
                aria-label="Notification method"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="email" id="rg-var-email" />
                  <Label htmlFor="rg-var-email">Email</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="sms" id="rg-var-sms" />
                  <Label htmlFor="rg-var-sms">SMS</Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="push" id="rg-var-push" />
                  <Label htmlFor="rg-var-push">Push</Label>
                </div>
              </RadioGroup>
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-5 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Card tile
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                RadioGroupCard
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-3"
            >
              High-clarity choice tiles with supporting description
            </Typography>
            <div className="min-w-0 md:col-span-6">
              <RadioGroup
                defaultValue="standard"
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
                aria-label="Service tier"
              >
                <RadioGroupCard
                  value="standard"
                  title="Standard"
                  description="Balanced defaults for teams."
                />
                <RadioGroupCard
                  value="priority"
                  title="Priority"
                  description="Dedicated throughput and SLA."
                />
              </RadioGroup>
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Compact pill
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                RadioGroupPill
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-3"
            >
              Segmented pill choices for date ranges and filters
            </Typography>
            <div className="flex min-w-0 justify-center md:col-span-6">
              <RadioGroup
                defaultValue="week"
                className="flex w-auto flex-wrap items-center justify-center gap-2"
                aria-label="Time window"
              >
                <RadioGroupPill value="day">Day</RadioGroupPill>
                <RadioGroupPill value="week">Week</RadioGroupPill>
                <RadioGroupPill value="month">Month</RadioGroupPill>
                <RadioGroupPill value="year" disabled>
                  Year
                </RadioGroupPill>
              </RadioGroup>
            </div>
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Proportional item steps"
      title="RadioGroup sizes"
      description="Compare sm, md, and lg radio button indicators aligned horizontally."
      specs={["sm: 14px", "md: 16px", "lg: 20px"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex flex-row flex-wrap items-center justify-center gap-12">
        {SIZES.map(({ size, px }) => (
          <RadioGroup
            key={size}
            defaultValue="on"
            aria-label={`Size ${size}`}
            className="w-auto"
          >
            <div className="flex items-center gap-2.5">
              <RadioGroupItem value="on" size={size} id={`rg-sz-${size}`} />
              <div className="flex flex-col">
                <Label htmlFor={`rg-sz-${size}`} className="font-mono text-xs">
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
          </RadioGroup>
        ))}
      </div>
    </Stage>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States"
      subtitle="Interactive & disabled feedback"
      title="RadioGroup states"
      description="Realistic option rows covering unselected, selected, disabled, and locked checked choices."
      specs={["unselected", "selected", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <RadioGroup
        defaultValue="selected"
        aria-label="Radio states"
        className="border-line bg-section divide-line mx-auto flex w-full max-w-2xl flex-col gap-0 divide-y rounded-xl border"
      >
        {[
          {
            id: "rg-st-off",
            value: "unselected",
            title: "Manual approval",
            description: "Hold deployments until a reviewer signs off.",
            badge: "Unselected",
            tone: "neutral" as const,
            disabled: false,
          },
          {
            id: "rg-st-on",
            value: "selected",
            title: "Automated checks",
            description: "Deploy automatically when CI passes.",
            badge: "Selected",
            tone: "primary" as const,
            disabled: false,
          },
          {
            id: "rg-st-dis",
            value: "disabled",
            title: "Direct push to production",
            description: "Disabled by workspace protection rules.",
            badge: "Disabled",
            tone: "neutral" as const,
            disabled: true,
          },
        ].map((row) => (
          <div
            key={row.id}
            className="flex items-start justify-between gap-4 px-5 py-3.5"
          >
            <div className="flex min-w-0 items-start gap-3">
              <div className="pt-0.5">
                <RadioGroupItem
                  id={row.id}
                  value={row.value}
                  disabled={row.disabled}
                />
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <Label htmlFor={row.id}>{row.title}</Label>
                <Typography as="span" className="text-foreground-muted text-xs">
                  {row.description}
                </Typography>
              </div>
            </div>
            <Badge
              variant="tint"
              color={row.tone}
              size="xs"
              className="shrink-0"
            >
              {row.badge}
            </Badge>
          </div>
        ))}
      </RadioGroup>
    </Stage>
  ),
});
