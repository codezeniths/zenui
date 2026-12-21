# ZenUI Master Development Plan

> **For agentic workers:** Follow the **Per-Component Supervised Loop** below with `superpowers:test-driven-development`, `superpowers:verification-before-completion`, and the repo's `.agents/skills/zenui-*` skills (`zenui-component`, `zenui-styling`, `zenui-effects`, `zenui-audit`). Do **not** implement any component without presenting its Component Proposal and receiving explicit human sign-off.

**Goal:** Rebuild all 69 component families from `reference/web` into `@codezeniths/zenui` in five clean, cycle-free sequential phases: **Phase 0.5: Guardrails & Reference Semantic Analysis → Phase 1: All 69 Base Components (pure topological order, Waves 1–7) → Phase 2: All 69 Base Stories (`base.stories.tsx`) → Phase 3: All Effects & Widgets + Contract/Widget Tests → Phase 4: All Effect & Widget Stories (`effects.stories.tsx`, `widgets.stories.tsx`) → Phase 5: Showcase Stories (`showcase.stories.tsx`) & Scenes**.

**Architecture:** Each family lives under `src/components/<domain>/<component>/` with strict unidirectional dependencies (`stories → effects/widgets → base → shared/theme`). Bases remain zero-effect, zero-widget, and server-compatible by default (`"use client"` only where hooks/state/DOM interaction live); effects wrap the base via `data-effect="<name>"` and pass a parameterized contract test; widgets live under `widgets/` when an item introduces its own interaction model or required props.

**Tech Stack:** Bun (`bun@1.4.3`), React 19, TypeScript 6 (`strict`, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, `verbatimModuleSyntax`), Tailwind CSS v4 + `tw-animate-css`, `tsdown` (unbundled ESM + `.d.mts`), Vitest (`unit` on `happy-dom` + `storybook` on Playwright Chromium) + `vitest-axe`, Storybook 11, ESLint 9, Prettier.

**Source Docs Synthesized:** `AGENTS.md`, `agents/{components,effects,styling,colors,surfaces,typography,accessibility,testing}.md`, `docs/{consuming,decisions}.md`, `docs/plan/{implementation-order-plan,migration-plan,storybook-showcase-theme,storybook-stage}.md`, and `.agents/skills/zenui-*/SKILL.md`.

---

## Global Non-Negotiables (Single-Source Checklist)

1. **Protected Tree:** 69 folders across 7 domains (`core`, `feedback`, `inputs`, `layout`, `navigation`, `others`, `overlay`) plus `src/components/_shared/` and `src/lib/`. Never add, delete, move, or rename a domain/component folder without explicit owner approval + updating `docs/decisions.md` + `bun run generate:titles`. (`reference/web/src/components/feedback/animated-circular-progress-bar` was only a 4-line alias re-exporting `CircularProgress` and is **not** a folder in `zenui`.)
2. **Read-Only Reference:** Never modify `reference/web`. Port by understanding behavior while rewriting to ZenUI standards.
3. **Zero Old-Theme / Product Pollution (`scripts/check-styles.mjs`):** Case-insensitive ban in code/strings/JSX/CSS/comments on all 17 `THEME_IDS` (including `nightglass`, `onyx`, `tokyo-midnight`, etc.), `zenui`, `codezeniths`, `nexync`, `vererafy`, and real vendor/brand names.
4. **Strict Token-Only Styling (`scripts/check-styles.mjs` + `scripts/check-tokens.mjs`):**
   - No raw colors (`#hex`, `rgb()`, `hsl()`, `oklch()`), gradients, `bg-white`, `text-black`, `text-gray-*`, `text-muted-foreground` (use `text-foreground-muted`), `dark:*` overrides, opacity slashes on color tokens (`bg-primary/50`), arbitrary brackets (`[...]`, `(--var)`), dynamic template `className` fragments, numeric `z-50` / `z-[999]` (use `z-index.css` ladder: `z-base`, `z-raised`, `z-dropdown`, `z-popover`, `z-scrim`, `z-dialog`, `z-tooltip`, `z-toast`, etc.), or unapproved `shadow-*` (only `shadow-float`, `shadow-dialog`, `shadow-none`).
   - Pair backgrounds and foregrounds accurately (`bg-c` + `text-c-foreground`; `bg-c-subtle`/`bg-c-muted` + `text-c-ink*`; `bg-card` + `text-card-foreground*`; `bg-field` + `text-field-foreground`; `bg-tooltip` + `text-tooltip-foreground`).
   - Component CSS: `<component>.css` with `.zen-*` rules using `var(--token)` only, registered once in `src/styles/components.css` (`@import "../components/<domain>/<component>/<component>.css";`).
