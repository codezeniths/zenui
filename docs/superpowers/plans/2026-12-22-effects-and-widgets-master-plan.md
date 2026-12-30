# ZenUI Effects & Widgets Master Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Port all 19 active effect and widget families from `reference/web/src/components/` into `zenui` cleanly—preserving proven logic while stripping all Nightglass/Nexync/Symbiote pollution and legacy styling—complete with contract/behavior tests, `package.json` exports, and Storybook galleries matching Phase 2 base story chemistry.

**Architecture:** Each family keeps its base component untouched (`base` never imports `effects/` or `widgets/`). Pure drop-in visual/motion wrappers live in `effects/<kebab-name>.tsx` with `data-effect="<name>"`; stateful/interactive flows or custom-API components live in `widgets/<kebab-name>.tsx`; internal helpers use a `_` prefix so `scripts/generate-exports.mjs` excludes them. Every batch ships its implementation, tests, exports, and `stories/effects.stories.tsx` / `stories/widgets.stories.tsx` together.

**Tech Stack:** React 19, TypeScript 6, Tailwind CSS v4, `class-variance-authority`, `motion/react` (no `framer-motion`), `lucide-react`, `three` / `@react-three/fiber` (background + theme-toggler only), `embla-carousel`, Vitest + `vitest-axe`, Storybook 11.

**Spec:** [docs/migration/effects-triage.md](../../migration/effects-triage.md)

## Global Constraints

- **Use Bun.** Format with `bun run format`. Generate exports with `bun run generate:exports`. Release gate is `bun run verify`.
- **Zero old-theme pollution:** zero hits for `nightglass`, `nexync`, `symbiote`, `danger`, raw hex/rgb colors, Tailwind `/opacity` modifiers (`bg-primary/20`), `dark:` color overrides, numeric `z-*` utilities (`z-0`, `z-10`, `z-20`), or undeclared CSS variables (`--accent-violet` → `var(--violet)`).
- **Replace `framer-motion` with `motion/react`** (`feedback/progress-loader`).
- **No registry/composite patterns:** no `EFFECT_REGISTRY`, no `effect="..."` selector prop on base, no `Object.assign(Component, ...)`, no base → effect/widget imports.
- **No raw HTML semantic elements** in effects, widgets, or stories; use `Typography`, `Button`, `Card`, `Badge`, `Separator`, etc. (`aria-hidden="true"` decorative `<span>`s are allowed in non-story files).
- **Full 17-color palette:** any effect/widget accepting a `color`/`tone`/`palette`/`tint` prop supports and showcases all 17 roles (`primary`, `secondary`, `success`, `warning`, `info`, `destructive`, `rose`, `orange`, `amber`, `gold`, `olive`, `emerald`, `teal`, `cyan`, `indigo`, `violet`, `fuchsia`) plus `neutral`/`default` where applicable.
- **Scope exclusions:** `inputs/input/effects/spotlight-input.tsx` and `overlay/dialog/effects/spotlight-dialog.tsx` are **dropped**. `overlay/drawer/effects/smooth-drawer.tsx` is **already folded into `overlay/drawer` base** (do not re-create under `drawer/effects/`).
- **Card unification:** all card effects live under `src/components/panels/card/effects/` (no `surface-effects/` directory).
- **Preserve reduced motion & cleanup:** every animation honors `prefers-reduced-motion: reduce`; every effect cleans up timers, listeners, observers, RAF loops, and WebGL contexts on unmount; no browser API access during render or module init.
- **Story visual chemistry (Phase 2 standard):** every `effects.stories.tsx` and `widgets.stories.tsx` wraps showcases in `<Stage>` (with `category`, `subtitle`, `title`, `description`, `specs`, `surface="ambient" | "flat"`, `align`, `height`), uses `<Card>` / `<Badge>` / `<Typography>` / `<Separator>` / `<Matrix>` / `<Section>` from `#storybook/kit`, and showcases: (1) `Gallery` overview (tagged `!test` when heavy), (2) full **17-color matrix** if colored, (3) variants/sizes/orientations/directions, and (4) states (`disabled`, `loading`, interactive) or `play` flows for widgets.

## Review Focus

