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
const build = () => run(resolve("node_modules/tsdown/dist/run.mjs"));
try {
  for (const path of [
    "package.json",
    "tsconfig.json",
    "tsdown.config.ts",
    "src/theme",
    "src/styles",
  ]) {
    cpSync(path, join(cwd, path), { recursive: true });
  }
  write(
    "src/components/core/typography/index.ts",
    'export { Typography, type TypographyProps } from "./typography.js";',
  );
  write(
    "src/components/core/typography/typography.tsx",
    "export interface TypographyProps {text:string} export function Typography({text}:TypographyProps){return <span>{text}</span>}",
  );
  write(
    "src/components/layout/card/index.ts",
    'export { Card, type CardProps } from "./card.js";',
  );
  write(
    "src/components/layout/card/card.tsx",
    `import { Typography, type TypographyProps } from "@/components/core/typography";
 export interface CardProps extends TypographyProps { }
 export function Card(props:CardProps){return <Typography {...props}/>} `,
  );
  write(
    "src/components/layout/card/effects/glow.tsx",
    '"use client"; export function Glow(){return <i/>}',
  );
  write(
    "src/components/layout/card/stories/card.stories.ts",
    'throw new Error("story")',
  );
  build();
  run(resolve("scripts/copy-styles.mjs"));
  run(resolve("scripts/check-build.mjs"));
  write(
    "consumer.mts",
    `import {Card,type CardProps} from "@codezeniths/zenui/card";
 import {Glow} from "@codezeniths/zenui/card/effects/glow";
 import {Typography} from "@codezeniths/zenui/typography";
 const props:CardProps={text:"ok"};
 Card(props);Typography(props);Glow();
 // @ts-expect-error text is required
 Card({});
 // @ts-expect-error implementation files are private
 import "@codezeniths/zenui/components/layout/card/card";`,
  );
  run(
    resolve("node_modules/typescript/bin/tsc"),
    "--ignoreConfig",
    "--noEmit",
    "--strict",
    "--module",
    "nodenext",
    "--noUncheckedSideEffectImports",
    "consumer.mts",
  );
  run(
    "--input-type=module",
    "-e",
    `import {Card} from "@codezeniths/zenui/card";
 import {renderToString} from "react-dom/server";
 import {createElement} from "react";
 if(renderToString(createElement(Card,{text:"ok"}))!=="<span>ok</span>")throw Error("Card render failed");`,
  );
  write("src/components/core/card/index.ts", "export const duplicate = true");
  assert.throws(build, /Duplicate public entry/);
  console.log("Component exports and consumer types verified");
} catch (error) {
  console.error(error.stdout, error.stderr);
  throw error;
} finally {
  rmSync(cwd, { recursive: true, force: true, maxRetries: 3 });
}
