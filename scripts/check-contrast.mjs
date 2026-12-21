import { compile } from "@tailwindcss/node";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { THEME_IDS } from "../src/theme/themes.ts";
import { roles } from "./check-tokens.mjs";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.setContent(
    "<!doctype html><html><head></head><body></body></html>",
  );
  const compiler = await compile(
    readFileSync("src/styles/globals.css", "utf8"),
    { base: resolve("src/styles"), onDependency() {} },
  );
  await page.addStyleTag({
    content: compiler.build(["bg-background", "font-sans"]),
  });
  const { issues, total } = await page.evaluate(
    ({ ids, roles }) => {
      const root = globalThis.document.documentElement;
      const canvas = globalThis.document
        .createElement("canvas")
        .getContext("2d", { willReadFrequently: true });
      const pairs = [
        "background",
        "section",
        "sidebar",
        "card",
        "dialog",
        "popover",
        "field",
        "tooltip",
      ].map((bg) => [
        bg,
        bg === "background" ? "foreground" : bg + "-foreground",
      ]);
      for (const role of roles)
        pairs.push(
          [role, role + "-foreground"],
          [role + "-emphasis", role + "-foreground"],
          [role + "-subtle", role + "-ink"],
          [role + "-subtle", role + "-ink-muted"],
          [role + "-subtle", role + "-ink-subtle"],
          [role + "-muted", role + "-ink"],
        );
      const issues = [];
      let total = 0;
      for (const id of ids)
        for (const mode of ["light", "dark"]) {
          root.dataset.theme = id;
          root.classList.toggle("dark", mode === "dark");
          const css = globalThis.getComputedStyle(root);
          function luminance(token) {
            const color = css.getPropertyValue("--" + token).trim();
            if (!color || !globalThis.CSS.supports("color", color))
              throw Error(
                "Missing " +
                  id +
                  " " +
                  mode +
                  " " +
                  token +
                  " value=" +
                  color +
                  " layer=" +
                  css.getPropertyValue("--layer-0"),
              );
            canvas.fillStyle = color;
            canvas.fillRect(0, 0, 1, 1);
            const [r, g, b] = Array.from(
              canvas.getImageData(0, 0, 1, 1).data,
              (c) => {
                const n = c / 255;
                return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
              },
            );
            return 0.2126 * r + 0.7152 * g + 0.0722 * b;
          }
          for (const [bg, fg] of pairs) {
            const a = luminance(bg),
              b = luminance(fg);
            const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
            total++;
            if (ratio < 4.5)
              issues.push({ id, mode, bg, fg, ratio: +ratio.toFixed(3) });
          }
        }
      return { issues, total };
    },
    { ids: THEME_IDS, roles },
  );
  console.log(total + " pairs tested, " + issues.length + " below 4.5:1");
  if (issues.length) {
    console.table(
      process.argv.includes("--coverage") ? issues.slice(0, 5) : issues,
    );
    if (!process.argv.includes("--coverage")) process.exitCode = 1;
  }
} finally {
  await browser.close();
}
