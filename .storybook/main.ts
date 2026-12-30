import { sceneTitle, title } from "../src/storybook/title.ts";
import type { StorybookConfig } from "@storybook/react-vite";

export default {
  framework: "@storybook/react-vite",
  stories: [
    "../src/components/!(_shared)/*/stories/*.stories.tsx",
    "../src/components/!(_shared)/*/stories/{effects,widgets}/*.stories.tsx",
    "../src/storybook/scenes/*.stories.tsx",
  ],
  experimental_indexers: (defaults = []) =>
    defaults.map((indexer) => ({
      ...indexer,
      createIndex(file, options) {
        const scene =
          /[/\\]storybook[/\\]scenes[/\\]([a-z0-9-]+)\.stories\.tsx$/.exec(
            file,
          )?.[1];
        if (scene)
          return indexer.createIndex(file, {
            ...options,
            makeTitle: () => sceneTitle(scene).title,
          });
        const nested =
          /[/\\]components[/\\]([^/\\]+)[/\\]([^/\\]+)[/\\]stories[/\\](effects|widgets)[/\\]([a-z0-9-]+)\.stories\.tsx$/.exec(
            file,
          );
        if (nested) {
          const [, domain, component, kind, subname] = nested;
          const args = [
            domain,
            component,
            kind === "effects" ? "Effects" : "Widgets",
            subname,
          ] as Parameters<typeof title>;
          return indexer.createIndex(file, {
            ...options,
            makeTitle: () => title(...args).title,
          });
        }
        const match =
          /[/\\]components[/\\]([^/\\]+)[/\\]([^/\\]+)[/\\]stories[/\\](base|effects|widgets|showcase)\.stories\.tsx$/.exec(
            file,
          );
        if (!match) return indexer.createIndex(file, options);
        // The CI checker validates this tuple against the generated tree.
        const [, domain, component, kind] = match;
        const args = [
          domain,
          component,
          kind?.toUpperCase().slice(0, 1) + String(kind?.slice(1)),
        ] as Parameters<typeof title>;
        return indexer.createIndex(file, {
          ...options,
          makeTitle: () => title(...args).title,
        });
      },
    })),
  docs: {
    defaultName: "Docs",
  },
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-themes",
    "@storybook/addon-vitest",
  ],
} satisfies StorybookConfig;
