import * as React from "react";

import { RotateCcw } from "lucide-react";

import {
  Alert,
  AlertAction,
  AlertClose,
  type AlertColor,
  AlertDescription,
  AlertDetails,
  AlertProgress,
  AlertTitle,
  type AlertVariant,
} from "../index";
import { Matrix, Section, Stage, StageItem } from "../../../../storybook/kit";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS: ReadonlyArray<AlertVariant> = [
  "subtle",
  "tint",
  "luminous",
  "solid",
  "outline",
  "left-accent",
];

const THREE_TIERS: ReadonlyArray<AlertVariant> = ["subtle", "tint", "luminous"];

const COLORS: ReadonlyArray<AlertColor> = [
  "neutral",
  "info",
  "success",
  "warning",
  "destructive",
  "primary",
  "secondary",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
];

const meta = preview.meta({
  ...title("feedback", "alert", "Base"),
  component: Alert,
  args: {
    variant: "tint",
    color: "primary" as const,
    size: "md",
    layout: "stacked",
    dismissible: false,
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    color: { control: "select", options: [...COLORS] },
    size: { control: "select", options: ["sm", "md", "lg"] },
    layout: { control: "select", options: ["stacked", "inline"] },
    dismissible: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Base"
      subtitle="Interactive preview"
      title="Alert playground"
      description="Semantic feedback banner with six surface treatments, all 18 palette colors, inline/stacked layouts, countdown timers, frosted circular close chips, and surface-matched collapsible details."
      specs={["6 variants", "18 colors", "borderless luminous"]}
      surface="ambient"
      height="medium"
    >
      <div className="w-full max-w-lg">
        <Alert {...args}>
          <AlertTitle>Status update</AlertTitle>
          <AlertDescription>
            All workspace tokens passed contrast checks across both light and
            dark modes.
          </AlertDescription>
        </Alert>
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Primary ecosystem"
      title="Alert variants"
      description="Compare subtle, tint, luminous, solid, outline, and left-accent surfaces using the primary role."
      specs={[...VARIANTS]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        {VARIANTS.map((variant) => (
          <StageItem key={variant} label={variant}>
            <Alert variant={variant} color="primary" className="w-full">
              <AlertTitle className="capitalize">{variant}</AlertTitle>
              <AlertDescription>
                Consistent icon, title, and description hierarchy.
              </AlertDescription>
            </Alert>
          </StageItem>
        ))}
      </Matrix>
    </Stage>
  ),
});

export const ThreeTierMatrix = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Subtle, tint & luminous"
      title="Three-tier palette matrix"
      description="Every palette color paired across quiet subtle banners, softly bordered tint banners, and borderless layered luminous surfaces."
      specs={["18 colors", "subtle", "tint", "luminous"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid cols="none" gap="lg">
        {COLORS.map((tone) => (
          <Section key={tone} title={tone}>
            <Matrix columns={3}>
              {THREE_TIERS.map((tier) => (
                <Alert key={`${tone}-${tier}`} variant={tier} color={tone}>
                  <AlertTitle className="capitalize">{tier}</AlertTitle>
                  <AlertDescription>
                    Balanced {tone} surface with matching icon and hierarchy.
                  </AlertDescription>
                </Alert>
              ))}
            </Matrix>
          </Section>
        ))}
      </Grid>
    </Stage>
  ),
});

export const InlineBanners = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Layout"
      subtitle="Compact single-line strips"
      title="Inline alerts"
      description="Single-row banners suited for headers, toolbars, and compact status announcements."
      specs={["layout='inline'", "dismissible", "actions"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid cols="none" gap="lg">
        <Section title="Semantic strip variants">
          <Grid cols="none" gap="none" className="gap-3">
            <Alert variant="subtle" color="info" layout="inline">
              <AlertTitle>Update ready</AlertTitle>
              <AlertDescription>
                Version 2.4 is staged and ready to install on restart.
              </AlertDescription>
              <AlertAction>
                <Button variant="info-tint" size="xs">
                  Restart
                </Button>
              </AlertAction>
            </Alert>
            <Alert variant="tint" color="success" layout="inline" dismissible>
              <AlertTitle>Saved</AlertTitle>
              <AlertDescription>
                All changes are synced across active sessions.
              </AlertDescription>
            </Alert>
            <Alert variant="luminous" color="warning" layout="inline">
              <AlertTitle>Rate limit</AlertTitle>
              <AlertDescription>
                Approaching 85% of the hourly request allowance.
              </AlertDescription>
              <AlertAction>
                <Button variant="warning-tint" size="xs">
                  Details
                </Button>
              </AlertAction>
            </Alert>
            <Alert
              variant="outline"
              color="destructive"
              layout="inline"
              dismissible
            >
              <AlertTitle>Action needed</AlertTitle>
              <AlertDescription>
                Verification failed for the last uploaded file.
              </AlertDescription>
              <AlertAction>
                <Button variant="destructive-tint" size="xs">
                  Retry
                </Button>
              </AlertAction>
            </Alert>
          </Grid>
        </Section>
      </Grid>
    </Stage>
  ),
});

