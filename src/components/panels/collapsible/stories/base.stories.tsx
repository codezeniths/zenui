import * as React from "react";
import {
  ChevronDown,
  ChevronRight,
  Lock,
  Settings,
  SlidersHorizontal,
} from "lucide-react";

import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

const TELEMETRY_ROWS: ReadonlyArray<{ label: string; value: string }> = [
  { label: "Prometheus Scrape Interval", value: "15s" },
  { label: "Distributed Tracing Sample Rate", value: "0.05" },
  { label: "OTLP Endpoint", value: "grpc://collector:4317" },
];

const PIPELINE_RULES: ReadonlyArray<{
  label: string;
  status: string;
  badgeVariant: "tint" | "surface";
  badgeTone: "primary" | "neutral";
}> = [
  {
    label: "Drop Health Check Probes",
    status: "Active",
    badgeVariant: "tint",
    badgeTone: "primary",
  },
  {
    label: "Sanitize PII Headers",
    status: "Active",
    badgeVariant: "tint",
    badgeTone: "primary",
  },
  {
    label: "Compress Payloads > 1KB",
    status: "Disabled",
    badgeVariant: "surface",
    badgeTone: "neutral",
  },
];

const meta = preview.meta({
  ...title("panels", "collapsible", "Base"),
  component: Collapsible,
  args: {
    defaultOpen: false,
    disabled: false,
  },
  argTypes: {
    defaultOpen: { control: "boolean" },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Interactive Collapsible Playground"
      description="Single-panel expandable disclosure with a centered icon trigger, smooth height transitions, and keyboard focus management."
      specs={[
        `defaultOpen=${String(Boolean(args.defaultOpen))}`,
        `disabled=${String(Boolean(args.disabled))}`,
      ]}
      surface="section"
      height="medium"
    >
      <Collapsible
        key={`${String(Boolean(args.defaultOpen))}-${String(Boolean(args.disabled))}`}
        defaultOpen={args.defaultOpen}
        disabled={args.disabled}
        className="border-line bg-card mx-auto flex w-full max-w-lg flex-col rounded-xl border p-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Settings
              aria-hidden="true"
              className="text-primary-ink size-4 shrink-0"
            />
            <Typography
              as="span"
              className="text-foreground truncate text-sm font-semibold"
            >
              Advanced Telemetry Settings
            </Typography>
          </div>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Toggle telemetry settings"
              className="text-foreground-muted hover:text-foreground shrink-0"
            >
              <ChevronRight
                data-slot="collapsible-chevron"
                aria-hidden="true"
                className="size-4 transition-transform duration-200"
              />
            </Button>
          </CollapsibleTrigger>
        </div>

        <CollapsibleContent>
          <div className="border-line mt-3 flex flex-col gap-2 border-t pt-3">
            {TELEMETRY_ROWS.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 py-1"
              >
                <Typography as="span" className="text-foreground-muted text-xs">
                  {row.label}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs"
                >
                  {row.value}
                </Typography>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Stage>
  ),
});

function ControlledCollapsibleStage() {
  const [open, setOpen] = React.useState(true);

  return (
    <Stage
      category="States"
      subtitle="External state sync"
      title="Controlled State"
      description="Synchronizes open state with external UI controls and reflects live state changes cleanly inside the header ribbon."
      specs={[`open=${String(open)}`, "onOpenChange"]}
      surface="section"
      height="fit"
      actions={
        <div className="flex items-center gap-2">
          <Badge
            variant="tint"
            color={open ? "success" : "neutral"}
            size="xs"
            dot={open}
          >
            {open ? "Open" : "Closed"}
          </Badge>
          <Button
            variant="outline"
            size="xs"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? "Collapse" : "Expand"}
          </Button>
        </div>
      }
    >
      <Collapsible
        open={open}
        onOpenChange={setOpen}
        className="border-line bg-card mx-auto flex w-full max-w-lg flex-col rounded-xl border p-4"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Settings
              aria-hidden="true"
              className="text-primary-ink size-4 shrink-0"
            />
            <Typography
              as="span"
              className="text-foreground truncate text-sm font-semibold"
            >
              Advanced Telemetry Settings
            </Typography>
          </div>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Toggle telemetry settings"
              className="text-foreground-muted hover:text-foreground shrink-0"
            >
              <ChevronRight
                data-slot="collapsible-chevron"
                aria-hidden="true"
                className="size-4 transition-transform duration-200"
              />
            </Button>
          </CollapsibleTrigger>
        </div>

        <CollapsibleContent>
          <div className="border-line mt-3 flex flex-col gap-2 border-t pt-3">
            {TELEMETRY_ROWS.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 py-1"
              >
                <Typography as="span" className="text-foreground-muted text-xs">
                  {row.label}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs"
                >
                  {row.value}
                </Typography>
              </div>
            ))}
          </div>
        </CollapsibleContent>
      </Collapsible>
    </Stage>
  );
}

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-full flex-col gap-8">
      <Stage
        category="Disclosure"
        subtitle="Full-row trigger"
        title="Full Row Trigger Disclosure"
        description="Clicking anywhere across the header row toggles panel visibility while keeping the chevron cleanly centered on the right."
        specs={["asChild", "full-row trigger", "Badge status"]}
        surface="section"
        height="fit"
      >
        <Collapsible className="border-line bg-card mx-auto flex w-full max-w-lg flex-col overflow-hidden rounded-xl border">
          <CollapsibleTrigger asChild>
            <Button
              type="button"
              variant="unstyled"
              size="unstyled"
              className="hover:bg-highlight flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <SlidersHorizontal
                  aria-hidden="true"
                  className="text-primary-ink size-4 shrink-0"
                />
                <Typography
                  as="span"
                  className="text-foreground truncate text-sm font-semibold"
                >
                  Filter Pipeline Rules
                </Typography>
              </div>
              <div className="text-foreground-muted inline-flex size-7 shrink-0 items-center justify-center rounded-md">
                <ChevronDown
                  data-slot="collapsible-chevron-down"
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200"
                />
              </div>
            </Button>
          </CollapsibleTrigger>

          <CollapsibleContent>
            <div className="border-line flex flex-col gap-2 border-t px-4 py-3">
              {PIPELINE_RULES.map((rule) => (
                <div
                  key={rule.label}
                  className="flex items-center justify-between gap-4 py-1"
                >
                  <Typography
                    as="span"
                    className="text-foreground-muted text-xs"
                  >
                    {rule.label}
                  </Typography>
                  <Badge
                    variant={rule.badgeVariant}
                    color={rule.badgeTone}
                    size="xs"
                  >
                    {rule.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </Stage>

      <Stage
        category="States"
        subtitle="Initial collapsed"
        title="Default Closed State"
        description="Starts collapsed with zero trailing gap leakage and reveals key/value metadata smoothly when expanded."
        specs={["defaultOpen=false", "data-state='closed'"]}
        surface="ambient"
        height="fit"
      >
        <Collapsible className="border-line bg-section mx-auto flex w-full max-w-lg flex-col rounded-xl border p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <Settings
                aria-hidden="true"
                className="text-primary-ink size-4 shrink-0"
              />
              <Typography
                as="span"
                className="text-foreground truncate text-sm font-semibold"
              >
                Runtime Configuration
              </Typography>
            </div>
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Toggle runtime configuration"
                className="text-foreground-muted hover:text-foreground shrink-0"
              >
                <ChevronRight
                  data-slot="collapsible-chevron"
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200"
                />
              </Button>
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent>
            <div className="border-line mt-3 flex flex-col gap-2 border-t pt-3">
              {TELEMETRY_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 py-1"
                >
                  <Typography
                    as="span"
                    className="text-foreground-muted text-xs"
                  >
                    {row.label}
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground font-mono text-xs"
                  >
                    {row.value}
                  </Typography>
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </Stage>

      <Stage
        category="States"
        subtitle="Initial expanded"
        title="Default Open State"
        description="Opens immediately on mount with the chevron rotated 90 degrees and balanced divider spacing between header and content."
        specs={["defaultOpen=true", "data-state='open'"]}
        surface="flat"
        height="fit"
      >
        <Collapsible
          defaultOpen
          className="border-line bg-card mx-auto flex w-full max-w-lg flex-col rounded-xl border p-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <SlidersHorizontal
                aria-hidden="true"
                className="text-primary-ink size-4 shrink-0"
              />
              <Typography
                as="span"
                className="text-foreground truncate text-sm font-semibold"
              >
                Filter Pipeline Rules
              </Typography>
            </div>
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Toggle filter pipeline rules"
                className="text-foreground-muted hover:text-foreground shrink-0"
              >
                <ChevronRight
                  data-slot="collapsible-chevron"
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200"
                />
              </Button>
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent>
            <div className="border-line mt-3 flex flex-col gap-2 border-t pt-3">
              {PIPELINE_RULES.map((rule) => (
                <div
                  key={rule.label}
                  className="flex items-center justify-between gap-4 py-1"
                >
                  <Typography
                    as="span"
                    className="text-foreground-muted text-xs"
                  >
                    {rule.label}
                  </Typography>
                  <Badge
                    variant={rule.badgeVariant}
                    color={rule.badgeTone}
                    size="xs"
                  >
                    {rule.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </Stage>

      <Stage
        category="States"
        subtitle="Locked interaction"
        title="Disabled State"
        description="Prevents disclosure toggling via pointer or keyboard while presenting a calm muted visual cue."
        specs={["disabled=true", "data-disabled"]}
        surface="ambient"
        height="fit"
      >
        <Collapsible
          disabled
          className="border-line bg-section mx-auto flex w-full max-w-lg flex-col rounded-xl border p-4 opacity-70"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <Lock
                aria-hidden="true"
                className="text-foreground-muted size-4 shrink-0"
              />
              <div className="flex min-w-0 flex-col gap-0.5">
                <Typography
                  as="span"
                  className="text-foreground truncate text-sm font-semibold"
                >
                  Locked Compliance Policy
                </Typography>
                <Typography as="span" className="text-foreground-muted text-xs">
                  Managed by workspace administrator
                </Typography>
              </div>
            </div>
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                disabled
                aria-label="Compliance policy locked"
                className="shrink-0"
              >
                <ChevronRight
                  data-slot="collapsible-chevron"
                  aria-hidden="true"
                  className="size-4"
                />
              </Button>
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent>
            <div className="border-line mt-3 border-t pt-3">
              <Typography as="span" className="text-foreground-muted text-xs">
                Hidden policy rules cannot be toggled while disabled.
              </Typography>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </Stage>

      <ControlledCollapsibleStage />
    </div>
  ),
});
