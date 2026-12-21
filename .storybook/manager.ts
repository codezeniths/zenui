import { addons } from "storybook/manager-api";
import { create } from "storybook/theming";

addons.setConfig({
  theme: create({
    base: "light",
    brandTitle: "Component Library",
  }),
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
