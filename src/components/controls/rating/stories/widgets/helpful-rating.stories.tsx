import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  HelpfulRating,
  type HelpfulRatingFeedback,
} from "../../widgets/helpful-rating";

function FeedbackCaptureDemo() {
  const [lastFeedback, setLastFeedback] =
    useState<HelpfulRatingFeedback | null>(null);

  return (
    <div
      data-flow="helpful-rating-capture"
      className="mx-auto flex w-full max-w-4xl flex-col items-center gap-6 md:flex-row md:items-start md:justify-center"
    >
      <HelpfulRating
        onSubmit={(feedback) => setLastFeedback(feedback)}
        onReset={() => setLastFeedback(null)}
      />

      <Card variant="default" className="w-full max-w-sm">
        <CardContent className="flex flex-col gap-3 py-5">
          <div className="flex items-center justify-between gap-2">
            <Typography
              variant="label"
              className="text-foreground-emphasis font-medium"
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
            variant="caption"
            className="text-foreground-muted font-mono leading-relaxed"
          >
            {lastFeedback
              ? JSON.stringify(lastFeedback, null, 2)
              : "Select a face, pick reasons, optionally add a note, and submit."}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

const meta = preview.meta({
  ...title("controls", "rating", "Widgets", "helpful-rating"),
  component: HelpfulRating,
  tags: ["!autodocs"],
  args: {
    question: "Was this page helpful?",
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
  argTypes: {
    question: { control: "text" },
    subtext: { control: "text" },
    successTitle: { control: "text" },
    successSubtext: { control: "text" },
    lowReasons: { control: "object" },
    highReasons: { control: "object" },
    className: { control: "text" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Helpful Rating",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Widget"
        subtitle="Interactive feedback flow"
        title="HelpfulRating playground"
        description="An expressive 5-level sentiment rating card with animated SVG facial feedback, contextual reason chips, an optional note textarea, and resettable confirmation."
        specs={["5 levels", "reason chips", "optional note", "reduced motion"]}
        surface="ambient"
        height="medium"
      >
        <HelpfulRating {...args} />
      </Stage>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Stage
          category="Stage 1"
          subtitle="Selection → reasons → submission"
          title="Default prompt & interactive capture"
          description="Pick any sentiment level from Awful to Love it, toggle tailored reason chips, enter an optional note, submit to preview the structured payload, and reset to answer again."
          specs={[
            "radiogroup",
            "chip toggles",
            "payload preview",
            "reset flow",
          ]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <FeedbackCaptureDemo />
        </Stage>

        <Stage
          category="Stage 2"
          subtitle="Low & high sentiment branches"
          title="Contextual feedback expansion & confirmation"
          description="Ratings below Okay reveal troubleshooting reasons ('What went wrong?'), while Okay and above reveal positive highlights ('What helped most?'). Switching polarity clears stale chips automatically."
          specs={["lowReasons", "highReasons", "note textarea", "confirmation"]}
          surface="flat"
          align="stretch"
          height="fit"
        >
          <Matrix columns={2}>
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis font-semibold"
                >
                  Troubleshooting Prompt
                </Typography>
                <HelpfulRating
                  question="Did this guide unblock you?"
                  subtext="Pick a face to share details"
                  lowReasons={[
                    "Hard to follow",
                    "Missing an example",
                    "Out of date",
                    "Code didn't work",
                  ]}
                  highReasons={[
                    "Clear steps",
                    "Good examples",
                    "Found it fast",
                  ]}
                />
              </CardContent>
            </Card>

            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis font-semibold"
                >
                  Compact Card Context
                </Typography>
                <HelpfulRating
                  question="Rate the API reference"
                  successTitle="Feedback received"
                  successSubtext="Thanks for helping us improve."
                  lowReasons={[
                    "Missing types",
                    "Unclear params",
                    "Broken link",
                  ]}
                  highReasons={[
                    "Accurate types",
                    "Clear examples",
                    "Easy scan",
                  ]}
                />
              </CardContent>
            </Card>
          </Matrix>
        </Stage>

        <Stage
          category="Stage 3"
          subtitle="Domain-specific copy"
          title="Custom question & reason sets"
          description="Tailor the question, helper subtext, reason chip sets, and confirmation message for release pulse checks, support tickets, or onboarding surveys."
          specs={["question", "subtext", "successTitle", "successSubtext"]}
          surface="ambient"
          align="stretch"
          height="fit"
        >
          <div className="mx-auto grid w-full max-w-4xl grid-cols-1 justify-items-center gap-6 md:grid-cols-2">
            <HelpfulRating
              question="How was this release?"
              subtext="Share a quick pulse check"
              lowReasons={["Regression", "Slow build", "Breaking change"]}
              highReasons={["Faster startup", "Clean API", "Great docs"]}
              successTitle="Pulse recorded"
              successSubtext="Shared with the release team."
            />
            <HelpfulRating
              question="Did this solve your issue?"
              subtext="Rate your support experience"
              lowReasons={["Still blocked", "Unclear steps", "Wrong topic"]}
              highReasons={[
                "Fixed immediately",
                "Helpful guide",
                "Clear answer",
              ]}
              successTitle="Thanks for rating"
              successSubtext="Your note helps improve support."
            />
          </div>
        </Stage>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const flowRoot = canvasElement.querySelector<HTMLElement>(
      '[data-flow="helpful-rating-capture"]',
    );
    await expect(flowRoot).toBeTruthy();
    if (!flowRoot) return;

    const canvas = within(flowRoot);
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
