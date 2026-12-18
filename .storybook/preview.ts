import "@/styles/globals.css";
import addonThemes, { withThemeByClassName } from "@storybook/addon-themes";
import { DEFAULT_THEME, isThemeId, THEME_IDS } from "@/theme/themes";
import { definePreview } from "@storybook/react-vite";

export default definePreview({
  addons: [addonThemes()],
  initialGlobals: { palette: DEFAULT_THEME },
  globalTypes: {
    palette: {
      description: "Theme",
      toolbar: {
        icon: "paintbrush",
        items: [...THEME_IDS],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: { light: "", dark: "dark" },
      defaultTheme: "light",
    }),
    (Story, context) => {
      document.documentElement.dataset.theme = isThemeId(
        context.globals.palette,
      )
        ? context.globals.palette
        : DEFAULT_THEME;
      return Story();
    },
  ],
});
