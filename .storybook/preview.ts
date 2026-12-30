import addonThemes, { withThemeByClassName } from "@storybook/addon-themes";
import { DEFAULT_THEME, THEMES } from "#theme/themes";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { createElement } from "react";
import { definePreview } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { ThemedDocsContainer } from "./docs/themed-docs-container";
import { ThemeSync } from "./docs/theme-sync";
import { ZenDocsPage } from "./docs/docs-page";

import "./preview.css";

const VIEWPORT_OPTIONS = {
  laptopLarge: {
    name: "Large Laptop (1440×900)",
    styles: {
      width: "1440px",
      height: "900px",
    },
    type: "desktop" as const,
  },
  ...INITIAL_VIEWPORTS,
};

export default definePreview({
  addons: [addonDocs(), addonA11y(), addonThemes()],
  tags: ["autodocs"],
  parameters: {
    backgrounds: { disable: true },
    a11y: { test: "todo" },
    viewport: {
      options: VIEWPORT_OPTIONS,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      container: ThemedDocsContainer,
      page: ZenDocsPage,
      toc: true,
      source: { excludeDecorators: true },
    },
    options: {
      storySort: (a: { title: string }, b: { title: string }) => {
        const domains = [
          "Primitives",
          "Panels",
          "Fields",
          "Controls",
          "Navigation",
          "Overlay",
          "Feedback",
          "Layout",
          "Scenes",
        ];
        const kinds = ["Base", "Effects", "Widgets", "Showcase"];
        const [d = "", c = "", k = ""] = a.title.split("/");
        const [e = "", f = "", g = ""] = b.title.split("/");
        return (
          domains.indexOf(d) - domains.indexOf(e) ||
          c.localeCompare(f) ||
          kinds.indexOf(k) - kinds.indexOf(g)
        );
      },
    },
  },
  initialGlobals: { palette: DEFAULT_THEME },
  globalTypes: {
    palette: {
      description: "Theme",
      toolbar: {
        icon: "paintbrush",
        items: THEMES.map((theme) => ({
          value: theme.id,
          title: theme.label,
          right: theme.fonts.sans,
        })),
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: { light: "", dark: "dark" },
      defaultTheme: "light",
    }),
    (Story, context) =>
      createElement(ThemeSync, {
        palette: context.globals.palette,
        viewMode: context.viewMode,
        children: createElement(Story),
      }),
  ],
});
