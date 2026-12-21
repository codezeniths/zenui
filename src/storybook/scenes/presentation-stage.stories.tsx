import { Matrix, Stage, StageItem } from "../kit";
import { fixtures } from "../fixtures";
import preview from "#.storybook/preview";
import { sceneTitle } from "../title";

const demo = fixtures.stage;
const meta = preview.meta({
  ...sceneTitle("presentation-stage"),
  component: Stage,
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <main className="mx-auto max-w-5xl px-3 py-6 sm:px-8 sm:py-12">
        <Story />
      </main>
    ),
  ],
  args: { ...demo.base, headingLevel: 1, children: null },
  argTypes: {
    surface: {
      control: "select",
      options: ["grid", "flat", "inset", "raised", "busy", "inverse"],
    },
    align: {
      control: "select",
      options: ["center", "start", "stretch", "flow"],
    },
    padding: {
      control: "select",
      options: ["none", "compact", "normal", "generous"],
    },
    height: { control: "select", options: ["fit", "small", "medium", "large"] },
    overflow: { control: "select", options: ["visible", "hidden", "auto"] },
    children: { control: false },
    actions: { control: false },
  },
});
export default meta;

export const Base = meta.story({
  render: (args) => (
    <Stage {...args}>
      <button
        type="button"
        className="bg-primary text-primary-foreground hover:bg-primary-emphasis rounded-lg px-5 py-3 font-medium"
      >
        {fixtures.actions.save}
      </button>
    </Stage>
  ),
});

export const Effects = meta.story({
  args: { ...demo.effects, align: "stretch", surface: "flat" },
  render: (args) => (
    <Stage {...args}>
      <Matrix>
        {demo.samples.map((item) => (
          <StageItem key={item.label} label={item.label}>
            <span
              className={[
                "text-subtext inline-flex items-center gap-2 rounded-full px-4 py-2 font-medium",
                item.classes,
              ].join(" ")}
            >
              <span className="size-2 rounded-full bg-current" aria-hidden />
              {demo.status}
            </span>
          </StageItem>
        ))}
      </Matrix>
    </Stage>
  ),
});

export const Showcase = meta.story({
  args: { ...demo.showcase, surface: "inset", height: "fit" },
  render: (args) => (
    <Stage
      {...args}
      actions={
        <button
          type="reset"
          form="review-preferences"
          className="border-control text-subtext hover:bg-highlight rounded-lg border px-3 py-2"
        >
          {demo.reset}
        </button>
      }
    >
      <form
        id="review-preferences"
        className="border-line bg-card text-card-foreground shadow-float w-full max-w-md space-y-5 rounded-xl border p-5"
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="bg-primary-subtle text-primary-ink flex size-10 shrink-0 items-center justify-center rounded-full font-medium"
          >
            {demo.initials}
          </span>
          <div>
            <p className="font-semibold">{fixtures.person.name}</p>
            <p className="text-subtext text-card-foreground-muted">
              {fixtures.person.role}
            </p>
          </div>
        </div>
        <label
          htmlFor="review-notify"
          aria-label={fixtures.report.title}
          className="border-line flex cursor-pointer items-start gap-3 border-t pt-4"
        >
          <input
            className="accent-primary mt-1 size-4 shrink-0"
            id="review-notify"
            type="checkbox"
            defaultChecked
          />
          <span>
            <span className="block font-medium">{fixtures.report.title}</span>
            <span className="text-subtext text-card-foreground-muted">
              {demo.notify}
            </span>
          </span>
        </label>
      </form>
    </Stage>
  ),
});