function TimerShowcase() {
  const [runId, setRunId] = React.useState(0);
  const [dismissed, setDismissed] = React.useState<Record<string, boolean>>({});

  const resetAll = () => {
    setDismissed({});
    setRunId((id) => id + 1);
  };

  const timerRoles: ReadonlyArray<{
    tone: AlertColor;
    title: string;
    description: string;
    duration: number;
  }> = [
    {
      tone: "info",
      title: "Session synced",
      description: "Hover to pause the 6-second auto-dismiss countdown.",
      duration: 6000,
    },
    {
      tone: "success",
      title: "Export complete",
      description: "Archive prepared successfully. Auto-clears in 8 seconds.",
      duration: 8000,
    },
    {
      tone: "warning",
      title: "Pending confirmation",
      description: "Draft expires shortly unless saved. Hover to inspect.",
      duration: 10000,
    },
  ];

  return (
    <Grid cols="none" gap="lg">
      <div className="flex items-center justify-between gap-4">
        <Typography variant="subtext" color="muted">
          Hover any countdown banner to pause its progress bar.
        </Typography>
        <Button variant="outline" size="xs" onClick={resetAll}>
          <RotateCcw aria-hidden="true" className="size-3.5" />
          Reset timers
        </Button>
      </div>
      <Grid cols="none" gap="none" className="gap-3">
        {timerRoles.map((item) =>
          dismissed[item.tone] ? (
            <div
              key={`${item.tone}-${runId}-done`}
              className="bg-section border-line text-section-foreground-muted flex items-center justify-between rounded-xl border border-dashed px-4 py-3 text-xs"
            >
              <Typography variant="caption" color="inherit">
                {item.title} dismissed
              </Typography>
              <Button
                variant="ghost"
                size="xs"
                onClick={() =>
                  setDismissed((prev) => ({ ...prev, [item.tone]: false }))
                }
              >
                Restore
              </Button>
            </div>
          ) : (
            <Alert
              key={`${item.tone}-${runId}`}
              variant="luminous"
              color={item.tone}
              duration={item.duration}
              pauseOnHover
              dismissible
              onDismiss={() =>
                setDismissed((prev) => ({ ...prev, [item.tone]: true }))
              }
            >
              <AlertTitle>{item.title}</AlertTitle>
              <AlertDescription>{item.description}</AlertDescription>
            </Alert>
          ),
        )}
      </Grid>
      <Section title="Deterministic progress bars">
        <Matrix columns={2}>
          <Alert variant="tint" color="primary">
            <AlertTitle>Uploading files</AlertTitle>
            <AlertDescription>
              64% complete · 4 of 6 items processed.
            </AlertDescription>
            <AlertProgress value={64} />
          </Alert>
          <Alert variant="subtle" color="violet">
            <AlertTitle>Indexing content</AlertTitle>
            <AlertDescription>
              88% complete · preparing search preview.
            </AlertDescription>
            <AlertProgress value={88} />
          </Alert>
        </Matrix>
      </Section>
    </Grid>
  );
}

export const ProgressTimers = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Auto-dismiss & progress"
      title="Timer alerts"
      description="Live countdown alerts that pause on hover alongside deterministic progress bars."
      specs={["duration", "pauseOnHover", "AlertProgress"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <TimerShowcase />
    </Stage>
  ),
});

