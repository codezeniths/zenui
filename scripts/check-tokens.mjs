import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import postcss from "postcss";
import { THEMES, THEME_IDS } from "../src/theme/themes.ts";
export const roles =
  "primary secondary success warning info destructive rose orange amber gold olive emerald teal cyan indigo violet fuchsia".split(
    " ",
  );
const read = (name) =>
  postcss.parse(readFileSync("src/styles/" + name + ".css", "utf8"));
const colors = read("colors"),
  fonts = read("typography");
export const palette = new Set();
colors.walkDecls(/^--color-/, (d) => {
  palette.add(d.prop.slice(8));
});
for (const role of roles)
  for (const suffix of [
    "",
    "-foreground",
    "-emphasis",
    "-muted",
    "-subtle",
    "-ink",
    "-ink-muted",
    "-ink-subtle",
  ])
    assert(palette.has(role + suffix), "Missing color " + role + suffix);
assert.equal(new Set(THEME_IDS).size, 17);
assert.deepEqual(
  THEMES.map((t) => t.id),
  THEME_IDS,
);
for (const { id, fonts: families } of THEMES) {
  const selector = '[data-theme="' + id + '"]';
  const rules = (root) =>
    root.nodes.filter((r) => r.selector?.includes(selector));
  const cores = rules(colors);
  assert.equal(cores.length, 2, id);
  assert.equal(cores.filter((r) => r.selector.includes(".dark")).length, 1, id);
  const stacks = rules(fonts);
  assert.equal(stacks.length, 1, id);
  const declarations = stacks[0].nodes.filter((n) => n.type === "decl");
  assert.equal(declarations.length, 3, id);
  for (const [key, font] of Object.entries(families))
    assert(
      declarations.some(
        (d) =>
          d.prop === "--font-" + key && d.value.startsWith('"' + font + '"'),
      ),
      id + " " + key,
    );
  for (const rule of cores)
    rule.walkDecls((d) =>
      assert(
        d.prop === "color-scheme" ||
          /^(oklch|var|color-mix)\(/.test(d.value) ||
          /^--(_|mix-)/.test(d.prop),
        "Unexpected theme property " + d.toString(),
      ),
    );
}
console.log(
  THEMES.length + " themes and " + palette.size + " color tokens checked",
);