5. **Import & Barrel Boundaries (`eslint.config.mjs` + `scripts/check-styles.mjs` + `tsdown.config.ts`):**
   - Base files (`src/components/<domain>/<comp>/*.{ts,tsx}`): **cannot** import `../**`, `./effects/**`, `./widgets/**`, `./stories/**`, `src/storybook/**`, `src/components/_shared/stage/**`, or `@codezeniths/zenui*`. Cross-component imports MUST use public source entry `@/components/<domain>/<other>`.
   - `index.ts`: explicit named exports for the **base, base parts, and base types only** (`.js` extension for sibling ESM resolution, e.g., `export { Button, type ButtonProps } from "./button.js";`). Never `Object.assign(Base, ...)` or effect registries/props (`effect="..."`).
   - Effects (`effects/<kebab-name>.tsx`): named `ComponentName` export; import only base (`../<comp>.js`), `_shared`/`lib`, and tokens. Never import another effect or widget.
   - Widgets (`widgets/<kebab-name>.tsx`): named `ComponentName` export; reclassify `reference/web`'s `actions/*` and any non-drop-in `effects/*` here.
   - `"use client"`: only on modules owning hooks, state, context, or browser interaction; verified against `dist/*.mjs` by `scripts/check-build.mjs`.
6. **Base Component Contract:**
   - Semantic HTML element, React 19 `ref` prop, `className` merging via `cn()`, native props forwarded, `data-slot="<component-slug>"` on root and stable `data-slot` on parts.
   - Interactive roots support `asChild` (composing events, child `ref`, semantics, and blocking activation when disabled/loading).
   - Full `disabled`, `loading`, `invalid`/error ARIA states; no raw `any` or unexplained casts under `tsconfig.json`.
7. **Effect Contract (12 Rules in `agents/effects.md`):**
   - Renders the actual base; forwards all base props (`children`, events, `ref`, `className`); adds only `data-effect="<name>"` preserving `data-slot`; optional effect-only props only; preserves variants, sizes, `disabled`, `loading`, and `asChild` single-child boundary (prefer CSS pseudo-elements when extra DOM nodes would break `asChild`); honors `prefers-reduced-motion`; pointer-transparent & `aria-hidden` decorations; focus rings visible; cleans up observers/timers/RAFs; no browser access during render or module init.
8. **Dependencies (`AGENTS.md` + `docs/decisions.md`):**
   - Before installing any package: verify stable version with `npm view <pkg> version`, use caret ranges in `dependencies`, commit `bun.lock`. Owner approval required before adding dependencies (especially effect dependencies).
9. **No Raw HTML Semantic Elements (`scripts/check-styles.mjs` + `agents/components.md` §5):** Never write raw `<h1>`–`<h6>`, `<p>`, `<span>` (in stories/scenes, or non-`aria-hidden` text in components), `<small>`, `<code>`, `<kbd>`, `<blockquote>`, `<label>`, `<button>`, `<input>`, `<textarea>`, `<select>`, `<option>`, `<form>`, `<fieldset>`, `<legend>`, `<hr>`, `<progress>`, `<table>`/`<tr>`/`<th>`/`<td>`, `<details>`, `<summary>`, `<dialog>`, `<nav>`, `<img>`, or standalone `<a>` in any component, effect, widget, story, or scene. Only a base component's own implementation may render its own underlying primitive element; everything else must compose the matching ZenUI component (`Typography`, `Label`, `Button`, `Input`, `Textarea`, `Checkbox`, `Select`, `Separator`, `Progress`, `Table`, `Dialog`, `Collapsible`, `Accordion`, `Nav`, `Form`, etc.). `<a>` is only allowed inside `asChild` (`<Typography asChild>`, `<Button asChild>`) or navigation primitives. Structural containers (`<div>`, `<section>`, `<article>`, `<header>`, `<footer>`, `<main>`, `<aside>`, `<ul>`, `<ol>`, `<li>`) remain allowed.

