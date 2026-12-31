import { expect, userEvent, waitFor, within } from "storybook/test";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { Button } from "#components/primitives/button";
import type { ColorRole } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import { Spoiler } from "../../widgets/spoiler-text";

type SpeckChoice = "auto" | ColorRole;
type ContextChoice = "credentials" | "note";

const CONTEXT_OPTIONS = [
  { value: "credentials", label: "Credentials card" },
  { value: "note", label: "Inline note" },
] as const satisfies ReadonlyArray<{ value: ContextChoice; label: string }>;

function SpoilerTextWorkbench() {
  const [speckChoice, setSpeckChoice] = useState<SpeckChoice>("auto");
  const [context, setContext] = useState<ContextChoice>("credentials");
  const [revealed, setRevealed] = useState<[boolean, boolean, boolean]>([
    false,
    false,
    false,
  ]);

  const speckColor =
    speckChoice === "auto"
      ? undefined
      : speckChoice === "secondary"
        ? "var(--secondary-ink)"
        : `var(--${speckChoice})`;

  const revealedCount = revealed.filter(Boolean).length;

  const setOne = (index: 0 | 1 | 2, next: boolean) => {
    setRevealed((prev) => {
      const copy: [boolean, boolean, boolean] = [...prev];
      copy[index] = next;
      return copy;
    });
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-16"
      controls={
        <>
          <BackgroundEffectRoleSelect<SpeckChoice>
            label="Speck color"
            value={speckChoice}
            neutrals={["auto"]}
            onValueChange={setSpeckChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<ContextChoice>
            label="Context"
            value={context}
            options={CONTEXT_OPTIONS}
            onValueChange={setContext}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Visibility">
            <Button
              type="button"
              size="xs"
              variant="outline"
              disabled={revealedCount === 3}
              onClick={() => setRevealed([true, true, true])}
            >
              <Eye aria-hidden="true" className="size-3.5" />
              Reveal all
            </Button>
            <Button
              type="button"
              size="xs"
              variant="outline"
              disabled={revealedCount === 0}
              onClick={() => setRevealed([false, false, false])}
            >
              <EyeOff aria-hidden="true" className="size-3.5" />
              Hide all ({revealedCount})
            </Button>
          </BackgroundEffectField>
        </>
      }
    >
      {context === "credentials" ? (
        <div className="border-line bg-card flex w-full max-w-lg flex-col gap-4 rounded-2xl border p-6">
          <Typography variant="h5" color="heading">
            Production cluster secrets
          </Typography>
          <div className="border-line divide-line flex flex-col divide-y rounded-xl border">
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <Typography as="span" variant="caption" color="muted">
                Primary API key
              </Typography>
              <Spoiler
                revealed={revealed[0]}
                onRevealedChange={(next) => setOne(0, next)}
                speckColor={speckColor}
                label="Reveal API key"
              >
                <Typography as="span" variant="code">
                  pk_live_94af2e8c1d
                </Typography>
              </Spoiler>
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <Typography as="span" variant="caption" color="muted">
                Webhook signing secret
              </Typography>
              <Spoiler
                revealed={revealed[1]}
                onRevealedChange={(next) => setOne(1, next)}
                speckColor={speckColor}
                label="Reveal webhook secret"
              >
                <Typography as="span" variant="code">
                  whsec_71d39cb4a0
                </Typography>
              </Spoiler>
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-3">
              <Typography as="span" variant="caption" color="muted">
                Failover alias
              </Typography>
              <Spoiler
                revealed={revealed[2]}
                onRevealedChange={(next) => setOne(2, next)}
                speckColor={speckColor}
                label="Reveal failover alias"
              >
                <Typography as="span" variant="code">
                  eu-west-dr-02.internal
                </Typography>
              </Spoiler>
            </div>
          </div>
          <Typography as="span" variant="fineprint" color="muted">
            Click or press Enter on any concealed token to disperse the particle
            mask
          </Typography>
        </div>
      ) : (
        <div className="border-line bg-card max-w-lg rounded-2xl border p-6">
          <Typography variant="paragraph" color="base" className="leading-7">
            Before triggering the rotation, verify that{" "}
            <Spoiler
              revealed={revealed[0]}
              onRevealedChange={(next) => setOne(0, next)}
              speckColor={speckColor}
            >
              kms-prod-keyring
            </Spoiler>{" "}
            has synced to{" "}
            <Spoiler
              revealed={revealed[1]}
              onRevealedChange={(next) => setOne(1, next)}
              speckColor={speckColor}
            >
              eu-central-1
            </Spoiler>{" "}
            within the{" "}
            <Spoiler
              revealed={revealed[2]}
              onRevealedChange={(next) => setOne(2, next)}
              speckColor={speckColor}
            >
              90-second grace window
            </Spoiler>
            .
          </Typography>
        </div>
      )}
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "spoiler-text"),
  component: Spoiler,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Spoiler Text",
  render: () => <SpoilerTextWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", { name: "Reveal API key" }),
    );
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Hide all (1)" }),
      ).toBeEnabled();
    });
    await userEvent.click(canvas.getByRole("button", { name: "Hide all (1)" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Hide all (0)" }),
      ).toBeDisabled();
    });
  },
});
