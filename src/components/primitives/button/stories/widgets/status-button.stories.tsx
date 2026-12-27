import { expect, userEvent, within } from "storybook/test";
import { useState } from "react";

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
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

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
const SPINNER_VARIANTS = ["morph", "scale", "blur", "flip", "fade"] as const;
const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;

function InteractiveCycle() {
  const [status, setStatus] = useState<StatusButtonState>("idle");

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
          onClick={() => setStatus("loading")}
          onRetry={() => setStatus("loading")}
          onReset={() => setStatus("idle")}
        >
          Deploy service
        </StatusButton>
        <Badge variant="subtle" color="primary" size="sm">
          {status}
        </Badge>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {STATES.map((next) => (
          <Button
            key={next}
            size="xs"
            variant={status === next ? "secondary" : "outline"}
            onClick={() => setStatus(next)}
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
        category="Lifecycle"
        subtitle="All 5 states + interactive cycle"
        title="Async Lifecycle & Retry Controls"
        description="Switch between states to inspect StatusSpinner morphing, disabled locking on loading/success, and interactive retry on error/warning."
        specs={["autoResetDelay", "onRetry", "aria-live"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardHeader>
            <CardTitle>Interactive State Cycle</CardTitle>
            <CardDescription>
              Use the controls below to cycle every status state live.
            </CardDescription>
          </CardHeader>
          <CardContent className="py-6">
            <InteractiveCycle />
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Matrix"
        subtitle="Static snapshots & sizes"
        title="States, Disabled & Size Ladder"
        description="Notice loading and success remain vibrant while an explicitly disabled idle button dims to indicate unavailability."
        specs={["xs–xl", "disabled idle", "tint variants"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="py-6">
            <Matrix columns={2}>
              <Section
                title="All outcome states"
                description="Snapshot of every state with auto-reset disabled."
              >
                <div className="flex flex-wrap items-center gap-3">
                  <StatusButton status="idle">Save</StatusButton>
                  <StatusButton
                    status="loading"
                    statusText={{ loading: "Saving..." }}
                  >
                    Save
                  </StatusButton>
                  <StatusButton
                    status="success"
                    statusText={{ success: "Saved" }}
                  >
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
                </div>
              </Section>
              <Section
                title="Size ladder"
                description="Spinner diameter scales cleanly from xs to xl."
              >
                <div className="flex flex-wrap items-end gap-3">
                  {SIZES.map((size) => (
                    <div
                      key={size}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <StatusButton
                        size={size}
                        status="success"
                        statusText={{ success: "Done" }}
                      >
                        Save
                      </StatusButton>
                      <Typography
                        as="span"
                        color="subtle"
                        className="font-mono text-xs uppercase"
                      >
                        {size}
                      </Typography>
                    </div>
                  ))}
                </div>
              </Section>
            </Matrix>
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector<HTMLElement>(
      '[data-flow="status-cycle"]',
    );
    await expect(scope).not.toBeNull();
    const region = within(scope as HTMLElement);
    await userEvent.click(region.getByRole("button", { name: "success" }));
    await expect(
      region.getByRole("button", { name: "Deployed" }),
    ).toBeDisabled();
    await userEvent.click(region.getByRole("button", { name: "error" }));
    await expect(
      region.getByRole("button", { name: "Failed — Retry" }),
    ).toBeEnabled();
  },
});