1. **Bare-package imports inside `effects/*.tsx`:** `scripts/check-styles.mjs` resolves `"react"`, `"motion/react"`, and `"lucide-react"` relative to `dirname(path)` (`.../effects/react`) and falsely fails `invalid dependency`. Pinned by **Task 0**.
2. **Effect timer / RAF / WebGL leaks on unmount:** `RippleButton`, `BellButton`, `UndoButton`, `HoldButton`, `AnimatedGridPattern`, `DotField`, `BackgroundRipple`, and the fluid `theme-toggler` shader create timers, observers, or animation loops that throw or leak if unmounted mid-flight. Pinned by explicit unmount assertions in each owning task's test.
3. **`asChild` single-child boundary & `disabled` semantics on drop-in effects:** Wrapping children inside extra elements when `asChild={true}` breaks Radix `Slot`. Every effect contract test renders `<Effect asChild><a href="#x">Link</a></Effect>` and asserts `data-slot`, `data-effect`, and no nested button/anchor errors.
4. **Hardcoded `dark:` overrides & `/opacity` modifiers in `background` (72 `dark:`, 126 `/opacity`) and `button` (66 `/opacity`):** Must be converted to semantic `color-mix(in oklab, var(--token) X%, transparent)` or semantic `*-subtle`/`*-muted` tokens so all 17 themes work in both light and dark modes. Pinned by `bun run check:styles` and `bun run check:contrast` at every task gate.
5. **Cross-component `framer-motion` & `StatusSpinner` import order:** `feedback/progress-loader` imports `framer-motion` (must migrate to `motion/react`) and `button/widgets/status-button` imports `StatusSpinner` (so `feedback/spinner` MUST land before `primitives/button/widgets/`).

---

## Pre-Flight Gate

### Task 0: Fix `scripts/check-styles.mjs` Bare-Import Bug & Document CSS Rules

**Files:**

- Modify: `scripts/check-styles.mjs:490-535`
- Test: `scripts/test-rules.mjs`

**Interfaces:**

- Produces: accurate dependency checking for `effects/*.tsx` files that import bare npm packages (`react`, `motion/react`, `lucide-react`, etc.).

- [ ] **Step 1: Add a regression test case in `scripts/test-rules.mjs`** asserting that an `effects/sample.tsx` importing `"react"` and `"motion/react"` passes, while importing `"./other-effect"` still fails `invalid dependency`.
- [ ] **Step 2: Run `bun run check:styles` and verify the new bare-import test fails** with `invalid dependency react`.
- [ ] **Step 3: Guard the relative-path check in `scripts/check-styles.mjs`** so it only runs when `node.text.startsWith(".") || node.text.startsWith("#")`, leaving bare npm package imports alone.
- [ ] **Step 4: Confirm CSS effect convention in `scripts/check-styles.mjs`** for scoped `@keyframes` and custom properties inside `effects/` (ensure local `--*` vars declared on the scoped selector pass `ownClasses` and decide whether `color-mix`/gradient declarations in component CSS are validated against semantic `var(--*)` tokens rather than banned outright).
- [ ] **Step 5: Run `bun run check:styles`** — Expected: PASS with 0 errors.
- [ ] **Step 6: Commit** `fix(scripts): ignore bare package imports in check-styles effect check`

---

## Shared Effect Contract Helper

### Task 0.5: Confirm `effects-triage.md` & Add Shared Effect Test Helper

**Files:**

- Read: `docs/migration/effects-triage.md`
- Create (optional): `test/effect-contract.tsx` (only after 3+ families share the exact helper, per DRY rule — start with inline parameterized loops per family and extract at the 3rd use).

**Owner decisions required before Task 15 (`controls/theme-toggler`):**

- Pick neutral name replacing `symbiote-*`: **`fluid-theme-toggle`** _(recommended)_, `liquid-theme-toggle`, or `orbital-liquid-toggle`.

---

## Implementation Batches (Strict Topological Order)

Every task below follows the **same 5-step execution loop**:

1. Write failing contract/behavior test(s) (`__tests__/<comp>.effects.test.tsx` and/or `__tests__/<comp>.widgets.test.tsx`), including `data-slot`, `data-effect`, `ref` forwarding, `className` merge, `asChild`, `disabled`, unmount cleanup (where timers/RAFs exist), and `vitest-axe`.
2. Run the targeted test file with `bun run test <path>` — verify FAIL.
3. Port & clean the files from `reference/web/src/components/<ref-path>` into `src/components/<zenui-path>`, replacing all `@nexync/*` imports with `#lib/cn` / `#components/*`, stripping Nightglass/raw colors/`/opacity`/`dark:`/numeric `z-*`/`danger`, honoring `prefers-reduced-motion`, and expanding color maps to **all 17 semantic/categorical roles**.
4. Author `stories/effects.stories.tsx` (and `stories/widgets.stories.tsx` where widgets exist) using `<Stage>`, `<Card>`, `<Badge>`, `<Typography>`, `<Matrix>`, `<Section>` with full 17-color matrices, variants, sizes, orientations, and states.
5. Run `bun run generate:exports`, `bun run format`, `bun run check:tokens`, `bun run check:styles`, `bun run typecheck`, `bun run lint`, and `bun run test <path>` — verify ALL pass — then commit.