- Allowed files during component build: `stories/base.stories.tsx`, `stories/effects.stories.tsx` (required iff non-`_` `effects/*.tsx` exists), `stories/widgets.stories.tsx` (required iff non-`_` `widgets/*.tsx` exists). **`stories/showcase.stories.tsx` is deferred to the final Showcase phase.**
- Use `preview.meta({ ...title("<domain>", "<component>", "<Kind>"), component: ... })` from `../../../../storybook/title` + `../../../../../.storybook/preview`. Never hand-write `title`.
- Use `Stage`, `StageItem`, `Matrix`, `Section`, `Frame` from `../../../../storybook/kit` and deterministic copy from `../../../../storybook/fixtures`.
- `base.stories.tsx`: `Playground` (Controls-driven) + `Matrix` stories for `Variants`, `Sizes`, `States` + `Composition` (grouping/nesting/`asChild`).
- `effects.stories.tsx`: one story per effect (matrix of default, tones, sizes, loading, disabled + effect `args`/`argTypes`), a `Contract` story, and a `Gallery` story (grid with animations paused until visible/hovered, tagged `!test`).
- `widgets.stories.tsx`: one story per widget showing states and interactive flow with Storybook `play` functions (no `setTimeout` hacks).

---

## Pre-Implementation Tooling & Foundation Audit (Wave 0)

Baseline check already run: `check:tokens`, `check:styles`, `typecheck`, and `eslint src` pass on the empty scaffold. However, **five concrete gaps** must be resolved in Wave 0 before building Component 1 (`typography`):

