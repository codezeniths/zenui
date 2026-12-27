import { expect, userEvent, waitFor, within } from "storybook/test";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Section, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "../../button";
import { fixtures } from "#storybook/fixtures";
import preview from "#.storybook/preview";
import type { StatusSpinnerVariant } from "../../../../feedback/spinner/widgets/status-spinner";
import { title } from "#storybook/title";

import {
  StatusButton,
  type StatusButtonState,
} from "../../widgets/status-button";

const STATES: readonly StatusButtonState[] = [
  "idle",
  "loading",
  "success",
  "error",
  "warning",
];
const SPINNER_VARIANTS: readonly StatusSpinnerVariant[] = [
  "morph",
  "pathDraw",
  "elasticPop",
  "flipStamp",
];
const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

const TRANSITION_DELAY_MS = 800;

function usePendingTimeout() {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearPending = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const schedule = useCallback(
    (callback: () => void, delayMs: number) => {
      clearPending();
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        callback();
      }, delayMs);
    },
    [clearPending],
  );

  useEffect(() => clearPending, [clearPending]);

  return { clearPending, schedule };
}

function OutcomeDemos() {
  const [successStatus, setSuccessStatus] = useState<StatusButtonState>("idle");
  const [warningStatus, setWarningStatus] = useState<StatusButtonState>("idle");
  const [errorStatus, setErrorStatus] = useState<StatusButtonState>("idle");

  const successTimer = usePendingTimeout();
  const warningTimer = usePendingTimeout();
  const errorTimer = usePendingTimeout();

  const runSuccess = () => {
    setSuccessStatus("loading");
    successTimer.schedule(
      () => setSuccessStatus("success"),
      TRANSITION_DELAY_MS,
    );
  };

  const resetSuccess = () => {
    successTimer.clearPending();
    setSuccessStatus("idle");
  };

  const runWarning = () => {
    setWarningStatus("loading");
    warningTimer.schedule(
      () => setWarningStatus("warning"),
      TRANSITION_DELAY_MS,
    );
  };

  const runError = () => {
    setErrorStatus("loading");
    errorTimer.schedule(() => setErrorStatus("error"), TRANSITION_DELAY_MS);
  };

  return (
    <Matrix columns={3}>
      <Section
        title="Success flow"
        description="Click to run loading then settle on success with a morphing checkmark."
      >
        <div
          data-flow="status-success-demo"
          className="flex flex-wrap items-center gap-2"
        >
          <StatusButton
            status={successStatus}
            statusText={{
              loading: "Saving...",
              success: "Saved",
            }}
            autoResetDelay={false}
            onClick={runSuccess}
          >
            Save changes
          </StatusButton>
          <Button
            size="xs"
            variant="ghost"
            disabled={successStatus === "idle"}
            onClick={resetSuccess}
          >
            Reset
          </Button>
        </div>
      </Section>

      <Section
        title="Warning flow"
        description="Settles on warning with a draining countdown ring back to idle, or click to acknowledge."
      >
        <StatusButton
          status={warningStatus}
          statusText={{
            loading: "Checking...",
            warning: "Review — Dismiss",
          }}
          onClick={runWarning}
          onRetry={() => {
            warningTimer.clearPending();
            setWarningStatus("idle");
          }}
          onReset={() => {
            warningTimer.clearPending();
            setWarningStatus("idle");
          }}
        >
          Publish draft
        </StatusButton>
      </Section>

      <Section
        title="Error flow"
        description="Settles on error with a draining countdown ring back to idle, or click to retry."
      >
        <StatusButton
          status={errorStatus}
          statusText={{
            loading: "Syncing...",
            error: "Failed — Retry",
          }}
          onClick={runError}
          onRetry={runError}
          onReset={() => {
            errorTimer.clearPending();
            setErrorStatus("idle");
          }}
        >
          Sync records
        </StatusButton>
      </Section>
    </Matrix>
  );
}

