import { AtSign, Globe, Search } from "lucide-react";

import {
  InputGroup,
  InputGroupAddon,
  InputGroupClearButton,
  InputGroupControl,
  InputGroupPrefix,
  InputGroupSuffix,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import { FloatingField } from "#components/fields/field";
import { Label } from "#components/fields/label";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const SIZES = [
  { size: "sm" as const, px: "32px" },
  { size: "md" as const, px: "40px" },
  { size: "lg" as const, px: "48px" },
];
const SHAPES = [
  { shape: "square" as const, hint: "rounded-none" },
  { shape: "rounded" as const, hint: "rounded-md" },
  { shape: "pill" as const, hint: "rounded-full" },
];

const meta = preview.meta({
  ...title("fields", "input-group", "Base"),
  component: InputGroup,
  args: {
    size: "md",
    shape: "rounded",
    isError: false,
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    shape: { control: "select", options: ["rounded", "pill", "square"] },
    isError: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="InputGroup playground"
      description="Composes prefix, suffix, icon addons, and clear controls seamlessly around InputGroupControl."
      specs={["prefix / suffix", "addon", "clear button", "sm / md / lg"]}
      surface="ambient"
      height="medium"
    >
      <div className="flex w-full max-w-sm flex-col gap-1.5">
        <Label htmlFor="ig-playground">Workspace domain</Label>
        <InputGroup {...args}>
          <InputGroupPrefix>https://</InputGroupPrefix>
          <InputGroupControl
            id="ig-playground"
            placeholder="example.com"
            aria-label="Workspace domain"
          />
          <InputGroupClearButton onClick={() => {}} aria-label="Clear domain" />
        </InputGroup>
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Slot compositions & floating wrapper"
      title="InputGroup slot variants"
      description="Compare text prefix/suffix, anchored start/end addons, clear button, and FloatingField wrapping inside one reference card."
      specs={["prefix / suffix", "addon", "clear", "FloatingField"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card mx-auto w-full max-w-4xl overflow-hidden rounded-xl border">
        <div className="border-line bg-section hidden items-center gap-4 border-b px-6 py-3 md:grid md:grid-cols-12">
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-3"
          >
            Pattern
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-4"
          >
            Purpose
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-5"
          >
            Preview
          </Typography>
        </div>

        <div className="divide-line divide-y">
          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Prefix &amp; suffix
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                InputGroupPrefix / Suffix
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Inline protocol, currency, or domain hints inside the field edge
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <InputGroup>
                <InputGroupPrefix>https://</InputGroupPrefix>
                <InputGroupControl
                  placeholder="workspace"
                  aria-label="Workspace URL"
                />
                <InputGroupSuffix>.dev</InputGroupSuffix>
              </InputGroup>
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Bordered addons
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                InputGroupAddon
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Separated surface slots aligned start or end with a divider
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <InputGroup>
                <InputGroupAddon align="start">
                  <AtSign aria-hidden="true" className="size-4" />
                </InputGroupAddon>
                <InputGroupControl
                  placeholder="samrivera"
                  aria-label="Username"
                />
                <InputGroupAddon align="end">.team</InputGroupAddon>
              </InputGroup>
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Clear control
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                InputGroupClearButton
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Resets the inner control value and restores focus automatically
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <InputGroup>
                <InputGroupPrefix>
                  <Search aria-hidden="true" className="size-4" />
                </InputGroupPrefix>
                <InputGroupControl
                  defaultValue="design-tokens"
                  aria-label="Filter tokens"
                />
                <InputGroupClearButton aria-label="Clear filter" />
              </InputGroup>
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-5 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Floating label
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                with FloatingField
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Wraps the entire group so the notch sits cleanly on the outer edge
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <FloatingField label="Domain URL" htmlFor="ig-var-ff" required>
                <InputGroup>
                  <InputGroupPrefix>
                    <Globe aria-hidden="true" className="size-4" />
                  </InputGroupPrefix>
                  <InputGroupControl
                    id="ig-var-ff"
                    placeholder="Domain URL"
                    defaultValue="acme.dev"
                  />
                </InputGroup>
              </FloatingField>
            </div>
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States"
      subtitle="Validation & interaction"
      title="InputGroup states"
      description="Inspect default, populated, invalid error propagation, disabled, and floating-label states."
      specs={["empty", "filled", "isError", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-section divide-line mx-auto flex w-full max-w-2xl flex-col divide-y rounded-xl border">
        {[
          {
            id: "ig-state-empty",
            label: "Custom slug",
            helper: "Used for public workspace URLs.",
            badge: "Empty",
            tone: "neutral" as const,
            isError: false,
            node: (
              <InputGroup>
                <InputGroupPrefix>app/</InputGroupPrefix>
                <InputGroupControl
                  id="ig-state-empty"
                  placeholder="your-workspace"
                />
              </InputGroup>
            ),
          },
          {
            id: "ig-state-error",
            label: "Subdomain",
            helper: "That subdomain is already reserved.",
            badge: "Error",
            tone: "destructive" as const,
            isError: true,
            node: (
              <InputGroup isError>
                <InputGroupPrefix>https://</InputGroupPrefix>
                <InputGroupControl
                  id="ig-state-error"
                  defaultValue="admin"
                  isError
                />
                <InputGroupSuffix>.dev</InputGroupSuffix>
              </InputGroup>
            ),
          },
          {
            id: "ig-state-disabled",
            label: "Locked endpoint",
            helper: "Managed by your workspace administrator.",
            badge: "Disabled",
            tone: "neutral" as const,
            isError: false,
            node: (
              <InputGroup>
                <InputGroupAddon>API</InputGroupAddon>
                <InputGroupControl
                  id="ig-state-disabled"
                  disabled
                  defaultValue="v2.internal"
                />
              </InputGroup>
            ),
          },
        ].map((row) => (
          <div key={row.id} className="flex flex-col gap-2 px-5 py-4">
            <div className="flex items-center justify-between gap-2">
              <Label htmlFor={row.id}>{row.label}</Label>
              <Badge variant="tint" color={row.tone} size="xs">
                {row.badge}
              </Badge>
            </div>
            {row.node}
            <Typography
              as="span"
              className={cn(
                "text-xs",
                row.isError ? "text-destructive-ink" : "text-foreground-muted",
              )}
            >
              {row.helper}
            </Typography>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const SizesAndShapes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Heights & corners sub-stages"
      title="InputGroup sizes and shapes"
      description="Compare proportional heights and border-radius options aligned horizontally."
      specs={["sm: 32px", "md: 40px", "lg: 48px", "square / rounded / pill"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <div className="flex flex-col gap-4">
          <Typography
            as="span"
            className="text-foreground-muted text-center font-mono text-xs"
          >
            Sizes
          </Typography>
          <Grid
            cols="none"
            gap="none"
            className="grid-cols-1 items-end gap-5 sm:grid-cols-3"
          >
            {SIZES.map(({ size, px }) => (
              <div key={size} className="flex flex-col gap-2">
                <InputGroup size={size}>
                  <InputGroupAddon>
                    <Search aria-hidden="true" className="size-4" />
                  </InputGroupAddon>
                  <InputGroupControl
                    placeholder={`Size ${size}`}
                    aria-label={`Size ${size}`}
                  />
                </InputGroup>
                <div className="flex items-center justify-between px-0.5">
                  <Typography
                    as="span"
                    className="text-foreground font-mono text-xs font-medium"
                  >
                    {size}
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    {px}
                  </Typography>
                </div>
              </div>
            ))}
          </Grid>
        </div>

        <div className="border-line border-t pt-6">
          <Typography
            as="span"
            className="text-foreground-muted mb-4 block text-center font-mono text-xs"
          >
            Shapes (md height)
          </Typography>
          <Grid
            cols="none"
            gap="none"
            className="grid-cols-1 gap-5 sm:grid-cols-3"
          >
            {SHAPES.map(({ shape, hint }) => (
              <div key={shape} className="flex flex-col gap-2">
                <InputGroup shape={shape}>
                  <InputGroupPrefix>
                    <Globe aria-hidden="true" className="size-4" />
                  </InputGroupPrefix>
                  <InputGroupControl
                    placeholder={shape}
                    aria-label={`${shape} corners`}
                  />
                </InputGroup>
                <div className="flex items-center justify-between px-0.5">
                  <Typography
                    as="span"
                    className="text-foreground font-mono text-xs font-medium"
                  >
                    {shape}
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    {hint}
                  </Typography>
                </div>
              </div>
            ))}
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});