| #   | Gap / Trap Observed in Repo                                                                                                 | Required Action in Wave 0                                                                                                                                                                                                                                         | Owner Decision Needed?                                                                                                   |
| --- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 0.1 | `scripts/check-styles.mjs` (L255–266) requires `stories/showcase.stories.tsx` as soon as `index.ts` exists                  | Update `check-styles.mjs` so `showcase.stories.tsx` is only checked when `--require-showcase` (or a flag/env) is passed, OR keep a strict Phase toggle until Showcase Phase D                                                                                     | Approve gating `showcase.stories.tsx` check until Showcase Phase                                                         |
| 0.2 | `eslint .` and `prettier --check .` scan `reference/` (including `reference/web/node_modules`)                              | Add `"reference/**"` to `eslint.config.mjs` `globalIgnores`, `.prettierignore`, and `tsconfig.dev.json` `exclude`                                                                                                                                                 | Approve excluding `reference/**` from root lint/format/tsc                                                               |
| 0.3 | `src/lib/` has no `cn()` helper yet                                                                                         | Port `cn()` (`clsx` + `extendTailwindMerge` configured for ZenUI's 17 color families, 5 surface layers, and 14 typography font-size tokens) into `src/lib/cn.ts` + unit test verifying token groups don't clobber each other (`text-card-foreground` + `text-h5`) | Approve installing `clsx` and `tailwind-merge` (verify via `npm view`)                                                   |
| 0.4 | Core primitive packages (`class-variance-authority`, `@radix-ui/react-slot`, `lucide-react`) are absent from `package.json` | Verify latest stable versions with `npm view`, install Wave 0–2 base deps (hold effect/widget-specific deps like `motion`, `three`, `cmdk`, `vaul`, `sonner`, etc. until their owning component/effect wave)                                                      | Approve initial core deps (`clsx`, `tailwind-merge`, `class-variance-authority`, `@radix-ui/react-slot`, `lucide-react`) |
| 0.5 | `src/storybook/fixtures.ts` only has 44 lines of starter fixtures                                                           | Extend `fixtures.ts` incrementally with generic, product-neutral base/effect sample strings as components need them (keep full cloud-console world fixtures out until Showcase Phase A/B)                                                                         | Confirm keeping `fixtures.ts` lightweight until Showcase Phase                                                           |

---

## Per-Component Supervised Workflow (Applied to Every Component #1–#69)

Every component follows this exact 4-stage human-supervised cycle:

### Stage 0 — Component Proposal (Stop for Human Direction)

Before writing code for the current component, review its entry in `docs/migration/semantic-analysis.md` and `reference/web/src/components/<domain>/<component>/`, then present a concise 5-line diff-from-reference summary covering:

1. **Base API & Files:** semantic element(s), parts, variants, sizes, states, `asChild` support, `"use client"` boundary, CSS needed, and every cleanup vs `reference/web` (`secondary` remapping, dropped bloat/aliases, removed `Object.assign`, `data-slot`, `ref` forwarding).
2. **Human Input:** Wait for the user to approve or adjust before implementing.

### Stage 1 — Base Component (`base` + `variants` + `css` + unit tests)

1. Follow `superpowers:test-driven-development` + `zenui-component` + `zenui-styling`:
   - Write failing unit tests in `__tests__/<component>.test.tsx` (rendering, `data-slot`, native props, `ref` forwarding, `className` merge, variants/sizes, `disabled`/`loading`/`invalid` states, keyboard interactions, `asChild` behavior & disabled-activation prevention, `vitest-axe` accessibility check).
   - Implement `<component>.tsx`, `<component>.variants.ts` (if applicable), `<component>.css` (if needed, registered in `src/styles/components.css`), and `index.ts` (base exports only).
   - Run `bun run test`, `bun run check:styles`, `bun run typecheck`, `bun run lint`, and `bun run build`.
   - Log any API change in `docs/migration/api-changes.md` and update `docs/migration/PROGRESS.md`.

---

## Phase 2 — Base Stories (`base.stories.tsx` Across All 69 Components)

Once all 69 base components exist, author `stories/base.stories.tsx` in Wave 1–7 order using `Stage`, `Matrix`, `StageItem`, `fixtures.ts`, and real ZenUI companion components (`Button`, `Input`, `Checkbox`, `Switch`, `Textarea`, `Card`, `Form`, etc.) with **zero raw HTML semantic elements** and zero story voids. Enable `--require-base-stories` in `scripts/check-styles.mjs` and verify via `bun run verify` (`build:storybook` + `test:storybook` Chromium + `addon-a11y`).

---

## Phase 3 — Effects & Widgets + Contract/Widget Tests (After Phase 2)

For each component with effects or widgets (`docs/migration/effects-triage.md`):

1. **Proposal:** Confirm effect vs widget classification, approved neutral renames for theme-named items, and any third-party attribution.
2. **Implementation & Tests (`zenui-effects`):** Write parameterized contract test (`__tests__/<component>.effects.test.tsx`) and widget flow tests (`__tests__/<component>.widgets.test.tsx`), then implement effects (`effects/<kebab-name>.tsx`) and widgets (`widgets/<kebab-name>.tsx`).

---

## Phase 4 — Effect & Widget Stories (`effects.stories.tsx`, `widgets.stories.tsx`)

Author `stories/effects.stories.tsx` (one story per effect + `Contract` + `Gallery` tagged `!test`) and `stories/widgets.stories.tsx` (one story per widget with `play` functions). Verify with `bun run verify`.

---

## Component Implementation Roadmap (Waves 1–7, 69 Components)

Order follows `docs/plan/implementation-order-plan.md` so every cross-component import resolves cleanly. Deferred cross-component effects/widgets/stories are tracked at the exact checkpoints below.

### Wave 1 — Fundamental Primitives (2 components)

1. `core/typography` (prereq: —) — _Hold `effects/marker-text.tsx` and `effects/spoiler-text.tsx` until `button` (#3); hold `Input`-dependent story compositions until `input` (#19)._
2. `inputs/label` (prereq: —) — _Hold `Card`/`Input`/`Checkbox`/`Switch`/`Textarea`-dependent stories/compositions until `card` (#38)._

### Wave 2 — Primary Building Blocks (6 components)

3. `core/button` (prereq: `typography`) — _Hold `widgets/morph-popover.tsx` until `label` (#2) + `textarea` (#20); hold `widgets/save-button.tsx` until `input` (#19); hold `widgets/status-button.tsx` until `spinner` (#48)._
   - **Wave 2 Checkpoint A (after #3 `button`):** Complete `typography` effects `marker-text.tsx` & `spoiler-text.tsx` + update `typography/stories/effects.stories.tsx`.
4. `core/avatar` (prereq: `typography`)
5. `core/icon` (prereq: `typography`)
6. `core/accordion` (prereq: `typography`)
7. `feedback/progress` (prereq: `typography`)
8. `feedback/circular-progress` (prereq: `typography`) — _Inspect `reference/web/.../animated-circular-progress-bar` (alias only) to confirm all behavior is in `circular-progress`._

### Wave 3 — Core Compositions (10 components)

9. `core/badge` (prereq: `typography`, `button`)
10. `others/background` (prereq: `typography`, `button`)
11. `core/collapsible` (prereq: `typography`, `button`)
12. `overlay/alert` (prereq: `typography`, `button`)
13. `overlay/tooltip` (prereq: `typography`, `button`)
14. `overlay/sheet` (prereq: `typography`, `button`)
15. `overlay/drawer` (prereq: `typography`, `button`)
16. `navigation/nav` (prereq: `typography`, `button`)
17. `navigation/navigation-menu` (prereq: `typography`, `button`)
18. `feedback/navigation-progress-bar` (prereq: `typography`, `button`)

### Wave 4 — Input Primitives & Supporting Components (19 components)

19. `inputs/input` (prereq: `typography`, `label`, `badge`)
    - **Wave 4 Checkpoint A (after #19 `input`):** Finish `typography` Input-dependent stories (`base`/`effects`), and finish `button/widgets/save-button.tsx` (+ tests & widget story entry).
20. `inputs/textarea` (prereq: `typography`, `label`, `badge`)
    - **Wave 4 Checkpoint B (after #20 `textarea`):** Finish `button/widgets/morph-popover.tsx` (+ tests & widget story entry).
21. `inputs/checkbox` (prereq: `typography`, `label`, `badge`)
22. `inputs/switch` (prereq: `typography`, `badge`)
23. `inputs/radio` (prereq: `typography`, `label`, `badge`)
24. `inputs/select` (prereq: `typography`, `badge`)
25. `inputs/slider` (prereq: `typography`, `button`, `badge`)
26. `inputs/toggle` (prereq: `typography`, `badge`)
27. `inputs/otp-input` (prereq: `typography`, `badge`)
28. `inputs/signature-pad` (prereq: `typography`, `button`, `badge`) — _Hold Form-integrated story example until `form` (#69)._
29. `core/separator` (prereq: `typography`, `badge`)
30. `layout/scrollable` (prereq: `typography`, `badge`)
31. `layout/aspect-ratio` (prereq: `typography`, `badge`)
32. `layout/grid` (prereq: `typography`, `button`, `badge`)
33. `layout/resizable` (prereq: `typography`, `badge`)
34. `others/calendar` (prereq: `typography`, `badge`)
35. `overlay/hovercard` (prereq: `typography`, `button`, `avatar`, `badge`)
36. `feedback/toast` (prereq: `typography`, `button`, `badge`)
37. `feedback/progress-loader` (prereq: `typography`, `button`, `background`)

### Wave 5 — Intermediate Composites (10 components)

38. `core/card` (prereq: `typography`, `button`, `avatar`, `progress`, `circular-progress`, `badge`, `background`, `separator`)
    - **Wave 5 Checkpoint A (after #38 `card`):** Finish `label` stories (`inputs/label/stories/base.stories.tsx`).
39. `overlay/dialog` (prereq: `typography`, `label`, `button`, `input`)
40. `overlay/alert-dialog` (prereq: `typography`, `button`, `input`)
41. `overlay/popover` (prereq: `typography`, `label`, `button`, `input`, `textarea`)
42. `inputs/field` (prereq: `typography`, `label`, `badge`, `input`)
43. `inputs/input-group` (prereq: `typography`, `button`, `badge`, `input`)
44. `inputs/phone-input` (prereq: `typography`, `badge`, `input`, `select`)
45. `inputs/upload-input` (prereq: `typography`, `button`, `badge`, `input`)
46. `inputs/rating` (prereq: `typography`, `button`, `textarea`) — _(Note: folder lives under `feedback/rating` in `zenui`!)_
47. `others/table` (prereq: `typography`, `badge`, `input`)

### Wave 6 — Advanced Compositions (21 components)

48. `feedback/spinner` (prereq: `typography`, `button`, `card`)
    - **Wave 6 Checkpoint A (after #48 `spinner`):** Finish `button/widgets/status-button.tsx` (+ tests & `widgets.stories.tsx` completion).
49. `feedback/loader` (prereq: `typography`, `button`, `card`)
50. `feedback/carousel` (prereq: `typography`, `button`, `badge`, `card`)
51. `feedback/skeleton` (prereq: `typography`, `table`)
52. `feedback/scroll-progress` (prereq: `typography`, `button`, `badge`, `card`)
53. `layout/container` (prereq: `typography`, `button`, `card`)
54. `navigation/breadcrumb` (prereq: `typography`, `card`)
55. `navigation/context-menu` (prereq: `typography`, `card`)
56. `navigation/dropdown-menu` (prereq: `typography`, `button`, `card`)
57. `navigation/menubar` (prereq: `typography`, `button`, `card`)
58. `navigation/command-menu` (prereq: `typography`, `button`, `card`, `dialog`)
59. `navigation/marking-menu` (prereq: `typography`, `button`, `card`)
60. `navigation/dock` (prereq: `typography`, `button`, `card`)
61. `navigation/pagination` (prereq: `typography`, `button`, `input`, `table`)
62. `navigation/stack-panel` (prereq: `typography`, `button`, `card`)
63. `navigation/stepper` (prereq: `typography`, `label`, `button`, `input`, `switch`, `card`)
64. `navigation/tabs` (prereq: `typography`, `badge`, `background`, `card`)
65. `inputs/datetime-picker` (prereq: `typography`, `label`, `button`, `badge`, `calendar`, `card`, `popover`)
66. `inputs/location-input` (prereq: `typography`, `button`, `badge`, `input`, `scrollable`, `card`, `popover`) — _Hold Form integration story until #69._
67. `inputs/search-input` (prereq: `typography`, `button`, `badge`, `input`, `scrollable`, `card`, `popover`) — _Hold Form integration story until #69._
68. `others/theme-toggler` (prereq: `typography`, `button`, `badge`, `card`)

### Wave 7 — Form & Integration Completion (1 component + checkpoints)

69. `inputs/form` (prereq: all form/input/overlay/card primitives above)
    - **Wave 7 Checkpoint:** Complete Form-integrated stories/examples for `signature-pad`, `location-input`, and `search-input` (or house multi-control Form demos under `form/stories/`).

**End-of-Components Gate (Before Showcase Phase):**

- All 69 families have Base + Effects/Widgets + `base.stories.tsx` + `effects.stories.tsx` (where applicable) + `widgets.stories.tsx` (where applicable).
- `bun run verify` (with showcase gate still scoped) + `bun run build` + `bun run test:exports` + `bun run check:package` + `bun run test:consumers` all pass.

---

## Final Phase — Showcase Stories & Scenes (After All 69 Components)

Execute Phases A–F of `docs/plan/storybook-showcase-theme.md`:

- **Phase S-A — World Spec Decisions:** Approve the fictional cloud platform brand constant, marketing vs console scope, region naming style, and chart fidelity.
- **Phase S-B — Showcase Fixtures (`src/storybook/fixtures/`):** Implement typed, deterministic modules (`platform.ts`, `people.ts`, `resources.ts`, `deployments.ts`, `metrics.ts`, `logs.ts`, `billing.ts`, `catalog.ts`, `copy.ts`, `index.ts`) + fixture tests (determinism, unique IDs, zero banned/vendor names).
- **Phase S-C — Kit & Tooling Activation:** Extend `src/storybook/kit.tsx` if needed for console/card/full-bleed showcase frames; enable mandatory `showcase.stories.tsx` enforcement in `scripts/check-styles.mjs` + banned-word & fixture-usage checks.
- **Phase S-D — `showcase.stories.tsx` Across All 69 Components (Domain by Domain):**
  - 1–2 base scenarios per component, at most 1 card-sized scenario per effect or widget, realistic neighbor composition using `fixtures` only.
- **Phase S-E — Full-Screen Scenes (`src/storybook/scenes/`):**
  - Console overview, Create resource, Database detail, Deployment and logs, Billing and usage, Team and access, Marketplace, Docs and changelog, Landing (if approved).
- **Phase S-F — Release Readiness Verification (`zenui-audit`):**
  - `bun run verify`, `bun run test:themes` / `bun run check:contrast`, `bun run test:consumers`, packed tarball entry & tree-shake size review, visual review across all 17 themes in light and dark modes.