export const CloseAndActions = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Frosted close chips & controls"
      title="Close buttons and actions"
      description="Role-matched frosted dismiss controls paired with themed primary actions and quiet secondary controls."
      specs={["AlertClose", "AlertAction"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid cols="none" gap="lg">
        <Section title="Frosted close buttons">
          <Matrix columns={2}>
            {(["info", "success", "warning", "destructive"] as const).map(
              (tone) => (
                <Alert key={tone} variant="luminous" color={tone} dismissible>
                  <AlertTitle className="capitalize">{tone} notice</AlertTitle>
                  <AlertDescription>
                    Circular frosted dismiss chip tinted to match the role.
                  </AlertDescription>
                </Alert>
              ),
            )}
          </Matrix>
        </Section>
        <Section title="Themed action buttons & secondary controls">
          <Matrix columns={2}>
            <Alert variant="tint" color="primary">
              <AlertTitle>New template available</AlertTitle>
              <AlertDescription>
                Apply the updated layout defaults to this project.
              </AlertDescription>
              <AlertAction>
                <Button variant="primary" size="xs">
                  Apply update
                </Button>
                <Button variant="secondary" size="xs">
                  Dismiss
                </Button>
              </AlertAction>
              <AlertClose />
            </Alert>
            <Alert variant="tint" color="destructive">
              <AlertTitle>Unsaved changes detected</AlertTitle>
              <AlertDescription>
                Save your progress before closing this workspace tab.
              </AlertDescription>
              <AlertAction>
                <Button variant="destructive" size="xs">
                  Discard
                </Button>
                <Button variant="destructive-tint" size="xs">
                  Keep editing
                </Button>
              </AlertAction>
              <AlertClose />
            </Alert>
            <Alert variant="luminous" color="success">
              <AlertTitle>Verification passed</AlertTitle>
              <AlertDescription>
                All checks succeeded with zero contrast warnings.
              </AlertDescription>
              <AlertAction>
                <Button variant="success" size="xs">
                  Continue
                </Button>
                <Button variant="success-tint" size="xs">
                  View report
                </Button>
              </AlertAction>
              <AlertClose />
            </Alert>
            <Alert variant="luminous" color="warning">
              <AlertTitle>Scheduled maintenance</AlertTitle>
              <AlertDescription>
                Read-only mode begins shortly while indexes refresh.
              </AlertDescription>
              <AlertAction>
                <Button variant="warning" size="xs">
                  Acknowledge
                </Button>
                <Button variant="warning-tint" size="xs">
                  Schedule
                </Button>
              </AlertAction>
              <AlertClose />
            </Alert>
          </Matrix>
        </Section>
      </Grid>
    </Stage>
  ),
});

export const CollapsibleDetails = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Expandable diagnostics"
      title="Alerts with details"
      description="AlertDetails panels harmonize with each alert surface across tint, luminous, subtle, and solid treatments."
      specs={["AlertDetails", "surface-matched"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        <Alert variant="tint" color="info" dismissible>
          <AlertTitle>Import completed with notes</AlertTitle>
          <AlertDescription>
            42 items imported cleanly. Expand details to review skipped entries.
          </AlertDescription>
          <AlertDetails summary="View summary">
            <Typography variant="fineprint" family="mono" color="inherit">
              imported: 42 · skipped: 2 · errors: 0
            </Typography>
          </AlertDetails>
        </Alert>
        <Alert variant="luminous" color="destructive" dismissible>
          <AlertTitle>Validation failed</AlertTitle>
          <AlertDescription>
            Two fields require correction before submitting the request.
          </AlertDescription>
          <AlertDetails summary="Inspect field log">
            <Typography variant="fineprint" family="mono" color="inherit">
              field.email: invalid format{"\n"}
              field.name: minimum length 2
            </Typography>
          </AlertDetails>
        </Alert>
        <Alert variant="subtle" color="violet" dismissible>
          <AlertTitle>Indexing complete</AlertTitle>
          <AlertDescription>
            Search index updated cleanly with zero skipped records.
          </AlertDescription>
          <AlertDetails summary="View timing">
            <Typography variant="fineprint" family="mono" color="inherit">
              records: 1,280 · duration: 420ms
            </Typography>
          </AlertDetails>
        </Alert>
        <Alert variant="solid" color="success" dismissible>
          <AlertTitle>Verification passed</AlertTitle>
          <AlertDescription>
            All checks succeeded across both light and dark themes.
          </AlertDescription>
          <AlertDetails summary="Show report">
            <Typography variant="fineprint" family="mono" color="inherit">
              contrast: ok · tokens: 175 · issues: 0
            </Typography>
          </AlertDetails>
        </Alert>
      </Matrix>
    </Stage>
  ),
});
