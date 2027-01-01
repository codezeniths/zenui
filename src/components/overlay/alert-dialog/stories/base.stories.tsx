import {
  AlertTriangle,
  CheckCircle2,
  Info,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  type AlertDialogSize,
  AlertDialogTitle,
  AlertDialogTrigger,
  type AlertDialogVariant,
} from "../index";
import { Matrix, Section, Stage, StageItem } from "../../../../storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

interface AlertDialogShowcaseItem {
  variant: AlertDialogVariant;
  label: string;
  triggerLabel: string;
  triggerVariant: "primary" | "success" | "warning" | "info" | "destructive";
  actionLabel: string;
  cancelLabel: string;
  heading: string;
  body: string;
  pairing: string;
  icon: typeof Sparkles;
}

const VARIANT_ITEMS: ReadonlyArray<AlertDialogShowcaseItem> = [
  {
    variant: "default",
    label: "Default (Primary)",
    triggerLabel: "Publish draft",
    triggerVariant: "primary",
    actionLabel: "Publish",
    cancelLabel: "Keep editing",
    heading: "Publish changes to workspace?",
    body: "Published updates become visible to all collaborators immediately.",
    pairing: "primary + secondary",
    icon: Sparkles,
  },
  {
    variant: "info",
    label: "Info",
    triggerLabel: "Sync settings",
    triggerVariant: "info",
    actionLabel: "Continue",
    cancelLabel: "Not now",
    heading: "Apply shared preferences?",
    body: "Your display layout and notification defaults will align with the team preset.",
    pairing: "info + info-tint",
    icon: Info,
  },
  {
    variant: "success",
    label: "Success",
    triggerLabel: "Mark complete",
    triggerVariant: "success",
    actionLabel: "Approve",
    cancelLabel: "Review again",
    heading: "Finalize review cycle?",
    body: "All required checklist items are verified and ready to lock.",
    pairing: "success + success-tint",
    icon: CheckCircle2,
  },
  {
    variant: "warning",
    label: "Warning",
    triggerLabel: "Reset filters",
    triggerVariant: "warning",
    actionLabel: "Reset",
    cancelLabel: "Keep filters",
    heading: "Clear active filter set?",
    body: "Saved view adjustments will revert to their default thresholds.",
    pairing: "warning + warning-tint",
    icon: AlertTriangle,
  },
  {
    variant: "destructive",
    label: "Destructive",
    triggerLabel: "Delete record",
    triggerVariant: "destructive",
    actionLabel: "Delete",
    cancelLabel: "Cancel",
    heading: "Confirm permanent deletion",
    body: "This removes the selected record and its revision history permanently.",
    pairing: "destructive + destructive-tint",
    icon: ShieldAlert,
  },
];

const SIZES: ReadonlyArray<AlertDialogSize> = ["sm", "default", "lg"];

const meta = preview.meta({
  ...title("overlay", "alert-dialog", "Base"),
  component: AlertDialog,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Base"
      subtitle="Interactive preview"
      title="AlertDialog playground"
      description="Blocking confirmation modal that propagates variant context to media icon framing, primary action, and supporting cancel button."
      specs={["default", "info", "success", "warning", "destructive"]}
      surface="ambient"
      height="medium"
    >
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="primary">Publish draft</Button>
        </AlertDialogTrigger>
        <AlertDialogContent variant="default">
          <AlertDialogHeader>
            <AlertDialogMedia>
              <Sparkles aria-hidden="true" className="size-5" />
            </AlertDialogMedia>
            <AlertDialogTitle>Publish changes to workspace?</AlertDialogTitle>
            <AlertDialogDescription>
              Published updates become visible to all collaborators immediately.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Publish</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Semantic confirmation roles"
      title="AlertDialog variants"
      description="Each confirmation tone propagates automatically to media icon framing and action/cancel pairings (primary + secondary, status + status-tint)."
      specs={["context-propagated", "card-aligned pairings"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid cols="none" gap="lg">
        {VARIANT_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Section key={item.variant} title={item.label}>
              <div className="bg-section border-line flex flex-col justify-between gap-4 rounded-xl border p-5 sm:flex-row sm:items-center">
                <Grid cols="none" gap="none" className="gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Typography variant="label" color="heading">
                      {item.heading}
                    </Typography>
                    <Badge
                      size="xs"
                      variant="tint"
                      color={
                        item.variant === "default" ? "primary" : item.variant
                      }
                    >
                      {item.pairing}
                    </Badge>
                  </div>
                  <Typography
                    variant="subtext"
                    className="text-section-foreground-muted"
                  >
                    {item.body}
                  </Typography>
                </Grid>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant={item.triggerVariant} size="sm">
                      {item.triggerLabel}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent variant={item.variant}>
                    <AlertDialogHeader>
                      <AlertDialogMedia>
                        <Icon aria-hidden="true" className="size-5" />
                      </AlertDialogMedia>
                      <AlertDialogTitle>{item.heading}</AlertDialogTitle>
                      <AlertDialogDescription>
                        {item.body}
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>{item.cancelLabel}</AlertDialogCancel>
                      <AlertDialogAction>{item.actionLabel}</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </Section>
          );
        })}
      </Grid>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Responsive width presets"
      title="AlertDialog sizes"
      description="Compare compact, default, and roomy modal widths for confirmation copy."
      specs={["sm", "default", "lg"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={3}>
        {SIZES.map((size) => (
          <StageItem key={size} label={size}>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm" className="capitalize">
                  Open {size}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent size={size} variant="info">
                <AlertDialogHeader>
                  <AlertDialogMedia>
                    <Info aria-hidden="true" className="size-5" />
                  </AlertDialogMedia>
                  <AlertDialogTitle className="capitalize">
                    {size} confirmation
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    Review the details carefully before continuing with this
                    confirmation step.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Dismiss</AlertDialogCancel>
                  <AlertDialogAction>Confirm</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </StageItem>
        ))}
      </Matrix>
    </Stage>
  ),
});
