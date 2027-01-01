import { Calendar, FolderGit2, Layers } from "lucide-react";

import { Avatar, AvatarFallback } from "#components/primitives/avatar";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  type HoverCardVariant,
} from "../index";
import { Matrix, Section, Stage, StageItem } from "../../../../storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { fixtures } from "../../../../storybook/fixtures";
import preview from "#.storybook/preview";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS: ReadonlyArray<HoverCardVariant> = ["default", "tinted"];

const meta = preview.meta({
  ...title("overlay", "hovercard", "Base"),
  component: HoverCard,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Base"
      subtitle="Interactive preview"
      title="HoverCard playground"
      description="Rich preview card revealed on pointer hover or keyboard focus with default and tinted surfaces."
      specs={["default / tinted"]}
      surface="ambient"
      height="medium"
    >
      <HoverCard openDelay={100} closeDelay={100}>
        <HoverCardTrigger asChild>
          <Button variant="link">{fixtures.person.name}</Button>
        </HoverCardTrigger>
        <HoverCardContent>
          <div className="flex items-start gap-3">
            <Avatar size="md">
              <AvatarFallback>
                {fixtures.person.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <Grid cols="none" gap="xs">
              <Typography variant="label" color="heading">
                {fixtures.person.name}
              </Typography>
              <Typography variant="caption" color="muted">
                {fixtures.person.role} · Last active today
              </Typography>
              <div className="text-popover-foreground-muted flex items-center gap-1.5 pt-1 font-mono text-xs">
                <Calendar aria-hidden="true" className="size-3" />
                <Typography variant="fineprint" family="mono" color="inherit">
                  Joined 2024
                </Typography>
              </div>
            </Grid>
          </div>
        </HoverCardContent>
      </HoverCard>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Surface treatments"
      title="HoverCard variants"
      description="Compare default popover elevation and the soft primary-tinted hover card surface."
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
            <div className="bg-section border-line flex flex-col justify-between gap-4 rounded-xl border p-6 sm:flex-row sm:items-center">
              <Typography
                variant="subtext"
                className="text-section-foreground-muted"
              >
                {variant === "default"
                  ? "Standard popover surface with hairline border and floating shadow."
                  : "Soft primary-tinted sheen paired with a matched accent border."}
              </Typography>
              <HoverCard openDelay={50} closeDelay={50}>
                <HoverCardTrigger asChild>
                  <Button
                    variant={variant === "tinted" ? "primary-tint" : "outline"}
                    size="sm"
                    className="capitalize"
                  >
                    Hover ({variant})
                  </Button>
                </HoverCardTrigger>
                <HoverCardContent variant={variant}>
                  <Grid cols="none" gap="xs">
                    <Typography
                      variant="label"
                      color="heading"
                      className="capitalize"
                    >
                      {variant} preview
                    </Typography>
                    <Typography variant="caption" color="muted">
                      Elevated overlay card tailored for quick inspection.
                    </Typography>
                  </Grid>
                </HoverCardContent>
              </HoverCard>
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
      subtitle="Profile & resource previews"
      title="HoverCard patterns"
      description="Preview structured metadata for people and shared resources on hover or keyboard focus."
      specs={["profile preview", "resource summary"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        <StageItem label="Profile card">
          <HoverCard openDelay={60} closeDelay={60}>
            <HoverCardTrigger asChild>
              <Button variant="link">
                @{fixtures.person.name.split(" ")[0]?.toLowerCase()}
              </Button>
            </HoverCardTrigger>
            <HoverCardContent>
              <div className="flex items-start gap-3">
                <Avatar size="md">
                  <AvatarFallback>
                    {fixtures.person.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <Grid cols="none" gap="xs">
                  <Typography variant="label" color="heading">
                    {fixtures.person.name}
                  </Typography>
                  <Typography variant="caption" color="muted">
                    {fixtures.person.role} focused on accessible interface
                    primitives and shared documentation.
                  </Typography>
                </Grid>
              </div>
            </HoverCardContent>
          </HoverCard>
        </StageItem>
        <StageItem label="Resource card">
          <HoverCard openDelay={60} closeDelay={60}>
            <HoverCardTrigger asChild>
              <Button variant="outline" size="sm">
                <FolderGit2 aria-hidden="true" className="size-3.5" />
                design-tokens
              </Button>
            </HoverCardTrigger>
            <HoverCardContent variant="tinted">
              <Grid cols="none" gap="sm">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Layers
                      aria-hidden="true"
                      className="text-primary-ink size-3.5"
                    />
                    <Typography variant="label" family="mono" color="heading">
                      design-tokens
                    </Typography>
                  </div>
                  <Badge variant="tint" color="success" size="xs">
                    Active
                  </Badge>
                </div>
                <Typography variant="caption" color="muted">
                  Shared surface, border, and typography definitions synced
                  across light and dark themes.
                </Typography>
                <div className="border-line flex items-center justify-between border-t pt-2">
                  <Typography variant="fineprint" family="mono" color="muted">
                    17 themes
                  </Typography>
                  <Typography variant="fineprint" family="mono" color="muted">
                    Updated today
                  </Typography>
                </div>
              </Grid>
            </HoverCardContent>
          </HoverCard>
        </StageItem>
      </Matrix>
    </Stage>
  ),
});
