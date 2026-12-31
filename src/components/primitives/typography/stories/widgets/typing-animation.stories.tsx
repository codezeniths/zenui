import { expect, userEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Button } from "#components/primitives/button";
import type { ColorRole } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { TypingAnimation } from "../../widgets/typing-animation";
import type { TypographyFamily } from "../../typography.variants";

type ColorChoice = "heading" | ColorRole;
type CursorStyle = "line" | "block" | "underscore";
type VariantChoice = "display" | "h2" | "lead" | "code";

const CURSOR_OPTIONS = [
  { value: "line", label: "Line" },
  { value: "block", label: "Block" },
  { value: "underscore", label: "Underscore" },
] as const satisfies ReadonlyArray<{ value: CursorStyle; label: string }>;

const SPEED_OPTIONS = [
  { value: "40", label: "Fast (40ms)" },
  { value: "90", label: "Balanced (90ms)" },
  { value: "160", label: "Slow (160ms)" },
] as const;

const PAUSE_OPTIONS = [
  { value: "600", label: "0.6s" },
  { value: "1200", label: "1.2s" },
  { value: "2400", label: "2.4s" },
] as const;

const VARIANT_OPTIONS = [
  { value: "display", label: "Display" },
  { value: "h2", label: "H2" },
  { value: "lead", label: "Lead" },
  { value: "code", label: "Code" },
] as const satisfies ReadonlyArray<{ value: VariantChoice; label: string }>;

const FAMILY_OPTIONS = [
  { value: "sans", label: "Sans" },
  { value: "serif", label: "Serif" },
  { value: "mono", label: "Mono" },
] as const satisfies ReadonlyArray<{ value: TypographyFamily; label: string }>;

const PHRASES = [
  "bun run deploy --region=us-east-1",
  "bun run verify --strict",
  "All 48 edge nodes healthy",
];

function TypingAnimationWorkbench() {
  const [color, setColor] = useState<ColorChoice>("heading");
  const [cursorStyle, setCursorStyle] = useState<CursorStyle>("line");
  const [typeSpeedChoice, setTypeSpeedChoice] = useState<"40" | "90" | "160">(
    "90",
  );
  const [pauseChoice, setPauseChoice] = useState<"600" | "1200" | "2400">(
    "1200",
  );
  const [variant, setVariant] = useState<VariantChoice>("h2");
  const [family, setFamily] = useState<TypographyFamily>("mono");
  const [loop, setLoop] = useState(true);
  const [showCursor, setShowCursor] = useState(true);
  const [blinkCursor, setBlinkCursor] = useState(true);
  const [round, setRound] = useState(0);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<ColorChoice>
              label="Color role"
              value={color}
              neutrals={["heading"]}
              onValueChange={setColor}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<CursorStyle>
              label="Cursor"
              value={cursorStyle}
              options={CURSOR_OPTIONS}
              onValueChange={setCursorStyle}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Type speed"
              value={typeSpeedChoice}
              options={SPEED_OPTIONS}
              onValueChange={setTypeSpeedChoice}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Pause"
              value={pauseChoice}
              options={PAUSE_OPTIONS}
              onValueChange={setPauseChoice}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<VariantChoice>
              label="Scale"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<TypographyFamily>
              label="Font"
              value={family}
              options={FAMILY_OPTIONS}
              onValueChange={setFamily}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Playback">
              <BackgroundEffectToggle pressed={loop} onPressedChange={setLoop}>
                Loop
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={showCursor}
                onPressedChange={setShowCursor}
              >
                Cursor
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={blinkCursor}
                onPressedChange={setBlinkCursor}
              >
                Blink
              </BackgroundEffectToggle>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => setRound((prev) => prev + 1)}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Replay
              </Button>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <div className="flex min-h-24 max-w-3xl items-center justify-center text-center">
        <TypingAnimation
          key={`${round}-${loop}-${typeSpeedChoice}-${pauseChoice}-${cursorStyle}`}
          words={PHRASES}
          typeSpeed={Number(typeSpeedChoice)}
          pauseDelay={Number(pauseChoice)}
          cursorStyle={cursorStyle}
          loop={loop}
          showCursor={showCursor}
          blinkCursor={blinkCursor}
          color={color}
          variant={variant}
          family={family}
        />
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "typing-animation"),
  component: TypingAnimation,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Typing Animation",
  render: () => <TypingAnimationWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Block" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Block" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
