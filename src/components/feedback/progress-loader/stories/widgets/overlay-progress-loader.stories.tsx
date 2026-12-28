import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { CircularProgressLoader } from "../../widgets/circular-progress-loader";
import { OverlayProgressLoader } from "../../widgets/overlay-progress-loader";

function OverlayContainerFlowShowcase() {
  const [open, setOpen] = useState(true);

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-4">
      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant={open ? "secondary" : "primary"}
          size="sm"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? "Dismiss Overlay" : "Show Overlay"}
        </Button>
        <Badge variant="surface" size="xs" className="font-mono">
          scope=&quot;container&quot;
        </Badge>
      </div>

      <Card
        variant="section"
        className="relative min-h-72 w-full overflow-hidden"
      >
        <CardContent className="flex flex-col gap-3 p-6">
          <Typography variant="label" className="text-foreground-emphasis">
            Release dashboard
          </Typography>
          <Typography variant="subtext" color="muted">
            Scoped container content sits beneath the overlay blocker while
            deployment operations finalize.
          </Typography>
        </CardContent>

        <OverlayProgressLoader open={open} scope="container">
          <div className="flex flex-col items-center gap-4 text-center">
            <CircularProgressLoader
              value={76}
              size="md"
              tint="primary"
              variant="glow"
              label="Syncing"
            />
            <div className="flex flex-col gap-1">
              <Typography variant="label" className="text-foreground-emphasis">
                Synchronizing workspace
              </Typography>
              <Typography variant="caption" color="muted">
                Updating cached artifacts and manifests.
              </Typography>
            </div>
          </div>
        </OverlayProgressLoader>
      </Card>
    </div>
  );
}

const meta = preview.meta({
  ...title("feedback", "progress-loader", "Widgets", "overlay-progress-loader"),
  component: OverlayProgressLoader,
  tags: ["!autodocs"],
  args: {
    open: true,
    scope: "container",
    "aria-label": "Progress overlay",
  },
  argTypes: {
    open: { control: "boolean" },
    scope: { control: "inline-radio", options: ["container", "fullscreen"] },
    "aria-label": { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Overlay Progress Loader",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Widgets"
        subtitle="OverlayProgressLoader"
        title="Interactive Playground"
        description="Toggle open state and switch between container-scoped status overlay and fullscreen modal dialog."
        specs={[
          "container | fullscreen",
          "motion/react",
          "role=status | dialog",
        ]}
        surface="ambient"
        align="stretch"
        height="medium"
      >
        <Card
          variant="section"
          className="relative mx-auto min-h-72 w-full max-w-xl overflow-hidden"
        >
          <CardContent className="flex flex-col gap-2 p-6">
            <Typography variant="label" className="text-foreground-emphasis">
              Host panel
            </Typography>
            <Typography variant="subtext" color="muted">
              Background content remains visible beneath the semantic scrim and
              blur layer when open is true.
            </Typography>
          </CardContent>
          <OverlayProgressLoader {...args}>
            <div className="flex flex-col items-center gap-3 text-center">
              <CircularProgressLoader
                value={64}
                size="md"
                tint="primary"
                label="Loading"
              />
              <Typography variant="caption" color="muted">
                Applying configuration updates…
              </Typography>
            </div>
          </OverlayProgressLoader>
        </Card>
      </Stage>

      <Stage
        category="Trigger & Dismiss"
        subtitle="Scoped container overlay"
        title="Container Overlay Flow"
        description="Trigger and dismiss the scoped blocker overlay while keeping surrounding navigation and controls interactive."
        specs={["scope=container", "role=status", "bg-scrim"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <OverlayContainerFlowShowcase />
      </Stage>

      <Stage
        category="Composition"
        subtitle="Scope semantics & slots"
        title="Container vs Fullscreen Semantics"
        description="Container scope renders role='status' with inherited border radius; fullscreen scope renders role='dialog' with aria-modal='true' and z-dialog elevation."
        specs={["role=status", "role=dialog", "aria-modal=true"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={2}>
            <Card
              variant="default"
              className="relative min-h-56 overflow-hidden"
            >
              <CardContent className="flex flex-col gap-2 p-6">
                <Badge variant="tint" color="info" size="xs">
                  container
                </Badge>
                <Typography variant="subtext" color="muted">
                  Parent-bounded overlay using z-surface and backdrop-blur-sm.
                </Typography>
              </CardContent>
              <OverlayProgressLoader
                open
                scope="container"
                aria-label="Container sync overlay"
                contentClassName="p-4"
              >
                <div className="flex items-center justify-center gap-4">
                  <CircularProgressLoader
                    value={48}
                    size="sm"
                    tint="info"
                    label="Sync"
                  />
                  <div className="flex flex-col gap-0.5 text-left">
                    <Typography
                      variant="label"
                      className="text-foreground-emphasis"
                    >
                      Updating table
                    </Typography>
                    <Typography variant="caption" color="muted">
                      role=&quot;status&quot;
                    </Typography>
                  </div>
                </div>
              </OverlayProgressLoader>
            </Card>

            <Card variant="elevated" className="h-full">
              <CardContent className="flex flex-col justify-between gap-4 p-6">
                <div className="flex flex-col gap-2">
                  <Badge variant="tint" color="violet" size="xs">
                    fullscreen
                  </Badge>
                  <Typography
                    variant="label"
                    className="text-foreground-emphasis"
                  >
                    Modal pipeline lock
                  </Typography>
                  <Typography variant="subtext" color="muted">
                    Set scope=&quot;fullscreen&quot; to render a fixed viewport
                    overlay with z-dialog stacking, backdrop-blur-md,
                    role=&quot;dialog&quot;, and aria-modal=&quot;true&quot;.
                  </Typography>
                </div>
                <div className="border-line bg-inset rounded-lg border p-3">
                  <Typography variant="fineprint" family="mono" color="muted">
                    &lt;OverlayProgressLoader open scope=&quot;fullscreen&quot;
                    /&gt;
                  </Typography>
                </div>
              </CardContent>
            </Card>
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("status", { name: "Progress overlay" }),
    ).toBeVisible();

    await userEvent.click(
      canvas.getByRole("button", { name: "Dismiss Overlay" }),
    );
    await waitFor(async () => {
      await expect(
        canvas.queryByRole("status", { name: "Progress overlay" }),
      ).toBeNull();
    });

    await userEvent.click(canvas.getByRole("button", { name: "Show Overlay" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("status", { name: "Progress overlay" }),
      ).toBeVisible();
    });
  },
});