---

### Task 1: `feedback/spinner` (9 Effects + 1 Widget)

**Ref:** `reference/web/src/components/feedback/spinner/effects/` (10 files)
**Target:** `src/components/feedback/spinner/`
**Interfaces:**

- Consumes: `Spinner`, `spinner.variants.ts`, `motion/react`, `lucide-react`
- Produces: `effects/{concentric,destructive,dots-ring,liquid-wave,motion-loader,orbital,spark,success,warning}-spinner.tsx`, `widgets/status-spinner.tsx` (exports `StatusSpinner`, `StatusSpinnerState`, `StatusSpinnerVariant` — consumed by Task 3 `StatusButton`)
- Cleanups: 18 old-theme hits, 7 `/opacity` modifiers, 2 numeric `z-*` → semantic stacking tokens; expand color-accepting spinners to all 17 colors.
- Stories: `stories/effects.stories.tsx` (`Gallery`, `Colors` 17-color matrix, `Sizes`, `Speeds`), `stories/widgets.stories.tsx` (`StatusSpinner` morph/state cycle with `play` checks).
- Tests: `__tests__/spinner.effects.test.tsx`, `__tests__/spinner.widgets.test.tsx`.

### Task 2: `primitives/button` Effects (7 Effects)

**Ref:** `reference/web/src/components/core/button/effects/` (7 files)
**Target:** `src/components/primitives/button/`
**Interfaces:**

- Consumes: `Button`, `ButtonProps`, `ButtonSpinner`, `button.css`
- Produces: `effects/{gradient-button,hover-border-gradient,interactive-hover-button,pulsating-button,ripple-button,shimmer-button,shiny-button}.tsx`
- Cleanups: replace `danger` → `destructive`, strip raw `#ffffff`/`rgba(255,255,255,...)`, convert `/opacity` modifiers, replace numeric `z-*` with `z-base`/`z-raised`/`z-decor`, clear ripple timeouts on unmount, expand `GradientButton` & `HoverBorderGradient` to **all 17 colors**.
- Stories: `stories/effects.stories.tsx` (`Gallery`, `GradientColors` 17 colors, `HoverBorderColors` 17 colors, `VariantsAndStates` including `isLoading`/`disabled`/`pulseVariant`).
- Tests: `__tests__/button.effects.test.tsx`.

### Task 3: `primitives/button` Widgets (9 Widgets)

**Ref:** `reference/web/src/components/core/button/actions/` (9 files)
**Target:** `src/components/primitives/button/widgets/`
**Interfaces:**

- Consumes: `Button`, `Typography`, `Input` (`SaveButton`), `Popover`/`Label`/`Textarea` (`MorphPopover`), `StatusSpinner` from Task 1 (`StatusButton`)
- Produces: `widgets/{add-to-cart-button,bell-button,hold-button,morph-popover,save-button,slide-to-confirm,status-button,tear-button,undo-button}.tsx`
- Cleanups: replace `SAVE20-NEXYNC` fixture copy, replace `any` timer refs with `ReturnType<typeof setInterval> | null`, clean up RAF/timers on unmount, remove `/opacity` & `danger`.
- Stories: `stories/widgets.stories.tsx` (one interactive showcase per widget with state badges & `play` interactions).
- Tests: `__tests__/button.widgets.test.tsx` (quantity stepper, hold-to-complete, slide-to-confirm, undo countdown cancel/commit, status retry/reset, unmount cleanup).

### Task 4: `primitives/typography` (5 Effects + 5 Widgets)

**Ref:** `reference/web/src/components/core/typography/effects/` (10 files)
**Target:** `src/components/primitives/typography/`
**Interfaces:**

- Consumes: `Typography`, `Button` (for `MarkerText` & `SpoilerText`)
- Produces:
  - `effects/{animated-gradient-text,animated-shiny-text,aurora-text,dia-text-reveal,text-animate}.tsx`
  - `widgets/{marker-text,spoiler-text,text-hover-effect,typing-animation,video-text}.tsx`
