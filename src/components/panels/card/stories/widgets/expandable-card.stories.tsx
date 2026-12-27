import { CardDescription, CardTitle } from "../../index";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { fixtures } from "#storybook/fixtures";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  Expandable,
  ExpandableCard,
  ExpandableCardContent,
  ExpandableCardFooter,
  ExpandableCardHeader,
  ExpandableContent,
  ExpandableTrigger,
} from "../../widgets/expandable-card";

const PRESETS = ["slide-down", "slide-up", "fade"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Widgets", "expandable-card"),
  component: Expandable,
  tags: ["autodocs"],
  args: {
    defaultExpanded: false,
    transitionDuration: 0.35,
    expandDirection: "vertical",
  },
  argTypes: {
    defaultExpanded: { control: "boolean" },
    transitionDuration: {
      control: { type: "number", min: 0.1, max: 1, step: 0.05 },
    },
    expandDirection: {
      control: "inline-radio",
      options: ["vertical", "horizontal", "both"],
    },
  },
});

export default meta;

export const Playground = meta.story({
  args: {
    children: null,
  },
  parameters: { controls: { exclude: ["children"] } },
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="ExpandableCard"
      title="Interactive Playground"
      description="Toggle supporting detail panels smoothly with keyboard-accessible aria-expanded state and AnimatePresence."
      specs={["aria-expanded", "AnimatePresence", "reduced-motion safe"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <Expandable
        defaultExpanded={args.defaultExpanded ?? false}
        transitionDuration={args.transitionDuration ?? 0.35}
        expandDirection={args.expandDirection ?? "vertical"}
        className="w-full max-w-md"
      >
        {({ isExpanded }) => (
          <ExpandableCard>
            <ExpandableCardHeader>
              <div className="flex items-start justify-between gap-2">
                <CardTitle>{fixtures.report.title}</CardTitle>
                <Badge
                  variant="tint"
                  color={isExpanded ? "success" : "primary"}
                  size="sm"
                >
                  {isExpanded ? "Expanded" : "Compact"}
                </Badge>
              </div>
              <CardDescription>
                Updated {fixtures.report.updated}
              </CardDescription>
            </ExpandableCardHeader>
            <ExpandableCardContent>
              <Typography variant="subtext" color="muted">
                Summary stays compact until the user requests full release
                notes.
              </Typography>
              <ExpandableContent className="mt-3">
                <div className="border-line bg-card-inset space-y-1.5 rounded-md border p-3">
                  <Typography variant="caption" color="heading">
                    Detailed breakdown
                  </Typography>
                  <Typography variant="fineprint" color="muted">
                    {fixtures.report.count} verified items ready for review with
                    zero regressions.
                  </Typography>
                </div>
              </ExpandableContent>
            </ExpandableCardContent>
            <ExpandableCardFooter className="justify-end">
              <ExpandableTrigger size="sm" variant="secondary">
                {isExpanded ? "Dismiss details" : "Expand details"}
              </ExpandableTrigger>
            </ExpandableCardFooter>
          </ExpandableCard>
        )}
      </Expandable>
    </Stage>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Expand details" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await waitFor(async () => {
      await expect(canvas.getByText("Detailed breakdown")).toBeVisible();
    });
    const dismiss = canvas.getByRole("button", { name: "Dismiss details" });
    await expect(dismiss).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(dismiss);
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Expand details" }),
      ).toHaveAttribute("aria-expanded", "false");
    });
  },
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Presets"
        subtitle="Content reveal presets"
        title="Slide-Down, Slide-Up & Fade Trays"
        description="Compare AnimatePresence entrance choreography across expanded cards."
        specs={["slide-down", "slide-up", "fade"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={3}>
            {PRESETS.map((preset) => (
              <Expandable key={preset} defaultExpanded>
                {({ isExpanded }) => (
                  <ExpandableCard>
                    <ExpandableCardHeader>
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle>{preset}</CardTitle>
                        <Badge variant="tint" color="primary" size="xs">
                          preset
                        </Badge>
                      </div>
                      <CardDescription>Reveal direction</CardDescription>
                    </ExpandableCardHeader>
                    <ExpandableCardContent>
                      <ExpandableContent preset={preset}>
                        <div className="border-line bg-card-inset rounded-md border p-3">
                          <Typography variant="fineprint" color="muted">
                            Tray animates opacity and height smoothly using{" "}
                            {preset}.
                          </Typography>
                        </div>
                      </ExpandableContent>
                    </ExpandableCardContent>
                    <ExpandableCardFooter className="justify-end">
                      <ExpandableTrigger size="sm" variant="ghost">
                        {isExpanded ? `Hide ${preset}` : `Show ${preset}`}
                      </ExpandableTrigger>
                    </ExpandableCardFooter>
                  </ExpandableCard>
                )}
              </Expandable>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Layouts"
        subtitle="Variants & densities"
        title="Expanded Layouts Across Base Variants"
        description="ExpandableCard wraps the base Card directly for cohesive surface hierarchy."
        specs={["default / elevated / outline", "defaultExpanded"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={3}>
            {(["default", "elevated", "outline"] as const).map((variant) => (
              <Expandable key={variant}>
                {({ isExpanded }) => (
                  <ExpandableCard variant={variant}>
                    <ExpandableCardHeader>
                      <CardTitle className="capitalize">{variant}</CardTitle>
                      <CardDescription>Base card surface</CardDescription>
                    </ExpandableCardHeader>
                    <ExpandableCardContent>
                      <Typography variant="subtext" color="muted">
                        Click toggle to reveal extended metadata.
                      </Typography>
                      <ExpandableContent className="mt-3">
                        <div className="border-line bg-card-inset rounded-md border p-3">
                          <Typography variant="fineprint" color="muted">
                            Expanded detail region inherits card typography and
                            spacing.
                          </Typography>
                        </div>
                      </ExpandableContent>
                    </ExpandableCardContent>
                    <ExpandableCardFooter className="justify-end">
                      <ExpandableTrigger size="sm" variant="secondary">
                        {isExpanded ? `Collapse ${variant}` : `Open ${variant}`}
                      </ExpandableTrigger>
                    </ExpandableCardFooter>
                  </ExpandableCard>
                )}
              </Expandable>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const hideBtn = canvas.getByRole("button", { name: "Hide slide-down" });
    await expect(hideBtn).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(hideBtn);
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Show slide-down" }),
      ).toHaveAttribute("aria-expanded", "false");
    });

    const openElevated = canvas.getByRole("button", { name: "Open elevated" });
    await userEvent.click(openElevated);
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Collapse elevated" }),
      ).toHaveAttribute("aria-expanded", "true");
    });
  },
});
