import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import type { ProgressLoaderStatus, ProgressStep } from "../../types";
import { AscendingStepLoader } from "../../widgets/ascending-step-loader";

const DEPLOY_STEPS: ProgressStep[] = [
  {
    detail: "Checking repository state",
    id: "prepare",
    label: "Prepare environment",
  },
  {
    detail: "Bundling production assets",
    id: "build",
    label: "Compile application",
  },
  {
    detail: "Executing contract tests",
    id: "test",
    label: "Run verification suite",
  },
  {
    detail: "Syncing edge locations",
    id: "publish",
    label: "Publish release",
  },
];

const COMMITTED_TINTS = [
  "primary",
  "secondary",
  "success",
  "warning",
  "destructive",
  "info",
  "emerald",
  "amber",
  "rose",
  "teal",
  "violet",
  "neutral",
  "default",
] as const;

function AscendingWorkflowShowcase() {
  const [stepIndex, setStepIndex] = useState(1);
  const [status, setStatus] = useState<ProgressLoaderStatus>("loading");

  const nextStep = () => {
    setStatus("loading");
    if (stepIndex >= DEPLOY_STEPS.length - 1) {
      setStepIndex(DEPLOY_STEPS.length);
      setStatus("success");
    } else {
      setStepIndex((prev) => prev + 1);
    }
  };

  const failStep = () => {
    setStatus("error");
  };

  const reset = () => {
    setStatus("loading");
    setStepIndex(0);
  };

  return (
    <Card variant="elevated" className="mx-auto w-full max-w-xl">
      <CardContent className="flex flex-col items-center gap-6 py-8">
        <AscendingStepLoader
          steps={DEPLOY_STEPS}
          currentStepIndex={Math.min(stepIndex, DEPLOY_STEPS.length - 1)}
          status={status}
          stepProgress={status === "loading" ? 55 : undefined}
          tint={
            status === "error"
              ? "destructive"
              : status === "success"
                ? "emerald"
                : "primary"
          }
          errorMessage="Compilation failed"
        />

        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button type="button" variant="primary" size="sm" onClick={nextStep}>
            Next Step
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={failStep}
          >
            Simulate Error
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={reset}>
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

const meta = preview.meta({
  ...title("feedback", "progress-loader", "Widgets", "ascending-step-loader"),
  component: AscendingStepLoader,
  tags: ["autodocs"],
  args: {
    steps: DEPLOY_STEPS,
    currentStepIndex: 1,
    status: "loading",
    stepProgress: 55,
    variant: "linear",
    tint: "primary",
    errorMessage: "Compilation failed",
  },
  argTypes: {
    currentStepIndex: {
      control: {
        type: "number",
        min: 0,
        max: DEPLOY_STEPS.length - 1,
        step: 1,
      },
    },
    status: {
      control: "inline-radio",
      options: ["loading", "success", "error"],
    },
    stepProgress: { control: { type: "range", min: 0, max: 100, step: 5 } },
    variant: { control: "inline-radio", options: ["linear", "blocks"] },
    tint: { control: "select", options: [...COMMITTED_TINTS] },
    errorMessage: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="AscendingStepLoader"
      title="Interactive Playground"
      description="Tune current step index, execution status, intra-step progress, progress bar variant, and semantic tint."
      specs={["history deck", "linear | blocks", "loading | success | error"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <AscendingStepLoader {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Workflow"
        subtitle="Interactive step progression"
        title="Ascending History Deck & Active Card"
        description="Advance steps to move completed phases into the faded history deck, simulate a failure state, or reset back to phase one."
        specs={["Next Step", "Simulate Error", "Reset"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <AscendingWorkflowShowcase />
      </Stage>

      <Stage
        category="States"
        subtitle="Terminal states & bar treatments"
        title="Loading, Success, and Error States"
        description="Compare segmented block progress, terminal success summary card, and inline error reporting side by side."
        specs={["blocks", "success", "error"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={3}>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center py-6">
                <AscendingStepLoader
                  steps={DEPLOY_STEPS}
                  currentStepIndex={2}
                  stepProgress={65}
                  variant="blocks"
                  totalBlocks={28}
                  tint="teal"
                />
              </CardContent>
            </Card>

            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center py-6">
                <AscendingStepLoader
                  steps={DEPLOY_STEPS}
                  currentStepIndex={4}
                  status="success"
                  tint="emerald"
                />
              </CardContent>
            </Card>

            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center py-6">
                <AscendingStepLoader
                  steps={DEPLOY_STEPS}
                  currentStepIndex={1}
                  status="error"
                  tint="destructive"
                  errorMessage="Verification check failed"
                />
              </CardContent>
            </Card>
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Compile application...")).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Next Step" }));
    await waitFor(async () => {
      await expect(canvas.getByText("Run verification suite...")).toBeVisible();
    });

    await userEvent.click(
      canvas.getByRole("button", { name: "Simulate Error" }),
    );
    await waitFor(async () => {
      await expect(canvas.getByText("Compilation failed")).toBeVisible();
    });

    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
    await waitFor(async () => {
      await expect(canvas.getByText("Prepare environment...")).toBeVisible();
    });
  },
});
