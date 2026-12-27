import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { AddToCartButton } from "../widgets/add-to-cart-button";
import { BellButton } from "../widgets/bell-button";
import { HoldButton } from "../widgets/hold-button";
import { MorphPopover } from "../widgets/morph-popover";
import { SaveButton } from "../widgets/save-button";
import { SlideToConfirm } from "../widgets/slide-to-confirm";
import { StatusButton } from "../widgets/status-button";
import { TearButton } from "../widgets/tear-button";
import { UndoButton } from "../widgets/undo-button";

const meta = preview.meta({
  ...title("primitives", "button", "Widgets"),
  component: AddToCartButton,
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="9 interactive button workflows"
      title="Button Widgets Gallery"
      description="Stateful action widgets composed on top of the base Button primitive. Each widget owns its interaction model, keyboard accessibility, reduced-motion handling, and timer cleanup. Open any individual widget entry in the sidebar for full Controls and multi-stage showcases."
      specs={["state machines", "keyboard safe", "prefers-reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-5xl">
        <Matrix columns={3}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>AddToCartButton</CardTitle>
                <Badge variant="subtle" color="primary" size="sm">
                  stepper
                </Badge>
              </div>
              <CardDescription>
                Transitions from primary CTA into a clamped quantity stepper.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <AddToCartButton max={10} />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>BellButton</CardTitle>
                <Badge variant="subtle" color="info" size="sm">
                  physics
                </Badge>
              </div>
              <CardDescription>
                Double-pendulum bell toggle with rolling odometer counter.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <BellButton />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>HoldButton</CardTitle>
                <Badge variant="subtle" color="destructive" size="sm">
                  hold
                </Badge>
              </div>
              <CardDescription>
                Pointer or keyboard hold confirmation with draining fill.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <HoldButton holdDuration={1000} />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>MorphPopover</CardTitle>
                <Badge variant="subtle" color="violet" size="sm">
                  morph
                </Badge>
              </div>
              <CardDescription>
                Expands from a pill trigger into an inline feedback composer.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex min-h-24 items-start justify-center py-6">
              <MorphPopover />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>SaveButton</CardTitle>
                <Badge variant="subtle" color="emerald" size="sm">
                  collections
                </Badge>
              </div>
              <CardDescription>
                Animated bookmark ribbon with inline collection picker.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex min-h-24 items-start justify-center py-6">
              <SaveButton />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>StatusButton</CardTitle>
                <Badge variant="subtle" color="success" size="sm">
                  async
                </Badge>
              </div>
              <CardDescription>
                Morphs StatusSpinner through loading, success, error, and
                warning.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <StatusButton status="success" statusText={{ success: "Saved" }}>
                Save
              </StatusButton>
            </CardContent>
          </Card>

          <Card className="h-full md:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>SlideToConfirm</CardTitle>
                <Badge variant="subtle" color="warning" size="sm">
                  drag / Enter
                </Badge>
              </div>
              <CardDescription>
                Velocity-aware confirmation track with keyboard fallback.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <SlideToConfirm />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>UndoButton</CardTitle>
                <Badge variant="subtle" color="amber" size="sm">
                  countdown
                </Badge>
              </div>
              <CardDescription>
                Timed undo window with draining radial progress ring.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <UndoButton />
            </CardContent>
          </Card>

          <Card className="h-full md:col-span-2 lg:col-span-3">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>TearButton</CardTitle>
                <Badge variant="subtle" color="rose" size="sm">
                  gesture
                </Badge>
              </div>
              <CardDescription>
                Perforated ticket stub revealing a hidden demo code when torn.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-6">
              <TearButton />
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
