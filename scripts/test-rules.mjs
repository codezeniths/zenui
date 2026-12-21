import assert from "node:assert/strict";
import { audit } from "./check-styles.mjs";
const base = "src/components/primitives/button/button.tsx";
const story = "src/components/primitives/button/stories/base.stories.tsx";
const render = (value) => '<button className="' + value + '"/>';
for (const value of [
  "typography-h5 text-card-foreground",
  "bg-primary text-primary-foreground hover:bg-primary-emphasis",
  "bg-card text-card-foreground border-line",
  "px-4 rounded-lg flex font-sans z-dialog",
  "bg-success-subtle text-success-ink",
]) {
  assert.deepEqual(audit(base, render(value)), []);
}
for (const value of [
  "bg-white",
  "text-gray-500",
  "text-muted-foreground",
  "bg-[#123456]",
  "rounded-[17px]",
  "bg-primary text-success-foreground",
  "dark:bg-card",
  "font-[Inter]",
  "z-[999]",
  "z-50",
  "bg-primary/50",
]) {
  assert(audit(base, render(value)).length, value);
}
for (const [path, source] of [
  [base, 'import "./effects/glow"'],
  [base, 'import "./widgets/dropdown"'],
  [base, 'import "./stories/base.stories"'],
  [base, '<div data-theme="onyx" />'],
  [base, '<div style={{color:"red"}}/>'],
  [base, "<div>Codezeniths</div>"],
  [base.replace("button.tsx", "effects/a.tsx"), 'import "./b"'],
  [base.replace(".tsx", ".css"), ".example{background:#123}"],
  [story, 'export default {title:"Primitives/Button/Base"}'],
])
  assert(audit(path, source).length, source);
const meta =
  'import {title} from "../../../../storybook/title"; export default {...title("primitives","button","Base")}';
assert.deepEqual(audit(story, meta), []);
assert(audit(story, meta.replace("button", "avatar")).length);
console.log("Component rule regression tests passed");

assert(
  audit(base, 'import {Stage} from "#components/_shared/stage/stage"').length,
);
assert.deepEqual(
  audit(
    "src/storybook/scenes/demo.stories.tsx",
    'import {Stage} from "../kit"',
  ),
  [],
);
for (const bad of [
  "<h1>Title</h1>",
  "<p>Copy</p>",
  "<span>Text</span>",
  "<button>Click</button>",
  "<input />",
  "<textarea />",
  "<select />",
  "<label>Name</label>",
  "<hr />",
  "<table />",
  "<a href='#x'>Link</a>",
]) {
  assert(
    audit(
      story,
      'import {title} from "../../../../storybook/title"; export default {...title("primitives","button","Base")}; export const S = () => ' +
        bad,
    ).length,
    bad,
  );
}
assert.deepEqual(
  audit(
    story,
    'import {title} from "../../../../storybook/title"; export default {...title("primitives","button","Base")}; export const S = () => <Typography asChild><a href="#ok">Link</a></Typography>;',
  ),
  [],
);
assert.deepEqual(audit(base, '<span aria-hidden="true" />'), []);
assert(
  audit(
    story,
    'import {title} from "../../../../storybook/title"; export default {...title("primitives","button","Base")}; export const S = () => <span aria-hidden="true" />;',
  ).length,
);
console.log("Semantic HTML replacement rule tests passed");
for (const bad of [
  "// Nightglass helper",
  "export * from './button';",
  "export const Button = Object.assign(BaseButton, { Shimmer });",
  "Button.Shimmer = Shimmer;",
]) {
  assert(audit(base, bad).length, bad);
}
assert(
  audit(base, '<div style={{color:"red"}}/>').length,
  "inline style color",
);
assert.deepEqual(
  audit(
    "src/components/primitives/button/button.variants.ts",
    'cva("inline-flex", { variants: { color: { primary: "bg-primary" } }, defaultVariants: { color: "primary" } });',
  ),
  [],
);
console.log("Comment pollution and legacy pattern tests passed");
