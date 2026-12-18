import { defineConfig } from "tsdown";
import { createRequire } from "node:module";

const manifest = createRequire(import.meta.url)("./package.json");

export default defineConfig({
  entry: [
    "src/theme/themes.ts",
    "src/theme/theme-provider.tsx",
    "src/components/*/*/index.ts",
    "src/components/*/*/effects/*.{ts,tsx}",
    "!**/{stories,__tests__}/**",
    "!**/*.{stories,test}.*",
    "!**/effects/index.ts",
  ],
  root: "src",
  format: "esm",
  target: ["es2022", "node22"],
  unbundle: true,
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
      for (const [key, value] of Object.entries(manifest.exports)) {
        if (key.endsWith(".css")) Object.assign(entries, { [key]: value });
      }
      return entries;
    },
  },
});
