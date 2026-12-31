import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import assert from "node:assert/strict";

// Run against a disposable package so future components never collide with the fixture.
const cwd = mkdtempSync(resolve(".zenui-exports-"));
const write = (path, source) => {
  const file = join(cwd, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, source);
};
const run = (...args) =>
  execFileSync(process.execPath, args, {
    cwd,
    encoding: "utf8",
    stdio: "pipe",
  });
const generateExports = () => run(resolve("scripts/generate-exports.mjs"));

try {
  for (const path of [
    "package.json",
    "tsconfig.json",
    "src/theme",
    "src/styles",
  ]) {
    cpSync(path, join(cwd, path), { recursive: true });
  }
  write(
    "src/components/primitives/typography/index.ts",
    'export { Typography, type TypographyProps } from "./typography.tsx";',
  );
  write(
    "src/components/primitives/typography/typography.tsx",
    "export interface TypographyProps { text: string }\nexport function Typography({ text }: TypographyProps) { return <span>{text}</span>; }",
  );
  write(
    "src/components/panels/card/index.ts",
    'export { Card, type CardProps } from "./card.tsx";',
  );
  write(
    "src/components/panels/card/card.tsx",
    `import { Typography, type TypographyProps } from "#components/primitives/typography";
export interface CardProps extends TypographyProps {}
export function Card(props: CardProps) { return <Typography {...props} />; }`,
  );
  write(
    "src/components/panels/card/effects/glow.tsx",
    '"use client";\nexport function Glow() { return <i />; }',
  );
  write(
    "src/components/panels/card/stories/card.stories.ts",
    'throw new Error("story");',
  );
  write(
    "src/components/panels/card/widgets/count.tsx",
    "export function CardCount() { return <b />; }",
  );
  write(
    "src/components/panels/card/__tests__/card.test.ts",
    "throw new Error();",
  );
  generateExports();

  write(
    "consumer.mts",
    `import { Card, type CardProps } from "@codezeniths/zenui/card";
import { Glow } from "@codezeniths/zenui/card/glow";
import { CardCount } from "@codezeniths/zenui/card/count";
import { Typography } from "@codezeniths/zenui/typography";
CardCount();
const props: CardProps = { text: "ok" };
Card(props);
Typography(props);
Glow();
// @ts-expect-error text is required
Card({});
// @ts-expect-error tier-qualified paths are no longer exported
import "@codezeniths/zenui/card/effects/glow";
// @ts-expect-error domain-qualified paths are no longer exported
import "@codezeniths/zenui/panels/card/effects/glow";
// @ts-expect-error implementation files are private
import "@codezeniths/zenui/components/panels/card/card";`,
  );
  run(
    resolve("node_modules/typescript/bin/tsc"),
    "--ignoreConfig",
    "--noEmit",
    "--strict",
    "--module",
    "preserve",
    "--moduleResolution",
    "bundler",
    "--jsx",
    "react-jsx",
    "--allowImportingTsExtensions",
    "--noUncheckedSideEffectImports",
    "consumer.mts",
  );

  write(
    "src/components/panels/card/widgets/glow.tsx",
    "export function DuplicateGlow() { return <i />; }",
  );
  assert.throws(generateExports, /Duplicate public entry: \.\/card\/glow/);
  rmSync(join(cwd, "src/components/panels/card/widgets/glow.tsx"));

  write(
    "src/components/primitives/card/index.ts",
    "export const duplicate = true;",
  );
  assert.throws(generateExports, /Duplicate public entry/);
  console.log("Source package exports and consumer types verified");
} catch (error) {
  console.error(error.stdout, error.stderr);
  throw error;
} finally {
  rmSync(cwd, { recursive: true, force: true, maxRetries: 3 });
}
