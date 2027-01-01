import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  type DialogSize,
  DialogTitle,
  DialogTrigger,
  type DialogVariant,
} from "../index";
import { Matrix, Section, Stage, StageItem } from "../../../../storybook/kit";
import { Button } from "#components/primitives/button";
import { Input } from "#components/fields/input";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const SIZES: ReadonlyArray<DialogSize> = ["sm", "md", "lg", "xl", "full"];
const VARIANTS: ReadonlyArray<DialogVariant> = ["default", "tinted"];

const meta = preview.meta({
  ...title("overlay", "dialog", "Base"),
  component: Dialog,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Base"
      subtitle="Interactive preview"
      title="Dialog playground"
      description="Focus-trapped modal dialog supporting five sizes, default and tinted surfaces, clean icon-only close, and scrollable bodies."
      specs={["sm–full", "default / tinted", "scrollable"]}
      surface="ambient"
      height="medium"
    >
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="primary">Edit profile</Button>
        </DialogTrigger>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>
              Update your display name and handle below. Press Escape or click
              the close icon to dismiss.
            </DialogDescription>
          </DialogHeader>
          <Grid cols="none" gap="md" className="py-1">
            <Grid cols="none" gap="none" className="gap-1.5">
              <Label htmlFor="dialog-display-name">Display name</Label>
              <Input id="dialog-display-name" defaultValue="Jordan Ellis" />
            </Grid>
            <Grid cols="none" gap="none" className="gap-1.5">
              <Label htmlFor="dialog-handle">Public handle</Label>
              <Input id="dialog-handle" defaultValue="@jordan" />
            </Grid>
          </Grid>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="primary">Save changes</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Surface treatments"
      title="Dialog variants"
      description="Compare the solid default dialog surface against the soft primary-tinted variant."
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
            <div className="bg-section border-line flex flex-col justify-between gap-4 rounded-xl border p-5 sm:flex-row sm:items-center">
              <Grid cols="none" gap="xs">
                <Typography
                  variant="label"
                  color="heading"
                  className="capitalize"
                >
                  {variant} dialog
                </Typography>
                <Typography
                  variant="subtext"
                  className="text-section-foreground-muted"
                >
                  {variant === "default"
                    ? "Neutral elevated surface with standard hairline border."
                    : "Soft primary-tinted sheen with matched accent border."}
                </Typography>
              </Grid>
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant={variant === "tinted" ? "primary-tint" : "outline"}
                    size="sm"
                    className="capitalize"
                  >
                    Open {variant}
                  </Button>
                </DialogTrigger>
                <DialogContent variant={variant} size="md">
                  <DialogHeader>
                    <DialogTitle className="capitalize">
                      {variant} surface
                    </DialogTitle>
                    <DialogDescription>
                      Notice the single top-right close icon with clean header
                      padding and balanced footer spacing.
                    </DialogDescription>
                  </DialogHeader>
                  <Typography variant="subtext" color="muted">
                    {variant === "tinted"
                      ? "The tinted variant blends primary warmth gently into the dialog layer across light and dark modes."
                      : "The default variant stays neutral for everyday forms and confirmations."}
                  </Typography>
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="primary" size="sm">
                        Done
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </Section>
        ))}
      </Grid>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Responsive width steps"
      title="Dialog sizes"
      description="Inspect all five responsive width presets. Each uses the icon-only close control in the top-right corner."
      specs={["sm", "md", "lg", "xl", "full"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={3}>
        {SIZES.map((size) => (
          <StageItem key={size} label={size.toUpperCase()}>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  Open {size}
                </Button>
              </DialogTrigger>
              <DialogContent size={size}>
                <DialogHeader>
                  <DialogTitle>Dialog size: {size.toUpperCase()}</DialogTitle>
                  <DialogDescription>
                    Width preset demonstration using the icon-only close button.
                  </DialogDescription>
                </DialogHeader>
                <Typography variant="subtext" color="muted">
                  Use compact sizes for quick confirmations and larger sizes for
                  structured editing workflows.
                </Typography>
              </DialogContent>
            </Dialog>
          </StageItem>
        ))}
      </Matrix>
    </Stage>
  ),
});

export const Scrollable = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Layout"
      subtitle="Long-form content"
      title="Scrollable dialog"
      description="Keeps header and footer controls visible while longer body content scrolls smoothly."
      specs={["scrollMode='scrollable'", "size='lg'"]}
      surface="flat"
      height="medium"
    >
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">View guidelines</Button>
        </DialogTrigger>
        <DialogContent size="lg" scrollMode="scrollable">
          <DialogHeader>
            <DialogTitle>Workspace guidelines</DialogTitle>
            <DialogDescription>
              Updated summary of shared collaboration standards.
            </DialogDescription>
          </DialogHeader>
          <Grid cols="none" gap="md" className="py-2">
            {Array.from({ length: 8 }).map((_, index) => (
              <Grid
                cols="none"
                gap="xs"
                key={index}
                className="bg-dialog-inset border-line rounded-lg border p-4"
              >
                <Typography variant="label" color="heading">
                  Section {index + 1}
                </Typography>
                <Typography variant="subtext" color="muted">
                  Clear naming, consistent spacing, and accessible keyboard
                  navigation help keep shared components predictable across
                  every screen size and color mode.
                </Typography>
              </Grid>
            ))}
          </Grid>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" size="sm">
                Decline
              </Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="primary" size="sm">
                Accept
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Stage>
  ),
});
