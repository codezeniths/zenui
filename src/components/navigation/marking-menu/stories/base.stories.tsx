import { DEFAULT_MARKING_ITEMS, MarkingMenu } from "../index";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

const meta = preview.meta({
  ...title("navigation", "marking-menu", "Base"),
  component: MarkingMenu,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Base"
      subtitle="Radial gesture menu"
      title="MarkingMenu playground"
      description="Press-and-hold, right-click, or keyboard-driven radial navigation wheel supporting up to 8 slices."
      specs={["press-hold / flick", "right-click", "keys 1–8"]}
      surface="section"
      align="stretch"
      height="medium"
    >
      <MarkingMenu items={DEFAULT_MARKING_ITEMS} className="w-full" />
    </Stage>
  ),
});
