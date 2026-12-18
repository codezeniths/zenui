import { cpSync, globSync } from "node:fs";

cpSync("src/styles", "dist/styles", { recursive: true });

// Preserve relative imports from styles/components.css in the published package.
for (const file of globSync("components/**/*.css", {
  cwd: "src",
  exclude: ["**/stories/**", "**/__tests__/**", "**/*.module.css"],
})) {
  cpSync(`src/${file}`, `dist/${file}`);
}
