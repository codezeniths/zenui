import { expect, userEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  HelpfulRating,
  type HelpfulRatingFeedback,
} from "../../widgets/helpful-rating";

type CopyPresetKey = "docs" | "deploy" | "support";

const COPY_OPTIONS = [
  { value: "docs", label: "Docs page" },
  { value: "deploy", label: "Deploy review" },
  { value: "support", label: "Support ticket" },
] as const satisfies ReadonlyArray<{ value: CopyPresetKey; label: string }>;

const COPY_PRESETS: Record<
  CopyPresetKey,
  {
    question: string;
    subtext: string;
    successTitle: string;
    successSubtext: string;
    lowReasons: string[];
    highReasons: string[];
  }
> = {
  docs: {
    question: "Was this page helpful?",
    subtext: "Pick a face to share details",
    successTitle: "Thanks, that helps",
    successSubtext: "We read every note.",
    lowReasons: [
      "Hard to follow",
      "Missing an example",
      "Out of date",
      "Code didn't work",
    ],
    highReasons: ["Clear steps", "Good examples", "Found it fast"],
  },
  deploy: {
    question: "How was the rollout?",
    subtext: "Rate the latest canary release",
    successTitle: "Pulse recorded",
    successSubtext: "Shared with the release team.",
    lowReasons: [
      "Latency spike",
      "Rollback needed",
      "Alert noise",
      "Slow boot",
    ],
    highReasons: ["Zero downtime", "Faster cold start", "Clean metrics"],
  },
  support: {
    question: "Did this solve your issue?",
    subtext: "Rate your troubleshooting guide",
    successTitle: "Thanks for rating",
    successSubtext: "Your note helps improve support.",
    lowReasons: ["Still blocked", "Unclear steps", "Wrong topic"],
    highReasons: ["Fixed immediately", "Helpful guide", "Clear answer"],
  },
};

function HelpfulRatingWorkbench() {
  const [presetKey, setPresetKey] = useState<CopyPresetKey>("docs");
  const [showCustomSubtext, setShowCustomSubtext] = useState(false);
  const [round, setRound] = useState(0);
  const [lastFeedback, setLastFeedback] =
    useState<HelpfulRatingFeedback | null>(null);

  const preset = COPY_PRESETS[presetKey];

  const handleReset = () => {
    setRound((prev) => prev + 1);
    setLastFeedback(null);
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-6 sm:p-12"
      controls={
        <>
          <BackgroundEffectTabs<CopyPresetKey>
            label="Scenario"
            value={presetKey}
            options={COPY_OPTIONS}
            onValueChange={(next) => {
              setPresetKey(next);
              setRound((prev) => prev + 1);
              setLastFeedback(null);
            }}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Copy">
            <BackgroundEffectToggle
              pressed={showCustomSubtext}
              onPressedChange={setShowCustomSubtext}
            >
              Custom subtext
            </BackgroundEffectToggle>
          </BackgroundEffectField>
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Session">
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={handleReset}
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reset
            </Button>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex w-full max-w-md flex-col items-center gap-5">
        <HelpfulRating
          key={round}
          question={preset.question}
          subtext={showCustomSubtext ? preset.subtext : undefined}
          successTitle={preset.successTitle}
          successSubtext={preset.successSubtext}
          lowReasons={preset.lowReasons}
          highReasons={preset.highReasons}
          onSubmit={setLastFeedback}
          onReset={() => setLastFeedback(null)}
        />

        <div className="border-line bg-section flex w-full flex-col gap-2 rounded-xl border px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <Typography
              as="span"
              variant="fineprint"
              className="text-foreground-subtle font-medium tracking-wider uppercase"
            >
              Submitted payload
            </Typography>
            <Badge
              variant={lastFeedback ? "tint" : "surface"}
              color={lastFeedback ? "success" : "neutral"}
              size="xs"
              className="font-mono"
            >
              {lastFeedback ? `rating: ${lastFeedback.rating}/5` : "waiting"}
            </Badge>
          </div>
          <Typography
            as="span"
            variant="caption"
            family="mono"
            color="muted"
            className="whitespace-pre-wrap"
          >
            {lastFeedback
              ? JSON.stringify(lastFeedback, null, 2)
              : "Pick a face, toggle reason chips, add a note, and submit."}
          </Typography>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("controls", "rating", "Widgets", "helpful-rating"),
  component: HelpfulRating,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Helpful Rating",
  render: () => <HelpfulRatingWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("radio", { name: "Awful" }));

    await waitFor(async () => {
      await expect(canvas.getByText("What went wrong?")).toBeInTheDocument();
    });

    await userEvent.click(
      canvas.getByRole("button", { name: "Hard to follow" }),
    );
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Anything else?" }),
      "Clarify setup steps.",
    );
    await userEvent.click(
      canvas.getByRole("button", { name: "Send feedback" }),
    );

    await waitFor(async () => {
      await expect(canvas.getByText("Thanks, that helps")).toBeInTheDocument();
      await expect(canvas.getByText("rating: 1/5")).toBeInTheDocument();
    });

    await userEvent.click(
      canvas.getByRole("button", { name: "Change my answer" }),
    );

    await waitFor(async () => {
      await expect(
        canvas.getByText("Was this page helpful?"),
      ).toBeInTheDocument();
      await expect(canvas.getByText("waiting")).toBeInTheDocument();
    });
  },
});
