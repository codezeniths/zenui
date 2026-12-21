import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import viteConfig from "./vite.config.ts";
export default defineConfig(({ mode }) => ({
  ...viteConfig,
  test: {
    coverage: { provider: "v8" },
    projects:
      mode === "test"
        ? [
            {
              extends: true,
              test: {
                name: "unit",
                environment: "happy-dom",
                setupFiles: ["./test/setup.ts"],
                include: ["src/**/*.test.{ts,tsx}"],
              },
            },
            {
              extends: true,
              plugins: [storybookTest({ configDir: ".storybook" })],
              optimizeDeps: {
                include: [
                  "react",
                  "react-dom",
                  "react/jsx-runtime",
                  "react/jsx-dev-runtime",
                  "react-hook-form",
                  "@hookform/resolvers/zod",
                  "@radix-ui/react-accordion",
                  "@radix-ui/react-alert-dialog",
                  "@radix-ui/react-aspect-ratio",
                  "@radix-ui/react-avatar",
                  "@radix-ui/react-checkbox",
                  "@radix-ui/react-collapsible",
                  "@radix-ui/react-context-menu",
                  "@radix-ui/react-dialog",
                  "@radix-ui/react-dropdown-menu",
                  "@radix-ui/react-hover-card",
                  "@radix-ui/react-label",
                  "@radix-ui/react-menubar",
                  "@radix-ui/react-navigation-menu",
                  "@radix-ui/react-popover",
                  "@radix-ui/react-progress",
                  "@radix-ui/react-radio-group",
                  "@radix-ui/react-scroll-area",
                  "@radix-ui/react-select",
                  "@radix-ui/react-separator",
                  "@radix-ui/react-slider",
                  "@radix-ui/react-slot",
                  "@radix-ui/react-switch",
                  "@radix-ui/react-tabs",
                  "@radix-ui/react-toggle",
                  "@radix-ui/react-toggle-group",
                  "@radix-ui/react-tooltip",
                  "@storybook/addon-a11y",
                  "@storybook/addon-docs",
                  "@storybook/addon-docs/blocks",
                  "class-variance-authority",
                  "clsx",
                  "cmdk",
                  "date-fns",
                  "embla-carousel-autoplay",
                  "embla-carousel-react",
                  "input-otp",
                  "libphonenumber-js",
                  "lucide-react",
                  "motion/react",
                  "react-day-picker",
                  "react-resizable-panels",
                  "sonner",
                  "storybook/theming",
                  "tailwind-merge",
                  "vaul",
                  "zod",
                ],
              },
              test: {
                name: "storybook",
                browser: {
                  enabled: true,
                  headless: true,
                  provider: playwright(),
                  instances: [{ browser: "chromium" }],
                },
                setupFiles: ["./.storybook/vitest.setup.ts"],
              },
            },
          ]
        : [],
  },
}));
