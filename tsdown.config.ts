/// <reference types="node" />

import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

import { defineConfig } from "tsdown";

const manifest = createRequire(import.meta.url)(
  "./package.json",
) as typeof import("./package.json");

export default defineConfig({
  entry: [
    "src/theme/themes.ts",
    "src/theme/theme-script.tsx",
    "src/theme/theme-provider.tsx",
    "src/components/*/*/index.ts",
    "src/components/*/*/effects/*.{ts,tsx}",
    "!**/{stories,__tests__}/**",
    "!**/*.{stories,test}.*",
    "!**/effects/index.{ts,tsx}",
    "!src/components/_*/**",
    "!**/effects/_*",
    "!**/effects/*.d.ts",
  ],
  root: "src",
  alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  treeshake: true,
  minify: false,
  format: "esm",
  target: ["es2022", "node22"],
  unbundle: true,
  // Check emitted client boundaries in scripts/check-build.mjs.
  inputOptions: {
    onLog(level, log, forward) {
      if (
        log.code === "MODULE_LEVEL_DIRECTIVE" &&
        log.message.includes("use client")
      )
        return;
      forward(level, log);
    },
  },
  sourcemap: true,
  dts: true,
  deps: {
    neverBundle: Object.keys({
      ...manifest.dependencies,
      ...manifest.peerDependencies,
    }),
  },
  exports: {
    customExports(entries) {
      const result: Record<string, unknown> = {
        "./package.json": "./package.json",
      };
      const themes: Record<string, string> = {
        "theme/theme-provider": "theme",
        "theme/theme-script": "theme/script",
        "theme/themes": "theme/themes",
      };
      const reserved = new Set([
        "theme",
        "hooks",
        "utils",
        "styles",
        "package.json",
      ]);
      for (const target of Object.values(entries) as unknown[]) {
        if (target === "./package.json") continue;
        if (
          typeof target !== "string" ||
          !target.startsWith("./dist/") ||
          !target.endsWith(".mjs")
        )
          throw new Error("Unexpected ESM entry: " + String(target));
        const path = target.slice(7, -4);
        let name = themes[path];
        const component =
          /^components\/[^/]+\/([^/]+)\/(index|effects\/[^/]+)$/.exec(path);
        if (component) {
          const [, slug, part] = component;
          if (!slug || reserved.has(slug) || !/^[a-z][a-z0-9-]*$/.test(slug))
            throw new Error("Invalid or reserved component name: " + slug);
          name = part === "index" ? slug : slug + "/" + part;
        }
        if (!name) throw new Error("Unexpected public module: " + path);
        const key = "./" + name;
        if (key in result) throw new Error("Duplicate public entry: " + key);
        result[key] = {
          types: target.replace(/\.mjs$/, ".d.mts"),
          import: target,
        };
      }
      for (const [key, value] of Object.entries(manifest.exports)) {
        if (key.endsWith(".css")) result[key] = value;
      }
      return result;
    },
  },
});
