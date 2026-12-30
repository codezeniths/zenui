import { useArgs } from "storybook/preview-api";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  getBackgroundHeroButtonClasses,
  resolveBadgeColor,
} from "#storybook/kit";
import {
  INK_BACKGROUND_NEUTRALS,
  INK_BACKGROUND_VARIANTS,
  InkBackground,
  type InkBackgroundProps,
  type InkBackgroundVariant,
} from "../../effects/ink-background";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const INTERACTION_OPTIONS = [
  { value: "interactive", label: "Interactive", interactive: true },
  { value: "still", label: "Still", interactive: false },
] as const;

type InteractionKey = (typeof INTERACTION_OPTIONS)[number]["value"];

const meta = preview.meta({
  ...title("layout", "background", "Effects", "ink-background"),
  component: InkBackground,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
  },
  args: {
    text: "Write freely.",
    variant: "primary",
    interactive: true,
  },
  argTypes: {
    text: { control: "text" },
    variant: { control: "select", options: [...INK_BACKGROUND_VARIANTS] },
    accent: { control: "text" },
    interactive: { control: "boolean" },
    children: { control: false },
  },
});

export default meta;

function InkBackgroundStage({
  current,
  updateArgs,
}: {
  current: InkBackgroundProps;
  updateArgs: (patch: Partial<InkBackgroundProps>) => void;
}) {
  const activeVariant: InkBackgroundVariant = current.variant ?? "primary";
  const activeInteraction: InteractionKey =
    current.interactive === false ? "still" : "interactive";

  const controls = (
    <>
      <BackgroundEffectRoleSelect<InkBackgroundVariant>
        label="Droplet role"
        value={activeVariant}
        neutrals={INK_BACKGROUND_NEUTRALS}
        onValueChange={(variant) => updateArgs({ variant, accent: undefined })}
      />
      <BackgroundEffectDivider />
      <BackgroundEffectTabs<InteractionKey>
        label="Motion"
        value={activeInteraction}
        options={INTERACTION_OPTIONS}
        onValueChange={(key) => {
          const preset = INTERACTION_OPTIONS.find((item) => item.value === key);
          if (preset) updateArgs({ interactive: preset.interactive });
        }}
      />
    </>
  );

  const buttonClasses = getBackgroundHeroButtonClasses(
    resolveBadgeColor(activeVariant),
  );

  return (
    <BackgroundEffectStage controls={controls}>
      <InkBackground {...current}>
        <div className="flex max-w-md flex-col items-center gap-6 px-6 text-center">
          <Typography
            as="p"
            variant="paragraph"
            className="text-foreground-muted text-base leading-relaxed text-balance"
          >
            A quiet page for first drafts. Nothing to set up, nothing to sync.
            Stir the ink and it settles back.
          </Typography>
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3">
            <Button
              variant="primary"
              radius="full"
              className={buttonClasses.primary}
            >
              Start writing
            </Button>
            <Button
              variant="outline"
              radius="full"
              className={buttonClasses.outline}
            >
              See how it works
            </Button>
          </div>
        </div>
      </InkBackground>
    </BackgroundEffectStage>
  );
}

export const Overview = meta.story({
  name: "Ink Background",
  render: function Render(args) {
    const [liveArgs, updateArgs] = useArgs<InkBackgroundProps>();
    return (
      <InkBackgroundStage
        current={{ ...args, ...liveArgs }}
        updateArgs={updateArgs}
      />
    );
  },
});