- Cleanups: 12 old-theme hits, 5 raw colors, 3 `/opacity`, 2 numeric `z-*`.
- Stories: `stories/effects.stories.tsx` (`Gallery`, `ColorPresets` across semantic roles, `AnimationModes`), `stories/widgets.stories.tsx` (`MarkerText`, `SpoilerText`, `TextHoverEffect`, `TypingAnimation`, `VideoText`).
- Tests: `__tests__/typography.effects.test.tsx`, `__tests__/typography.widgets.test.tsx`.

### Task 5: `panels/card` (12 Unified Effects + 2 Widgets + 1 Helper)

**Ref:** `reference/web/src/components/core/card/effects/` (15 files)
**Target:** `src/components/panels/card/` _(unified under `effects/`, no `surface-effects/` split!)_
**Interfaces:**

- Produces:
  - `effects/_tone-utils.ts` (all 17 semantic/categorical color tokens)
  - `effects/{ambient-glow,border-beam,card-spotlight,comet-card,gradient-hover-border,gradient-wash,interactive-3d-card,magic-card,orbital-rings,particle-card,perspective-card,shine-border}.tsx`
  - `widgets/{card-flip,expandable-card}.tsx`
- Cleanups: 39 old-theme hits, 15 raw colors, 4 `dark:` overrides, 2 `/opacity`.
- Stories: `stories/effects.stories.tsx` (`Gallery`, `TonePalette` 17-color matrix, `MotionAnd3D`, `BordersAndGlows`), `stories/widgets.stories.tsx` (`CardFlip`, `ExpandableCard`).
- Tests: `__tests__/card.effects.test.tsx`, `__tests__/card.widgets.test.tsx`.

### Task 6: `layout/background` (20 Effects + 1 Helper)

**Ref:** `reference/web/src/components/others/background/effects/` (21 files)
**Target:** `src/components/layout/background/`
**Interfaces:**

- Produces: `effects/_fade-mask.ts` + 20 effect components listed in `docs/migration/effects-triage.md` §2.5.
- Cleanups: fix `--accent-violet` → `var(--violet)`, remove all 72 `dark:` overrides, 126 `/opacity` modifiers, 20 raw colors, 9 numeric `z-*`, 30 old-theme hits; honor `prefers-reduced-motion` and clean up canvas/RAF/ResizeObserver/R3F resources.
- Stories: `stories/effects.stories.tsx` (`Gallery` tagged `!test`, `Patterns`, `Interactive`, `Atmospheric`, `ShaderAndCanvas` tagged `!test`).
- Tests: `__tests__/background.effects.test.tsx` (mount, unmount cleanup, `data-effect`, reduced motion, `vitest-axe`).

### Task 7: `panels/carousel` (11 Effects + Internal `_plugins/`)

**Ref:** `reference/web/src/components/feedback/carousel/effects/` (23 files)
**Target:** `src/components/panels/carousel/`
**Interfaces:**

- Produces: `effects/_plugins/*.ts` + 11 carousel effects (`cards`, `coverflow`, `cube`, `fade`, `flip`, `interactive-3d`, `marquee`, `opacity`, `parallax`, `scale`, `wheel`).
- Cleanups: 11 old-theme hits, 7 raw colors.
- Stories: `stories/effects.stories.tsx` (`Gallery`, `Transitions3D`, `ParallaxAndOpacity`, `MarqueeAndWheel` with orientation demos where supported).
- Tests: `__tests__/carousel.effects.test.tsx`.

### Task 8: `feedback/loader` (4 Effects)

**Ref:** `reference/web/src/components/feedback/loader/effects/` (4 files)
**Target:** `src/components/feedback/loader/`
**Cleanups:** 7 old-theme hits, 12 `/opacity`.
**Stories & Tests:** `stories/effects.stories.tsx` (`Gallery`, `Sizes`), `__tests__/loader.effects.test.tsx`.

### Task 9: `feedback/progress-loader` (2 Effects + 3 Widgets)

**Ref:** `reference/web/src/components/feedback/progress-loader/effects/` (5 files + reference stories)
**Target:** `src/components/feedback/progress-loader/`
**Cleanups:** migrate `framer-motion` → `motion/react`, 5 old-theme hits, 8 `/opacity`; full 17-color support on color-accepting treatments.
**Stories & Tests:** `stories/effects.stories.tsx`, `stories/widgets.stories.tsx`, `__tests__/progress-loader.{effects,widgets}.test.tsx`.

