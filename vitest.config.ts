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