function InteractiveCycle() {
  const [status, setStatus] = useState<StatusButtonState>("idle");
  const { clearPending, schedule } = usePendingTimeout();

  const triggerDeploy = () => {
    setStatus("loading");
    schedule(() => setStatus("success"), TRANSITION_DELAY_MS);
  };

  const jumpToState = (next: StatusButtonState) => {
    clearPending();
    setStatus(next);
  };

  return (
    <div data-flow="status-cycle" className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-3">
        <StatusButton
          status={status}
          statusText={{
            loading: "Deploying...",
            success: "Deployed",
            error: "Failed — Retry",
            warning: "Warning — Dismiss",
          }}
          autoResetDelay={false}
          onClick={triggerDeploy}
          onRetry={triggerDeploy}
          onReset={() => jumpToState("idle")}
        >
          Deploy service
        </StatusButton>
        <Badge variant="tint" color="primary" size="sm">
          {status}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {STATES.map((next) => (
          <Button
            key={next}
            size="xs"
            variant={status === next ? "secondary" : "outline"}
            onClick={() => jumpToState(next)}
          >
            {next}
          </Button>
        ))}
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "status-button"),
  component: StatusButton,
  tags: ["autodocs"],
  args: {
    children: fixtures.actions.save,
    status: "idle",
    spinnerVariant: "morph",
    variant: "primary",
    size: "md",
    width: "auto",
    disabled: false,
    autoResetDelay: false,
  },
  argTypes: {
    children: { control: "text" },
    status: {
      control: "select",
      options: STATES,
    },
    spinnerVariant: {
      control: "select",
      options: SPINNER_VARIANTS,
    },
    variant: {
      control: "select",
      options: ["primary", "secondary", "outline", "subtle", "destructive"],
    },
    size: {
      control: "select",
      options: SIZES,
    },
    width: {
      control: "select",
      options: ["auto", "full"],
    },
    disabled: { control: "boolean" },
    autoResetDelay: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="StatusButton"
      title="Interactive Playground"
      description="Composes StatusSpinner with semantic tint variants, radial countdown draining, and interactive retry flows."
      specs={["idle", "loading", "success", "error", "warning"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <StatusButton
        {...args}
        statusText={{
          loading: "Saving...",
          success: fixtures.messages.saved,
          error: fixtures.messages.error,
          warning: "Review required",
        }}
      />
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Flows"
        subtitle="Click-to-animate outcomes"
        title="Click-to-Animate Outcome Demos"
        description="Click any button directly to run an 800ms loading transition into success, warning, or error with semantic tinting and radial countdown rings."
        specs={["success", "warning", "error", "800ms loading"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="py-6">
            <OutcomeDemos />
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Lifecycle"
        subtitle="Interactive state cycle"
        title="Manual State Controls & Live Async Cycle"
        description="Click the main button to run loading → success, or use the state buttons below to jump straight to any state immediately."
        specs={["autoResetDelay", "onRetry", "aria-live"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardHeader>
            <CardTitle>Interactive State Cycle</CardTitle>
            <CardDescription>
              Inspect StatusSpinner morphing, disabled locking on
              loading/success, and interactive retry on error/warning.
            </CardDescription>
          </CardHeader>
          <CardContent className="py-6">
            <InteractiveCycle />
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Snapshots"
        subtitle="All 5 states + disabled"
        title="Side-by-Side State Comparison"
        description="Notice loading, success, warning, and error stay vibrant while an explicitly disabled idle button dims to indicate unavailability."
        specs={["idle", "loading", "success", "error", "warning", "disabled"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardHeader>
            <CardTitle>All Outcome States</CardTitle>
            <CardDescription>
              Static snapshot of every state with auto-reset disabled alongside
              an explicitly disabled idle button.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-3 py-6">
            <StatusButton status="idle">Save</StatusButton>
            <StatusButton
              status="loading"
              statusText={{ loading: "Saving..." }}
            >
              Save
            </StatusButton>
            <StatusButton status="success" statusText={{ success: "Saved" }}>
              Save
            </StatusButton>
            <StatusButton
              status="error"
              autoResetDelay={false}
              statusText={{ error: "Retry" }}
            >
              Save
            </StatusButton>
            <StatusButton
              status="warning"
              autoResetDelay={false}
              statusText={{ warning: "Check" }}
            >
              Save
            </StatusButton>
            <StatusButton status="idle" disabled>
              Disabled
            </StatusButton>
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const cycleScope = canvasElement.querySelector<HTMLElement>(
      '[data-flow="status-cycle"]',
    );
    await expect(cycleScope).not.toBeNull();
    const cycleRegion = within(cycleScope as HTMLElement);
    await userEvent.click(cycleRegion.getByRole("button", { name: "success" }));
    const deployed = await cycleRegion.findByRole("button", {
      name: "Deployed",
    });
    await expect(deployed).toBeDisabled();
    await userEvent.click(cycleRegion.getByRole("button", { name: "error" }));
    const retry = await cycleRegion.findByRole("button", {
      name: "Failed — Retry",
    });
    await expect(retry).toBeEnabled();

    const successScope = canvasElement.querySelector<HTMLElement>(
      '[data-flow="status-success-demo"]',
    );
    await expect(successScope).not.toBeNull();
    const successRegion = within(successScope as HTMLElement);
    const trigger = successRegion.getByRole("button", { name: "Save changes" });
    await userEvent.click(trigger);
    await waitFor(async () => {
      await expect(trigger).toHaveAttribute("data-status", "loading");
    });
    await waitFor(
      async () => {
        await expect(trigger).toHaveAttribute("data-status", "success");
        await expect(trigger).toBeDisabled();
      },
      { timeout: 2500 },
    );
  },
});
