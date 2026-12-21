import { Label, type LabelSize, type LabelVariant } from "../index";
import { Matrix, Stage, StageItem } from "../../../../storybook/kit";
import { Subtext, Text } from "#components/primitives/typography";
import { Checkbox } from "#components/controls/checkbox";
import { fixtures } from "../../../../storybook/fixtures";
import { Input } from "#components/fields/input";
import preview from "#.storybook/preview";
import { title } from "../../../../storybook/title";

const copy = fixtures.label;

const VARIANT_SAMPLES: ReadonlyArray<{
  variant: LabelVariant;
  label: string;
  usage: string;
  hint: string;
}> = [
  {
    variant: "default",
    label: copy.fieldLabel,
    usage: "Primary form field and control label.",
    hint: "text-foreground",
  },
  {
    variant: "muted",
    label: copy.optionalLabel,
    usage: "Secondary or optional field identifier.",
    hint: "text-foreground-muted",
  },
  {
    variant: "subtle",
    label: copy.subtleLabel,
    usage: "Quiet metadata, timestamps, or hash keys.",
    hint: "text-foreground-subtle",
  },
  {
    variant: "primary",
    label: copy.primaryLabel,
    usage: "Highlighted selection or active target.",
    hint: "text-primary-ink",
  },
  {
    variant: "destructive",
    label: copy.destructiveLabel,
    usage: "Critical confirmation or error state.",
    hint: "text-destructive-ink",
  },
];

const SIZE_SAMPLES: ReadonlyArray<{
  size: LabelSize;
  label: string;
  description: string;
  hint: string;
}> = [
  {
    size: "sm",
    label: "Compact (sm)",
    description: "Dense toolbars, table headers, and inline filters.",
    hint: "text-caption · compact",
  },
  {
    size: "default",
    label: "Standard (default)",
    description: "Default baseline for forms, dialogs, and settings.",
    hint: "text-label · standard",
  },
  {
    size: "lg",
    label: "Prominent (lg)",
    description: "Onboarding headers and high-emphasis fields.",
    hint: "text-base · prominent",
  },
];

const meta = preview.meta({
  ...title("fields", "label", "Base"),
  component: Label,
  args: {
    children: copy.fieldLabel,
    variant: "default",
    size: "default",
    htmlFor: "label-playground-field",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "muted", "subtle", "primary", "destructive"],
    },
    size: {
      control: "select",
      options: ["sm", "default", "lg"],
    },
    asChild: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage {...copy.stages.playground} surface="ambient" height="medium">
      <div className="border-line bg-card grid w-full max-w-sm gap-2 rounded-xl border p-5">
        <Label {...args} />
        <Input
          id="label-playground-field"
          placeholder={copy.fieldPlaceholder}
        />
        <Subtext>{copy.fieldHint}</Subtext>
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      {...copy.stages.variants}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={3}>
        {VARIANT_SAMPLES.map((item) => (
          <StageItem key={item.variant} label={item.variant} hint={item.hint}>
            <div className="border-line bg-card grid w-full gap-1.5 rounded-xl border p-4 text-left">
              <Label variant={item.variant}>{item.label}</Label>
              <Subtext>{item.usage}</Subtext>
            </div>
          </StageItem>
        ))}
      </Matrix>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage {...copy.stages.sizes} surface="flat" align="stretch" height="fit">
      <Matrix columns={3}>
        {SIZE_SAMPLES.map((item) => (
          <StageItem key={item.size} label={item.label} hint={item.hint}>
            <div className="border-line bg-card grid w-full gap-1.5 rounded-xl border p-4 text-left">
              <Label size={item.size}>{copy.fieldLabel}</Label>
              <Subtext>{item.description}</Subtext>
            </div>
          </StageItem>
        ))}
      </Matrix>
    </Stage>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage {...copy.stages.states} surface="flat" align="stretch" height="fit">
      <Matrix columns={3}>
        <StageItem label="Enabled" hint="default state">
          <div className="group border-line bg-card grid w-full gap-2 rounded-xl border p-4 text-left">
            <Label htmlFor="label-state-enabled">{copy.fieldLabel}</Label>
            <Input
              id="label-state-enabled"
              placeholder={copy.fieldPlaceholder}
            />
            <Subtext>{copy.unlockedStatus}</Subtext>
          </div>
        </StageItem>

        <StageItem label="Group disabled" hint="group-data-[disabled=true]">
          <div
            data-disabled="true"
            className="group border-line bg-card grid w-full gap-2 rounded-xl border p-4 text-left"
          >
            <Label htmlFor="label-state-disabled">{copy.optionalLabel}</Label>
            <Input
              id="label-state-disabled"
              disabled
              placeholder={copy.optionalPlaceholder}
            />
            <Subtext>{copy.lockedStatus}</Subtext>
          </div>
        </StageItem>

        <StageItem label="Group invalid" hint="group-data-[invalid=true]">
          <div
            data-invalid="true"
            className="group border-line bg-card grid w-full gap-2 rounded-xl border p-4 text-left"
          >
            <Label htmlFor="label-state-invalid">{copy.destructiveLabel}</Label>
            <Input
              id="label-state-invalid"
              isError
              placeholder={copy.destructivePlaceholder}
            />
            <Text variant="caption" color="destructive-ink">
              {copy.invalidHint}
            </Text>
          </div>
        </StageItem>
      </Matrix>
    </Stage>
  ),
});

export const WithControls = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      {...copy.stages.composition}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border-line bg-card grid gap-2 rounded-xl border p-5">
          <div className="flex items-center justify-between gap-2">
            <Label htmlFor="label-comp-required">
              {copy.fieldLabel}
              <Text color="destructive-ink" aria-hidden="true">
                {copy.requiredMark}
              </Text>
            </Label>
            <Label variant="muted" size="sm" asChild>
              <Text>{copy.optionalTag}</Text>
            </Label>
          </div>
          <Input id="label-comp-required" placeholder={copy.fieldPlaceholder} />
          <Subtext>{copy.fieldHint}</Subtext>
        </div>

        <div className="border-line bg-card flex items-start gap-3 rounded-xl border p-5">
          <Checkbox id="label-comp-checkbox" className="mt-0.5" />
          <div className="grid gap-1">
            <Label htmlFor="label-comp-checkbox">{copy.checkboxLabel}</Label>
            <Subtext>{copy.checkboxHint}</Subtext>
          </div>
        </div>
      </div>
    </Stage>
  ),
});
