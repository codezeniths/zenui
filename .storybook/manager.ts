import { create, themes } from "storybook/theming";
import { addons } from "storybook/manager-api";

function createManagerTheme(isDark: boolean) {
  return create({
    ...(isDark ? themes.dark : themes.light),
    brandTitle: "Component Library",
  });
}

const colorSchemeQuery =
  typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : undefined;

addons.setConfig({
  theme: createManagerTheme(colorSchemeQuery?.matches ?? false),
  sidebar: {
    showRoots: true,
    collapsedRoots: [
      "panels",
      "fields",
      "controls",
      "navigation",
      "overlay",
      "feedback",
      "layout",
      "scenes",
    ],
  },
});

colorSchemeQuery?.addEventListener("change", (event) => {
  addons.setConfig({ theme: createManagerTheme(event.matches) });
});
