import { REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";

import { OtpGroup, OtpInput, OtpSeparator, OtpSlot } from "../index";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

const meta = preview.meta({
  ...title("fields", "otp-input", "Base"),
  component: OtpInput,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="OtpInput playground"
      description="Segmented one-time passcode input supporting grouped slots, separators, numeric or alphanumeric patterns, error, and disabled states."
      specs={["OtpGroup", "OtpSlot", "OtpSeparator", "isError"]}
      surface="ambient"
      height="medium"
    >
      <OtpInput
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        aria-label="Verification code"
      >
        <OtpGroup>
          <OtpSlot index={0} />
          <OtpSlot index={1} />
          <OtpSlot index={2} />
        </OtpGroup>
        <OtpSeparator />
        <OtpGroup>
          <OtpSlot index={3} />
          <OtpSlot index={4} />
          <OtpSlot index={5} />
        </OtpGroup>
      </OtpInput>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Numeric & alphanumeric codes"
      title="OTP lengths and verification codes"
      description="Compare 4-digit and 6-digit numeric passcodes alongside 8-character and 10-character alphanumeric verification codes accepting both letters and numbers."
      specs={[
        "4-digit (digits)",
        "6-digit (digits)",
        "8-char (alphanumeric)",
        "10-char (alphanumeric)",
      ]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <div className="border-line bg-section flex flex-col items-center gap-3 rounded-xl border p-5">
          <div className="flex flex-col items-center gap-0.5 text-center">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              4-digit PIN
            </Typography>
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs"
            >
              Numbers only · maxLength=4
            </Typography>
          </div>
          <OtpInput
            maxLength={4}
            pattern={REGEXP_ONLY_DIGITS}
            aria-label="4-digit PIN"
          >
            <OtpGroup>
              <OtpSlot index={0} />
              <OtpSlot index={1} />
              <OtpSlot index={2} />
              <OtpSlot index={3} />
            </OtpGroup>
          </OtpInput>
        </div>

        <div className="border-line bg-section flex flex-col items-center gap-3 rounded-xl border p-5">
          <div className="flex flex-col items-center gap-0.5 text-center">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              6-digit verification code
            </Typography>
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs"
            >
              Numbers only · maxLength=6 (3 + 3)
            </Typography>
          </div>
          <OtpInput
            maxLength={6}
            pattern={REGEXP_ONLY_DIGITS}
            aria-label="6-digit verification code"
          >
            <OtpGroup>
              <OtpSlot index={0} />
              <OtpSlot index={1} />
              <OtpSlot index={2} />
            </OtpGroup>
            <OtpSeparator />
            <OtpGroup>
              <OtpSlot index={3} />
              <OtpSlot index={4} />
              <OtpSlot index={5} />
            </OtpGroup>
          </OtpInput>
        </div>

        <div className="border-line bg-section flex flex-col items-center gap-3 rounded-xl border p-5">
          <div className="flex flex-col items-center gap-0.5 text-center">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              8-character alphanumeric code
            </Typography>
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs"
            >
              Letters &amp; numbers · maxLength=8 (4 + 4)
            </Typography>
          </div>
          <OtpInput
            maxLength={8}
            pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
            aria-label="8-character verification code"
          >
            <OtpGroup>
              <OtpSlot index={0} className="size-10 uppercase" />
              <OtpSlot index={1} className="size-10 uppercase" />
              <OtpSlot index={2} className="size-10 uppercase" />
              <OtpSlot index={3} className="size-10 uppercase" />
            </OtpGroup>
            <OtpSeparator />
            <OtpGroup>
              <OtpSlot index={4} className="size-10 uppercase" />
              <OtpSlot index={5} className="size-10 uppercase" />
              <OtpSlot index={6} className="size-10 uppercase" />
              <OtpSlot index={7} className="size-10 uppercase" />
            </OtpGroup>
          </OtpInput>
        </div>

        <div className="border-line bg-section flex flex-col items-center gap-3 rounded-xl border p-5">
          <div className="flex flex-col items-center gap-0.5 text-center">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              10-character alphanumeric code
            </Typography>
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs"
            >
              Letters &amp; numbers · maxLength=10 (5 + 5)
            </Typography>
          </div>
          <OtpInput
            maxLength={10}
            pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
            containerClassName="flex-wrap"
            aria-label="10-character verification code"
          >
            <OtpGroup className="gap-1.5">
              <OtpSlot index={0} className="size-9 text-sm uppercase" />
              <OtpSlot index={1} className="size-9 text-sm uppercase" />
              <OtpSlot index={2} className="size-9 text-sm uppercase" />
              <OtpSlot index={3} className="size-9 text-sm uppercase" />
              <OtpSlot index={4} className="size-9 text-sm uppercase" />
            </OtpGroup>
            <OtpSeparator />
            <OtpGroup className="gap-1.5">
              <OtpSlot index={5} className="size-9 text-sm uppercase" />
              <OtpSlot index={6} className="size-9 text-sm uppercase" />
              <OtpSlot index={7} className="size-9 text-sm uppercase" />
              <OtpSlot index={8} className="size-9 text-sm uppercase" />
              <OtpSlot index={9} className="size-9 text-sm uppercase" />
            </OtpGroup>
          </OtpInput>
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
      subtitle="Validation & locked states"
      title="OTP states"
      description="Compare resting empty, error validation, and disabled passcode states."
      specs={["default", "isError", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-5">
        <div className="border-line bg-section flex flex-col items-center gap-2 rounded-xl border p-5">
          <Typography as="span" className="text-foreground text-xs font-medium">
            Default
          </Typography>
          <OtpInput
            maxLength={4}
            pattern={REGEXP_ONLY_DIGITS}
            aria-label="Default PIN"
          >
            <OtpGroup>
              <OtpSlot index={0} />
              <OtpSlot index={1} />
              <OtpSlot index={2} />
              <OtpSlot index={3} />
            </OtpGroup>
          </OtpInput>
        </div>

        <div className="border-line bg-section flex flex-col items-center gap-2 rounded-xl border p-5">
          <Typography
            as="span"
            className="text-destructive-ink text-xs font-medium"
          >
            Error state
          </Typography>
          <OtpInput
            maxLength={4}
            defaultValue="1234"
            isError
            aria-label="Invalid code"
          >
            <OtpGroup>
              <OtpSlot index={0} />
              <OtpSlot index={1} />
              <OtpSlot index={2} />
              <OtpSlot index={3} />
            </OtpGroup>
          </OtpInput>
          <Typography as="span" className="text-destructive-ink text-xs">
            Verification code expired or incorrect.
          </Typography>
        </div>

        <div className="border-line bg-section flex flex-col items-center gap-2 rounded-xl border p-5">
          <Typography
            as="span"
            className="text-foreground-muted text-xs font-medium"
          >
            Disabled
          </Typography>
          <OtpInput
            maxLength={4}
            defaultValue="4821"
            disabled
            aria-label="Disabled code"
          >
            <OtpGroup>
              <OtpSlot index={0} />
              <OtpSlot index={1} />
              <OtpSlot index={2} />
              <OtpSlot index={3} />
            </OtpGroup>
          </OtpInput>
        </div>
      </div>
    </Stage>
  ),
});
