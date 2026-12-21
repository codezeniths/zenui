import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
} from "@storybook/addon-docs/blocks";

/**
 * Slot-ready autodocs layout for Base, Effects, and Widgets stories.
 * Showcase and full-screen Scenes opt out via `tags: ["!autodocs"]`.
 *
 * Future extensions:
 * - Phase 4: Effect matrix / motion notes and Widget keyboard/state guides
 * - Phase 5: Showcase scenario cross-links once showcase stories land
 */
export function ZenDocsPage() {
  return (
    <>
      <Title />
      <Subtitle />
      <Description />
      <Primary />
      <Controls sort="requiredFirst" />
      <Stories includePrimary={false} title="Examples" />
    </>
  );
}
