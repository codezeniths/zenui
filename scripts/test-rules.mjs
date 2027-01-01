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
  [base.replace("button.tsx", "effects/a.tsx"), 'import "../widgets/w"'],
  [base.replace(".tsx", ".css"), ".example{background:#123}"],
  [story, 'export default {title:"Primitives/Button/Base"}'],
])
  assert(audit(path, source).length, source);
assert.deepEqual(
  audit(
    base.replace("button.tsx", "effects/a.tsx"),
    'import { useState } from "react"; import { motion } from "motion/react"; import { Sparkles } from "lucide-react"; import { Button } from "../button"; export const A = () => <Button />;',
  ),
  [],
);
const meta =
  'import {title} from "../../../../storybook/title"; export default {...title("primitives","button","Base")}';
assert.deepEqual(audit(story, meta), []);
assert(audit(story, meta.replace("button", "avatar")).length);

const nestedEffectStory =
  "src/components/primitives/button/stories/effects/shimmer-button.stories.tsx";
const nestedWidgetStory =
  "src/components/primitives/button/stories/widgets/hold-button.stories.tsx";
const nestedEffectMeta =
  'import {title} from "../../../../../storybook/title"; export default {...title("primitives","button","Effects","shimmer-button")}';
const nestedWidgetMeta =
  'import {title} from "../../../../../storybook/title"; export default {...title("primitives","button","Widgets","hold-button")}';
assert.deepEqual(audit(nestedEffectStory, nestedEffectMeta), []);
assert.deepEqual(audit(nestedWidgetStory, nestedWidgetMeta), []);
assert.deepEqual(
  audit(
    nestedEffectStory,
    `import { ShimmerButton } from "../../effects/shimmer-button"; ${nestedEffectMeta}`,
  ),
  [],
);
assert.deepEqual(
  audit(
    nestedEffectStory,
    `import { ShimmerButton } from "#components/primitives/button/effects/shimmer-button"; ${nestedEffectMeta}`,
  ),
  [],
);
assert.deepEqual(
  audit(
    nestedWidgetStory,
    `import { HoldButton } from "../../widgets/hold-button"; ${nestedWidgetMeta}`,
  ),
  [],
);
assert(
  audit(
    nestedEffectStory,
    'import {title} from "../../../../../storybook/title"; export default {...title("primitives","button","Effects")}',
  ).length,
);
assert(
  audit(
    nestedEffectStory,
    nestedEffectMeta.replace("shimmer-button", "wrong-name"),
  ).length,
);
assert(
  audit(nestedEffectStory, nestedEffectMeta.replace('"Effects"', '"Base"'))
    .length,
);
assert(
  audit(
    "src/components/primitives/button/stories/effects/Bad_Name.stories.tsx",
    nestedEffectMeta,
  ).length,
);
assert(
  audit(
    nestedEffectStory,
    `${nestedEffectMeta}; export const S = () => <button>x</button>;`,
  ).length,
);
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
assert(audit(base, "<motion.span>hi</motion.span>").length, "motion.span");
assert(
  audit(
    "src/components/panels/card/card.tsx",
    "<motion.button>hi</motion.button>",
  ).length,
  "motion.button",
);
assert(
  audit(
    "src/components/primitives/typography/widgets/marker-text.tsx",
    "<mark>hi</mark>",
  ).length,
  "raw mark in typography widget",
);
assert(
  audit(
    "src/components/primitives/typography/widgets/marker-text.tsx",
    "<s>hi</s>",
  ).length,
  "raw s in typography widget",
);
assert(
  audit(
    "src/components/navigation/nav/widgets/split-nav.tsx",
    '<a href="#x">Link</a>',
  ).length,
  "standalone anchor in nav widget",
);
assert.deepEqual(
  audit(
    "src/components/primitives/typography/widgets/marker-text.tsx",
    '<Typography as="mark" variant="unstyled">hi</Typography>',
  ),
  [],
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
assert.deepEqual(
  audit(
    "src/components/feedback/spinner/spinner.css",
    ".x { animation: a var(--spinner-speed, 1s); }",
  ),
  [],
);
assert.deepEqual(
  audit(
    "src/components/feedback/spinner/spinner.css",
    ".x { color: var(--typo-missing-var, currentColor); }",
  ),
  [
    "src/components/feedback/spinner/spinner.css unknown token --typo-missing-var",
  ],
);
assert.deepEqual(
  audit(
    "src/components/feedback/../_shared/x.css",
    ".x { animation: a var(--spinner-speed, 1s); }",
  ),
  ["src/components/feedback/../_shared/x.css unknown token --spinner-speed"],
);
console.log("Comment pollution and legacy pattern tests passed");
