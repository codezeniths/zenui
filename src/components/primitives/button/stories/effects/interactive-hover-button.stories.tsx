import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import preview from "#.storybook/preview";
import { Stage } from "#storybook/kit";
import { title } from "#storybook/title";

import { InteractiveHoverButton } from "../../effects/interactive-hover-button";

const VARIANTS = [
  "subtle",
  "outline",
  "ghost",
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
] as const;

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const RADII = ["full", "default", "sm", "xs", "none"] as const;

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "interactive-hover-button"),
  component: InteractiveHoverButton,
  tags: ["autodocs"],
  args: {
    children: "Continue",
    variant: "subtle",
    size: "md",
    radius: "full",
    isLoading: false,
    disabled: false,
  },
  argTypes: {
    children: { control: "text" },
    variant: {
      control: "select",
      options: VARIANTS,
    },
    size: {
      control: "select",
      options: SIZES,
    },
    radius: {
      control: "select",
      options: RADII,
    },
    dotColor: { control: "text" },
    hoverColor: { control: "text" },
    textColor: { control: "text" },
    hoverTextColor: { control: "text" },
    isLoading: { control: "boolean" },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="InteractiveHoverButton"
      title="Interactive Playground"
      description="Hover or focus the button to expand the clipped flood reveal and slide in the trailing action label and arrow."
      specs={["clip-path flood", "focus-visible", "reduced motion"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <InteractiveHoverButton {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Base"
        subtitle="Dot-flood & arrow slide"
        title="Default Hover Flood Reveal"
        description="Resting indicator dot gives way to a clipped semantic flood expanding from the left with a slide-in arrow on hover or keyboard focus."
        specs={["hover flood", "arrow reveal", "token-driven"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-4">
          <InteractiveHoverButton>Continue</InteractiveHoverButton>
          <InteractiveHoverButton variant="outline">
            Read docs
          </InteractiveHoverButton>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="All semantic variants"
        title="Semantic Button Variants"
        description="Solid variants automatically shift to emphasis floods with matched foreground ink; neutral variants flood with primary."
        specs={["neutral", "hierarchy", "status"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-6">
            {VARIANTS.map((variant) => (
              <InteractiveHoverButton key={variant} variant={variant} size="sm">
                {variant}
              </InteractiveHoverButton>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="States"
        subtitle="Radii & lifecycle"
        title="Border Radii & Lifecycle States"
        description="Full support for base Button radius tokens plus loading and disabled states."
        specs={["full / default / sm / xs / none", "isLoading", "disabled"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-5xl">
          <CardHeader>
            <CardTitle>Radius Options & Lifecycle States</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center justify-center gap-4 py-5">
            {RADII.map((radius) => (
              <InteractiveHoverButton
                key={radius}
                variant="outline"
                radius={radius}
                size="sm"
              >
                {radius}
              </InteractiveHoverButton>
            ))}
            <InteractiveHoverButton
              isLoading
              loadingText="Sending..."
              size="sm"
            />
            <InteractiveHoverButton disabled size="sm">
              Disabled
            </InteractiveHoverButton>
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
});