### Task 10: `feedback/rating` (1 Widget) & `feedback/toast` (1 Widget)

**Ref:** `rating/effects/helpful-rating.tsx`, `toast/effects/morph-toast.tsx` (+ reference toast stories)
**Target:** `src/components/controls/rating/widgets/helpful-rating.tsx`, `src/components/feedback/toast/widgets/morph-toast.tsx`
**Stories & Tests:** `stories/widgets.stories.tsx` + `__tests__/*.widgets.test.tsx` for both families.

### Task 11: `controls/slider` (1 Effect) & `controls/toggle` (1 Effect)

**Ref:** `slider/effects/liquid-slider.tsx` (+ reference story), `toggle/effects/glow-toggle.tsx`
**Target:** `src/components/controls/slider/effects/liquid-slider.tsx`, `src/components/controls/toggle/effects/glow-toggle.tsx`
**Cleanups:** full 17-color support on both!
**Stories & Tests:** `stories/effects.stories.tsx` (`Gallery`, `Colors` 17-color matrix, `Sizes` & `States`) + `__tests__/*.effects.test.tsx`.

### Task 12: `navigation/tabs` (11 Effects + `_shared.ts`)

**Ref:** `reference/web/src/components/navigation/tabs/effects/` (12 files + reference story)
**Target:** `src/components/navigation/tabs/effects/`
**Cleanups:** expand `_shared.ts` `TABS_TONE_TOKENS` from 7 → **all 17 colors**, clean 12 old-theme hits, 9 `/opacity`, 13 numeric `z-*`.
**Stories & Tests:** `stories/effects.stories.tsx` (`Gallery`, `ToneMatrix` 17 colors, `DisplayModes` icon/text/both, `Orientation` where supported), `__tests__/tabs.effects.test.tsx`.

### Task 13: `navigation/stepper` (1 Effect) & `navigation/nav` (2 Widgets)

**Ref:** `stepper/effects/glow-stepper.tsx`, `nav/effects/{morphic-nav,split-nav}.tsx`
**Target:** `src/components/navigation/stepper/effects/`, `src/components/navigation/nav/widgets/`
**Cleanups:** clean 9 numeric `z-*` in `nav`, full 17-color support in `glow-stepper`.
**Stories & Tests:** `stepper/stories/effects.stories.tsx`, `nav/stories/widgets.stories.tsx`, unit/contract tests.

### Task 14: `navigation/command-menu`, `navigation/dock`, `navigation/dropdown-menu` (4 Widgets)

**Ref:** `command-palette.tsx`, `{floating-dock,tool-dock}.tsx`, `account-menu.tsx`
**Target:** respective `widgets/` directories under `src/components/navigation/`
**Cleanups:** clean 3 numeric `z-*` in `dock`, `/opacity` mods, replace `@nexync/*` imports.
**Stories & Tests:** `stories/widgets.stories.tsx` + `__tests__/*.widgets.test.tsx` for each.

### Task 15: `controls/theme-toggler` (1 Widget — Pending Neutral Name Decision)

**Ref:** `reference/web/src/components/others/theme-toggler/effects/symbiote-*` (8 files + reference story)
**Target:** `src/components/controls/theme-toggler/widgets/` (using owner-approved neutral name: e.g. `fluid-theme-toggle.tsx` + `_*.ts(x)` helpers)
**Cleanups:** **129 `symbiote`/old-theme hits**, **37 raw colors**, 6 `/opacity`, 1 numeric `z-*`; integrate with `#theme/theme-provider` (with standalone fallback), ensure WebGL context disposal on unmount & reduced-motion fallback.
**Stories & Tests:** `stories/widgets.stories.tsx` (sizes, states, speed/physics notes), `__tests__/theme-toggler.widgets.test.tsx`.

---

## Final Verification Gate

### Task 16: Full Repository Verification

- [ ] Run `bun run generate:exports && bun run format`
- [ ] Run `bun run verify` (covers titles, exports, `check:tokens`, `check:styles`, `check:contrast`, `test:exports`, `typecheck`, `lint`, `format:check`, `test`, `build:storybook`, `test:storybook`)
- [ ] Verify `docs/migration/PROGRESS.md` reflects completed Phases 3 & 4
- [ ] Verify `reference/web/` is untouched and `git status` shows only intentional changes
