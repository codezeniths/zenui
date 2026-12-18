import addonThemes from "@storybook/addon-themes";
import { definePreview, type Renderer } from "@storybook/react-vite";
import { DEFAULT_THEME, THEME_IDS } from "../src/theme/types";
import "./preview.css";
import "../src/theme/styles/web/web.css";

export default definePreview({
  addons: [addonThemes()],
  initialGlobals: { palette: DEFAULT_THEME },
  globalTypes: {
    palette: {
      description: "Theme",
      toolbar: { icon: "paintbrush", items: [...THEME_IDS], dynamicTitle: true },
    },
  },
  decorators: [
    addonThemes.withThemeByClassName<Renderer>({
      themes: { light: "", dark: "dark" },
      defaultTheme: "light",
    }),
    (Story, context) => {
      document.documentElement.dataset.theme = context.globals.palette;
      return Story();
    },
  ],
});
