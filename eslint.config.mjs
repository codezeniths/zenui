import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import a11y from "eslint-plugin-jsx-a11y";
import hooks from "eslint-plugin-react-hooks";
import globals from "globals";
import ts from "typescript-eslint";

const stories = "**/stories/**";
const boundary = (...patterns) => [
  "error",
  {
    patterns: [
      "@codezeniths/zenui",
      "@codezeniths/zenui/**",
      "#components/*/*/*",
      ...patterns,
    ].map((group) => ({ group: [group] })),
  },
];

export default defineConfig(
  globalIgnores([
    ".github/modernize/**",
    "dist/**",
    "coverage/**",
    "storybook-static/**",
    "reference/**",
    "showcase/dist/**",
  ]),
  js.configs.recommended,
  {
    files: ["**/*.mjs"],
    languageOptions: { globals: globals.node },
  },
  {
    files: ["**/*.{ts,tsx}"],
    extends: [ts.configs.recommendedTypeChecked],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        project: "./tsconfig.dev.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { "jsx-a11y": a11y, "react-hooks": hooks },
    rules: {
      ...a11y.flatConfigs.recommended.rules,
      ...hooks.configs.recommended.rules,
      "sort-imports": [
        "error",
        { ignoreCase: true, allowSeparatedGroups: true },
      ],
    },
  },
  {
    ignores: [stories],
    rules: { "no-restricted-imports": boundary("**/stories", stories) },
  },
  {
    files: ["src/components/*/*/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": boundary(
        "**/stories",
        stories,
        "../**",
        "**/effects",
        "**/effects/**",
      ),
    },
  },
  {
    files: ["src/theme/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": boundary(
        "**/stories",
        stories,
        "**/components",
        "**/components/**",
        "**/effects",
        "**/effects/**",
      ),
    },
  },
  {
    files: ["showcase/src/**/*.{ts,tsx}"],
    languageOptions: {
      parserOptions: {
        project: "./showcase/tsconfig.json",
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "../../src",
                "../../src/**",
                "../../../src",
                "../../../src/**",
                "../../../../src",
                "../../../../src/**",
                "../../../../../src",
                "../../../../../src/**",
                "#components/**",
                "#theme/**",
                "#lib/**",
                "#storybook/**",
              ],
              message:
                "Import ZenUI only through public @codezeniths/zenui/* paths, never into library src/.",
            },
          ],
        },
      ],
    },
  },
);
