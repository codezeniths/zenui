# ZenUI Effects & Widgets Parity + Per-Effect Stories Master Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restore 100% logic, CSS, and visual parity with `reference/web` across all 15 already-ported effect/widget families (cleaning only legacy branding/theme/token pollution), complete the 4 remaining unported families (`command-menu`, `dock`, `dropdown-menu`, `theme-toggler`), and rebuild every family's Storybook presentation into **dedicated per-effect and per-widget showcase components** pairing a **full-Controls Playground** with a **multi-stage deep-dive showcase**.

**Architecture:** `reference/web/src/components/` is the exact source of truth for effect logic, layer hierarchy, CSS keyframes, motion physics, and visual appearance; only legacy identifiers (`nightglass`, `nexync`, `symbiote`, `danger`, `--accent-violet`, `framer-motion`), raw colors, Tailwind `/opacity` modifiers, `dark:` overrides, numeric `z-*` utilities, and forbidden structural patterns (base→effect imports, `effect="..."` selector props, effect→effect imports, `Object.assign`) are adapted. Each family keeps its base untouched, uses `<component>.css` with fallback-safe `var(--prop, default)` reads (never re-declaring tunable defaults on child selectors), and organizes Storybook under `scripts/check-styles.mjs`, `.storybook/main.ts`, `src/storybook/title.ts`, and `agents/components.md` are updated for **Option B** (`stories/effects/<effect-kebab>.stories.tsx` and `stories/widgets/<widget-kebab>.stories.tsx`), giving every effect and widget its own Storybook sidebar entry with dedicated autodocs, a **full-Controls `Playground`**, and a **multi-stage `Showcase`**.

**Tech Stack:** React 19, TypeScript 6, Tailwind CSS v4, `class-variance-authority`, `motion/react` (no `framer-motion`), `lucide-react`, `three` / `@react-three/fiber` (`background` + `theme-toggler` only), `embla-carousel`, Vitest + `vitest-axe`, Storybook 11.

**Spec:** [docs/migration/effects-triage.md](../../migration/effects-triage.md) · **Supersedes:** `2026-12-22-effects-and-widgets-master-plan.md` & `2026-12-22-phase3-effects-and-widgets-plan.md`

---

## Current Workspace Audit (Verified 2026-12-27)

### Implementation Progress (15 / 19 Families Ported, 4 Remaining)

- **Already on disk (uncommitted working tree):** 132 files in `effects/` + `widgets/`, 20 story files, 20 test files across: `primitives/button`, `primitives/typography`, `panels/card`, `panels/carousel`, `feedback/loader`, `feedback/progress-loader`, `controls/rating`, `feedback/spinner`, `feedback/toast`, `controls/slider`, `controls/toggle`, `navigation/nav`, `navigation/stepper`, `navigation/tabs`, `layout/background`.
- **Remaining unported (12 reference files):**
  - `navigation/command-menu` (`command-palette.tsx`, 1 file)
  - `navigation/dock` (`floating-dock.tsx`, `tool-dock.tsx`, 2 files)
  - `navigation/dropdown-menu` (`account-menu.tsx`, 1 file)
  - `controls/theme-toggler` (`symbiote-*`, 8 files — blocked on neutral name approval)
- **Dropped / Folded (unchanged):** `spotlight-input.tsx` (dropped), `spotlight-dialog.tsx` (dropped), `smooth-drawer.tsx` (already folded into `overlay/drawer` base).
- **Pre-existing cleanup status:** Only 5 raw-color/rgb pollution hits remain in `src/` effects/widgets (`card-spotlight.tsx`, `ink-background.tsx`), and `scripts/check-styles.mjs` already guards bare package imports.

### Verified Parity Defects Found in Already-Ported Families

1. **CSS custom-property self-override bug** (breaks prop overrides passed from parent JSX):
   - `src/components/primitives/button/button.css` lines 120–159 re-declare `--zen-button-speed`, `--zen-button-duration`, `--zen-button-ripple-opacity`, `--zen-button-pulse-color`, `--zen-button-pulse-duration`, `--zen-button-pulse-distance`, `--zen-button-hover-color` directly on `.zen-button-*` child classes, **overriding** inherited inline variables set on `<Button>`.
   - `src/components/feedback/spinner/spinner.css` re-declares `--spinner-speed`, `--spinner-size`, `--arm-index`, `--length` directly on `.zen-spinner-*` classes.
2. **Altered animations & missing reference CSS files:**
   - `primitives/button/button.css`: `pulse-aura` / `pulse-ripple` replaced `reference/web`'s `box-shadow` pulse rings with `background-color` / `border-width`.
   - `primitives/typography/`: **68-line `typography.css` missing** (`animate-gradient`, `animate-shiny-text`, `animate-aurora`, `animate-blink-cursor`).
   - `panels/card/card.css`: **56 lines of effect CSS missing** (`@keyframes shine`, `.shine-border`, `.gradient-hover-border`, `.card-perspective-1000`, `.card-perspective-distant`, `.card-preserve-3d`).
   - `panels/carousel/carousel.css`: **45 of 50 lines dropped** (all 3D `perspective`, `preserve-3d`, `backface-visibility`, GPU classes).
   - `feedback/loader/`: **321-line `loader.css` missing** (`loader-conic-spin`, `loader-radar-sweep`, `loader-dash-spin`, `iso-square1`–`5`, `squarefadein`).
   - `feedback/toast/toast.css`: 1,127 lines in `reference/web` vs. 392 lines in `src/` — requires diff audit for `morph-toast` gooey/tier styles.
   - `feedback/progress-loader/progress-loader.css`: `shimmer` sweep curve altered (`skewX(-16deg)` / `2.6s` linear vs. `translateX(-100% -> 300%)` `2s ease-in-out`).
3. **Rewritten component logic/motion (46 flagged structural diffs):**
   - `primitives/button/effects/shiny-button.tsx`: replaced spring-driven `--x` text-mask + border-mask with generic linear surface band.
   - `primitives/typography/effects/{animated-gradient-text,animated-shiny-text,aurora-text}.tsx`: replaced CSS keyframe classes with JS `motion/react`.
   - `panels/card/effects/shine-border.tsx`: replaced CSS `animate-shine` + `.shine-border` with `motion/react`.
   - `panels/card/effects/particle-card.tsx` (70→697L): inlined a full `DotField` copy (reference imported `DotField`); must preserve exact physics/visuals via a shared non-effect helper or faithful canvas logic without violating effect→effect import rule.
   - `panels/card/effects/card-spotlight.tsx` (141→327L): switched implementation structure (`canvas` added) — diff line-by-line vs. ref.
   - `feedback/loader/effects/{isometric-loader,deploy-loader,destructive-loader,migration-loader}.tsx`: rewritten from CSS classes to JS `motion/react`/SVG (e.g. `isometric-loader` 62→279L).
   - `feedback/progress-loader/effects/blur-progress-count.tsx` (146→7L): delegates to `_shared/blur-count.tsx` — verify exact visual & prop parity.
   - `navigation/nav/widgets/split-nav.tsx`: `svg: true → false` — verify missing SVG notch/connector parity.
   - `navigation/stepper/effects/glow-stepper.tsx` (34→309L): extracted from ref base `effect="glow"` — verify visual match against ref `stepper` glow CSS.
   - Plus remaining line-count/visual diffs across `button`, `spinner`, `rating`, `toast`, `toggle`, `tabs`, `background`, `typography/widgets`.
4. **Storybook architecture gap:**
   - All 20 existing `stories/{effects,widgets}.stories.tsx` files bundle every effect into one static page with **zero per-effect showcase component files (`stories/effects/*.tsx` = 0)** and **zero per-effect Controls-driven Playgrounds**.

---

## Global Constraints

- **Use Bun.** Format with `bun run format`. Generate exports with `bun run generate:exports`. Release gate is `bun run verify`.
- **100% `reference/web` Fidelity Rule:** Before modifying any effect or widget, open the matching file(s) under `reference/web/src/components/` **side-by-side** (TSX + CSS). Preserve exact DOM layer order, CSS keyframes, easing/spring constants, SVG geometry, canvas physics, mask formulas, border widths, and default behaviors. Only change what ZenUI rules require:
  1. Legacy wording/imports: strip `nightglass`, `nexync`, `symbiote`, `SAVE20-NEXYNC`, `@nexync/*` → `#lib/cn`, `#components/*`, `#theme/*`.
  2. Tokens & styling: replace raw hex/rgb colors, Tailwind `/opacity` modifiers, `dark:` overrides, numeric `z-*`, `danger` → `destructive`, `--accent-violet` → `var(--violet)`, using `color-mix(in oklab, var(--token) X%, transparent)` and semantic `*-subtle`/`*-ink`/`z-behind`/`z-base`/`z-surface`/`z-raised`.
  3. Dependencies & contracts: `framer-motion` → `motion/react`; add `data-effect="<name>"`; preserve `data-slot`, `ref`, `className`, `asChild`, `disabled`, `isLoading`; honor `prefers-reduced-motion: reduce`; clean up timers/listeners/observers/RAFs/WebGL on unmount; keep browser APIs out of render/module init.
  4. Forbidden patterns: no `effect="..."` selector prop on base, no base→effect/widget imports, no effect→effect imports (extract shared runtime canvas/helper logic into `src/components/_shared/` or `effects/_shared/`), no `Object.assign` compound attachment on effects.
- **CSS Inheritance Rule:** Never write `--zen-foo: <default>;` inside a child animation class if a parent component sets `--zen-foo` inline. Always read `var(--zen-foo, <default>)` directly inside `animation:`, `box-shadow:`, `background:`, etc.
- **No raw HTML semantic elements** in effects, widgets, stories, or showcase components (`Typography`, `Button`, `Card`, `Badge`, `Separator`, etc.; `aria-hidden="true"` decorative `<span>` allowed in non-story files only).
- **Full 17-color role set** (exact token names from `src/styles/` and `CARD_EFFECT_TONES`):
  `primary`, `secondary`, `success`, `warning`, `info`, `destructive`, `rose`, `orange`, `amber`, `gold`, `olive`, `emerald`, `teal`, `cyan`, `indigo`, `violet`, `fuchsia`
  — plus neutral/default surface variants where the reference supports them.
- **Storybook File Structure (Option B — owner confirmed):**
  ```text
  src/components/<domain>/<component>/
    stories/
      base.stories.tsx                       # "<Domain>/<Component>/Base"
      effects.stories.tsx                    # "<Domain>/<Component>/Effects" (Gallery overview only, tagged !test when heavy)
      effects/
        <effect-kebab>.stories.tsx           # "<Domain>/<Component>/Effects/<Effect Name>" (Playground + Showcase + autodocs)
      widgets.stories.tsx                    # "<Domain>/<Component>/Widgets" (Gallery overview only)
      widgets/
        <widget-kebab>.stories.tsx           # "<Domain>/<Component>/Widgets/<Widget Name>" (Playground + Showcase + autodocs)
      showcase.stories.tsx                   # "<Domain>/<Component>/Showcase"
  ```
  - **Every effect** gets its own file `stories/effects/<effect-kebab>.stories.tsx` with `...title(domain, component, "Effects", "<effect-kebab>")`, `component: <EffectComponent>`, and **2 primary exports**:
    1. **`Playground`** — fully Controls-driven (`args` + `argTypes`) exposing **every configurable prop** of that effect (color/17-role select, reverse/direction/orientation, speed/duration, spread/size/radius, variant/preset, gradient stops, `isLoading`, `disabled`, etc.).
    2. **`Showcase`** — single multi-stage showcase containing **multiple `<Stage>` blocks** that thoroughly explore that effect (base default, all 17 color roles, directions/reversals/orientations, color-specific gradients + matching borders, sizes/radii/variants, loading/disabled/interactive states).
  - **Every widget** mirrors this in `stories/widgets/<widget-kebab>.stories.tsx` with `Playground` + `Showcase` (including `play` interaction flows).
  - Top-level `stories/effects.stories.tsx` and `stories/widgets.stories.tsx` keep `Gallery` only (tagged `!test` when heavy/canvas/WebGL) showing one crisp tile per effect/widget.

## Review Focus

1. **CSS custom-property inheritance broken by class-level defaults:** Passing `shimmerDuration="1s"`, `pulseDistance="20px"`, or `speed="2s"` appears to do nothing when the child class re-declares `--zen-button-speed: 3s`. Pinned by computed-style/inline-var assertions in **Task 1** (`button.css`) and **Task 2** (`spinner.css`).
2. **Parity drift disguised as "cleanups":** Replacing CSS keyframes with JS `motion/react`, replacing spring-driven `--x` text masks with generic linear wipes (`ShinyButton`), or dropping 3D `preserve-3d` CSS (`carousel.css`, `card.css`) passes unit tests while looking completely wrong. Pinned by mandatory side-by-side reference diff + explicit animation/layer assertions in every task.
3. **Direction/reversal & gradient props missing for rich multi-stage demos:** Where an effect supports a natural configurable axis requested for showcase exploration (e.g., `ShimmerButton` `reverse` direction + gradient interior, `HoverBorderGradient` `clockwise`, `Card` tones/directions, `Tabs` orientation/displayMode), add strictly optional, backwards-compatible props with defaults preserving the exact `reference/web` look!
4. **Effect-to-effect & Storybook-rule violations:** `ParticleCard` cannot import `DotField` from `layout/background/effects/`; `stories/effects/*.tsx` must pass `check:styles` (no raw HTML semantic tags, no raw colors, no `stories/` import from outside `stories/`). Pinned by extracting shared canvas helper into non-effect `_shared/` and running `bun run check:styles` at every task gate.
5. **Timer / RAF / WebGL / `matchMedia` leaks & `asChild` boundaries:** Every interactive or animated effect must clean up timers, observers, RAF loops, and WebGL contexts on unmount, honor `prefers-reduced-motion: reduce`, and keep single-child `asChild` valid. Pinned by parameterized contract tests + unmount assertions in every owning task.

---

## Standard 6-Step Execution Loop (Applies to Every Family Task)

1. **Side-by-Side Parity Audit:** Read the matching `reference/web/src/components/<ref-path>/` TSX + CSS + any ref `*.stories.tsx` files alongside `src/components/<zenui-path>/`. List every behavioral, layer, CSS keyframe, prop, and default difference.
2. **Restore CSS & Parity Code:** Restore missing/altered keyframes and utility classes in `<component>.css` using `var(--prop, default)` fallbacks (never re-declaring parent-tunable vars on children) and `@media (prefers-reduced-motion: reduce)` guards. Fix every diverged TSX file to match `reference/web` exactly while keeping all ZenUI token/import/contract rules intact.
3. **Author Per-Effect / Per-Widget Showcase Components:** Create one file per effect (`stories/effects/<effect-kebab>.tsx`) and per widget (`stories/widgets/<widget-kebab>.tsx`) exporting `<Name>Showcase` with multiple deep-dive `<Stage>` blocks (see exact stage specs per task).
4. **Wire `stories/effects.stories.tsx` & `stories/widgets.stories.tsx`:** Keep `Gallery` at top, then export `<Name>Playground` (full `args` + `argTypes` Controls) + `<Name>` (renders `<Name>Showcase`) for every single effect/widget, plus `play` flows for widgets.
5. **Write/Update Tests:** Add/strengthen `__tests__/<comp>.effects.test.tsx` and `__tests__/<comp>.widgets.test.tsx` asserting `data-slot`, `data-effect`, `ref` forwarding, `className` merge, `asChild`, `disabled`/`isLoading`, CSS-var/animation/prop propagation (including any restored parity prop), reduced motion, unmount cleanup, and `vitest-axe`.
6. **Verify & Commit:** Run `bun run generate:exports && bun run format && bun run check:tokens && bun run check:styles && bun run typecheck && bun run lint && bun run test <test-path>` — all PASS — then commit cleanly.

---

## Pre-Flight Gate

### Task 0: Configure Option B Per-Effect/Per-Widget Storybook Tooling

**Files:**

- Modify: `src/storybook/title.ts`
- Modify: `.storybook/main.ts`
- Modify: `scripts/check-styles.mjs`
- Modify: `scripts/test-rules.mjs`
- Modify: `agents/components.md` (§9.1–9.2)

**Interfaces:**

- Produces:
  - `title(domain, component, kind, subname?)` → `{ title: "Domain/Component/Kind" }` or `{ title: "Domain/Component/Kind/Subname" }` (capitalizing kebab-case words).
  - `.storybook/main.ts` indexes both `stories/(base|effects|widgets|showcase).stories.tsx` and `stories/(effects|widgets)/<kebab>.stories.tsx`.
  - `scripts/check-styles.mjs` validates nested story filenames and 4-arg `...title(domain, component, kind, subname)` matching disk path.
- Neutral name ruling for Task 16 (`controls/theme-toggler`): `fluid-theme-toggle` (recommended default; owner may rename later if desired).

- [ ] **Step 1:** Update `src/storybook/title.ts` to accept an optional 4th `subname?: string` parameter.
- [ ] **Step 2:** Update `.storybook/main.ts` `stories` glob and `experimental_indexers` regex for `stories/{effects,widgets}/*.stories.tsx`.
- [ ] **Step 3:** Update `scripts/check-styles.mjs` to allow `stories/(effects|widgets)/[a-z0-9-]+.stories.tsx` and verify the 4th `subname` arg matches the filename stem.
- [ ] **Step 4:** Add regression assertions in `scripts/test-rules.mjs` (valid nested `effects/shimmer-button.stories.tsx`, wrong `subname` fails, missing 4th arg fails, invalid filename fails).
- [ ] **Step 5:** Update `agents/components.md` §9.1–9.2 to document Option B.
- [ ] **Step 6:** Run `bun run check:styles && bun run typecheck`.
- [ ] **Step 7:** Commit `chore(storybook): support per-effect and per-widget story files (Option B)`.

---

## Phase A — Parity Restoration + Per-Effect Stories (15 Already-Ported Families)

> Ordered by strict dependency graph (`spinner` → `button` → `typography` → `card` → `background` → `carousel` → `loader` → `progress-loader` → `rating` / `toast` → `slider` / `toggle` → `tabs` → `stepper` / `nav`).

### Task 1: `primitives/button` — CSS Fixes, Parity Restoration & 7 Effect + 9 Widget Stories

**Files:**

- Modify: `src/components/primitives/button/button.css`
- Audit & Fix: `src/components/primitives/button/effects/{shimmer-button,shiny-button,pulsating-button,hover-border-gradient,ripple-button,gradient-button,interactive-hover-button}.tsx`
- Audit & Fix: `src/components/primitives/button/widgets/{add-to-cart-button,bell-button,hold-button,morph-popover,save-button,slide-to-confirm,status-button,tear-button,undo-button}.tsx`
- Create: `src/components/primitives/button/stories/effects/{shimmer-button,shiny-button,pulsating-button,hover-border-gradient,ripple-button,gradient-button,interactive-hover-button}.tsx`
- Create: `src/components/primitives/button/stories/widgets/{add-to-cart-button,bell-button,hold-button,morph-popover,save-button,slide-to-confirm,status-button,tear-button,undo-button}.tsx`
- Rewrite: `src/components/primitives/button/stories/effects.stories.tsx`, `src/components/primitives/button/stories/widgets.stories.tsx`
- Test: `src/components/primitives/button/__tests__/button.effects.test.tsx`, `button.widgets.test.tsx`

**Exact Parity Fixes Required:**

- **`button.css`:** Remove class-level `--zen-button-*: <default>;` declarations from `.zen-button-shimmer-slide`, `.zen-button-spin-around`, `.zen-button-rippling`, `.zen-button-pulse-aura`, `.zen-button-pulse-ripple`, `.zen-button-hover-flood`. Read `var(--zen-button-*, <default>)` directly inside `animation:` / `box-shadow:` / `background-color:`. Restore `reference/web`'s **`box-shadow` pulse** keyframes for `zen-button-pulse-aura` and `zen-button-pulse-ripple` (using `var(--zen-button-pulse-color, var(--primary))` and `var(--zen-button-pulse-distance, 10px)`). Keep `@media (prefers-reduced-motion: reduce)`.
- **`shiny-button.tsx`:** Restore `reference/web`'s exact spring-driven `--x: "100%" -> "-100%"` animation (`stiffness: 20, damping: 15, mass: 2, repeatDelay`, `scale: 0.98 -> 1`, `whileTap={{ scale: 0.96 }}`) driving **both** the masked sheen on the **text layer** AND the **border highlight** (`content-box exclude` mask) — using `motion.create(Button)` or direct ref/motion root so `<Button>` remains root with `data-slot`, `data-effect`, and `asChild` intact. Honor `useReducedMotion()`.
- **`shimmer-button.tsx`:** Restore exact `reference/web` layer stack (conic beam spark container → content + spinner → inset radial highlight → solid mask inside cut), preserve `borderRadius` consistently, keep `shimmerColor` default token-safe (`var(--primary)` or `var(--foreground-emphasis)`), keep `highlightColor` `color-mix(in oklab, ...)`. Add optional **`direction?: "forward" | "reverse"`** (reversing `animationDirection` for shimmer-slide + spin-around) and optional **`tone?: ButtonEffectColor`** / gradient surface preset so all 17 roles + color-specific gradient surface can be showcased cleanly!
- **`pulsating-button.tsx`:** Match `pulseDistance = "10px"` default and `box-shadow` pulse layer from `reference/web`, preserving `!disabled` guard and `asChild`.
- **`hover-border-gradient.tsx`:** Verify exact `movingMap`, `highlight`, blur, `bg-line` base border, and `useEffect` interval cleanup vs. `reference/web`.
- **`ripple-button.tsx`:** Keep timer cleanup on unmount (superior to ref leak) and verify exact `rippleSize`, origin math, and `zen-button-rippling` CSS var inheritance.
- **`gradient-button.tsx`:** Verify concentric `p-px` border + ambient wash + diagonal accent glow + inset glow match `reference/web` visually across all 17 palettes (not just 6).
- **`interactive-hover-button.tsx`:** Verify resting dot + flood + arrow slide match `reference/web` visually across all variants/sizes.
- **Widgets (`add-to-cart`, `hold`, `tear`, `undo`, etc.):** Diff the 4 line-count-flagged widgets line-by-line against `reference/web/src/components/core/button/actions/` to restore any altered springs/steps/copy (replacing only `SAVE20-NEXYNC` and `any` timers).

**Per-Effect Showcase Stages & Playground Specs:**

- **`shimmer-button.tsx` (`ShimmerButtonShowcase`):**
  - _Playground:_ `children`, `shimmerColor`, `tone` (17 roles), `direction` (`forward`/`reverse`), `shimmerDuration`, `shimmerSize`, `spread`, `borderRadius`, `background`, `highlightColor`, `textColor`, `size` (`xs`–`xl`), `isLoading`, `loadingText`, `disabled`.
  - _Stages:_ (1) Base primary shimmer border (default look), (2) All 17 color role shimmer borders, (3) Forward vs. Reverse direction + fast/slow speed & narrow/wide spread, (4) All 17 color roles with color-specific gradient interior + matching colored shimmer border, (5) Sizes (`xs`–`xl`), border radii (`pill`, `rounded-xl`, `rounded-md`), icons, loading & disabled.
- **`shiny-button.tsx` (`ShinyButtonShowcase`):**
  - _Playground:_ `children`, `shineColor`, `shineOpacity`, `repeatDelay`, `background`, `textColor`, `size`, `borderRadius`, `isLoading`, `disabled`.
  - _Stages:_ (1) Base spring `--x` text + border sheen, (2) All 17 semantic/categorical shine colors, (3) Opacity & repeat-delay cadence comparison, (4) Gradient/surface fills + matching border sheen, (5) Sizes, radii, icons, loading & disabled.
- **`pulsating-button.tsx` (`PulsatingButtonShowcase`):**
  - _Playground:_ `children`, `variant`, `pulseVariant` (`pulse`/`ripple`), `pulseColor`, `pulseDuration`, `pulseDistance`, `size`, `isLoading`, `disabled`.
  - _Stages:_ (1) Aura vs. Ripple side-by-side, (2) All 17 color roles (aura), (3) All 17 color roles (ripple), (4) Distance & duration rhythm ladder, (5) Variants, sizes, loading & disabled.
- **`hover-border-gradient.tsx` (`HoverBorderGradientShowcase`):**
  - _Playground:_ `children`, `color` (17 roles), `highlightColor`, `duration`, `clockwise`, `background`, `textColor`, `borderRadius`, `size`, `isLoading`, `disabled`.
  - _Stages:_ (1) Default rotating spotlight (hover to expand), (2) All 17 spotlight colors, (3) Clockwise vs. Counter-clockwise + speed steps, (4) Tinted/gradient interiors with matching rim colors, (5) Sizes, radii, loading & disabled.
- **`ripple-button.tsx` (`RippleButtonShowcase`):**
  - _Playground:_ `children`, `variant`, `rippleColor`, `rippleDuration`, `rippleOpacity`, `size`, `isLoading`, `disabled`.
  - _Stages:_ (1) Default click-origin ripple, (2) All button semantic variants, (3) All 17 custom ripple color roles on neutral/ghost/outline buttons, (4) Duration & opacity feel comparison, (5) Sizes, loading & disabled.
- **`gradient-button.tsx` (`GradientButtonShowcase`):**
  - _Playground:_ `children`, `palette` (17 roles), `gradientFrom`, `gradientTo`, `glowColor`, `borderRadius`, `size`, `isLoading`, `disabled`.
  - _Stages:_ (1) Hero primary gradient frame, (2) All 17 palette roles, (3) Custom dual-stop gradients & glow overrides, (4) Sizes (`xs`–`xl`) & radii (`rounded-full`, `rounded-xl`, `rounded-md`), (5) Icons, loading & disabled.
- **`interactive-hover-button.tsx` (`InteractiveHoverButtonShowcase`):**
  - _Playground:_ `children`, `variant`, `size`, `radius`, `isLoading`, `disabled` (+ hover color if supported by ref).
  - _Stages:_ (1) Default flood & arrow reveal, (2) All semantic variants, (3) Sizes (`xs`–`xl`) & radii, (4) Loading & disabled.
- **All 9 button widgets:** Each gets `stories/widgets/<kebab>.tsx` (`<Name>Showcase` with Default, States/Transitions, Variants/Colors/Sizes, Error/Retry where applicable) + `<Name>Playground` + `play` interaction checks in `stories/widgets.stories.tsx`.

- [ ] **Step 1:** Audit `button.css`, all 7 effects, and 9 widgets side-by-side against `reference/web/src/components/core/button/`.
- [ ] **Step 2:** Fix `button.css` (remove class-level var resets, restore `box-shadow` pulse keyframes) and fix `shiny-button.tsx`, `shimmer-button.tsx` (+ optional `direction`), `pulsating-button.tsx`, and any diverged widgets.
- [ ] **Step 3:** Add tests asserting inline `--zen-button-speed` / `--zen-button-pulse-distance` are not overridden, `ShinyButton` animates `--x`, `ShimmerButton` `direction="reverse"` applies reversed animation, plus existing contract/unmount/axe checks.
- [ ] **Step 4:** Create the 7 `stories/effects/*.tsx` + 9 `stories/widgets/*.tsx` showcase components and rewrite `stories/effects.stories.tsx` + `stories/widgets.stories.tsx` with `Gallery`, per-item Playgrounds, and multi-stage showcases.
- [ ] **Step 5:** Run `bun run generate:exports && bun run format && bun run check:tokens && bun run check:styles && bun run typecheck && bun run lint && bun run test src/components/primitives/button`.
- [ ] **Step 6:** Commit `feat(button): restore ref parity and add per-effect playgrounds and stages`.

---

### Task 2: `feedback/spinner` — CSS Inheritance Fix & 9 Effect + 1 Widget Stories

**Files:**

- Modify: `src/components/feedback/spinner/spinner.css`
- Audit & Fix: `src/components/feedback/spinner/effects/{concentric,destructive,dots-ring,liquid-wave,motion-loader,orbital,spark,success,warning}-spinner.tsx`, `widgets/status-spinner.tsx`
- Create: `src/components/feedback/spinner/stories/effects/<kebab>.tsx` (9 files), `stories/widgets/status-spinner.tsx`
- Rewrite: `stories/effects.stories.tsx`, `stories/widgets.stories.tsx`
- Test: `__tests__/spinner.effects.test.tsx`, `__tests__/spinner.widgets.test.tsx`

**Exact Parity Fixes Required:**

- **`spinner.css`:** Remove class-level `--spinner-speed`, `--spinner-size`, `--arm-index`, `--length` re-declarations from `.zen-spinner-circle`, `.zen-spinner-pinwheel`, `.zen-spinner-pulse`, `.zen-spinner-bar`, `.zen-spinner-dot-wave`, `.zen-spinner-dot-shimmer`, `.zen-spinner-spark`. Read `var(--spinner-speed, 1s)`, `var(--spinner-size, 24px)`, `var(--arm-index, 0)`, `var(--length, 4)` directly inside properties — matching `reference/web/src/components/feedback/spinner/spinner.css`.
- Diff the 7 flagged spinner files (`concentric`, `destructive`, `dots-ring`, `spark`, `status`, `success`, `warning`) against `reference/web` to confirm exact SVG paths, petal counts, stroke widths, and timings.

**Per-Effect Showcase Stages & Playground Specs:**

- Each of the 9 spinners gets `<Name>Playground` (`size`, `speed`/`duration`, `color` 17 roles where supported, `label`, `paused`/`reverse` if applicable) + multi-stage `<Name>Showcase`: (1) Default hero spinner, (2) All 17 color roles (for color-accepting spinners) or semantic state context (for `success`/`warning`/`destructive`), (3) Size ladder (`xs`–`xl`), (4) Speed cadence comparison.
- `StatusSpinner`: Playground (`state`, `variant`, `size`, `label`) + stages showing state morph transitions (`loading` → `success` / `error` / `warning` → timer ring), all variants, and `play` transition test.

- [ ] Execute Standard 6-Step Execution Loop for `feedback/spinner`.

---

### Task 3: `primitives/typography` — Restore `typography.css` & 5 Effect + 5 Widget Stories

**Files:**

- Create/Import: `src/components/primitives/typography/typography.css` (port all 68 lines from `reference/web/src/components/core/typography/typography.css`: `gradient`, `shiny-text`, `aurora`, `blink-cursor` keyframes + `zen-typography-*` / `animate-*` classes with `var(--*, default)` fallbacks and `prefers-reduced-motion` guard)
- Audit & Fix: `effects/{animated-gradient-text,animated-shiny-text,aurora-text,dia-text-reveal,text-animate}.tsx`, `widgets/{marker-text,spoiler-text,text-hover-effect,typing-animation,video-text}.tsx`
- Create: `stories/effects/<kebab>.tsx` (5 files), `stories/widgets/<kebab>.tsx` (5 files)
- Rewrite: `stories/effects.stories.tsx`, `stories/widgets.stories.tsx`
- Test: `__tests__/typography.effects.test.tsx`, `__tests__/typography.widgets.test.tsx`

**Exact Parity Fixes Required:**

- Restore CSS-keyframe implementations from `reference/web` for `animated-gradient-text.tsx` (63L), `animated-shiny-text.tsx` (51L), and `aurora-text.tsx` (71L) — keep 17 semantic preset colors as an optional convenience while using the exact CSS animation math (`--bg-size`, `--shiny-width`, `background-position` keyframes) instead of heavy JS `motion/react` loops.
- Diff `dia-text-reveal.tsx`, `text-hover-effect.tsx`, `video-text.tsx`, `marker-text.tsx`, `spoiler-text.tsx`, `typing-animation.tsx` line-by-line against `reference/web`.

**Per-Effect Showcase Stages & Playground Specs:**

- **`animated-gradient-text`:** Stages: (1) Default heading/inline sweep, (2) All 17 semantic presets, (3) Dual custom stops & speed multiplier ladder, (4) Typography scale (`display`–`caption`).
- **`animated-shiny-text`:** Stages: (1) Default metallic sheen, (2) All 17 shine tint roles, (3) `shimmerWidth` ladder & speed, (4) Headings vs. subtext/badges.
- **`aurora-text`:** Stages: (1) Default multi-stop aurora, (2) Theme-curated & 17-role color palettes, (3) Speed steps, (4) Typography scale.
- **`dia-text-reveal`:** Stages: (1) Default diagonal sweep, (2) Color presets across semantic roles, (3) Direction / trigger / duration comparisons, (4) Typography scale.
- **`text-animate`:** Stages: (1) Default reveal, (2) All animation presets (`fadeIn`, `blurInUp`, `slideUp`, etc.), (3) Segment modes (`word`, `character`, `line`, `text`), (4) Timing/stagger & heading scales.
- **Widgets (`marker-text`, `spoiler-text`, `text-hover-effect`, `typing-animation`, `video-text`):** Full Playground + multi-stage showcases (e.g., `marker-text` all 17 highlighter colors + shapes; `spoiler-text` reveal modes + `play`; `typing-animation` cursor styles + loops; `text-hover-effect` color/stroke stages; `video-text` font/scale stages).

- [ ] Execute Standard 6-Step Execution Loop for `primitives/typography`.

---

### Task 4: `panels/card` — Restore `card.css`, De-duplicate `ParticleCard`, & 12 Effect + 2 Widget Stories

**Files:**

- Modify: `src/components/panels/card/card.css` (restore `reference/web`'s `@keyframes shine`, `.shine-border`, `.gradient-hover-border`, `.card-perspective-1000`, `.card-perspective-distant`, `.card-preserve-3d` with `var(--*, default)` fallbacks and `prefers-reduced-motion` guard)
- Extract shared canvas helper (only if shared with `background/effects/dot-field.tsx`): `src/components/_shared/dot-field-canvas.tsx` (non-effect shared runtime primitive so neither `card` nor `background` imports another effect — eliminates the 697-line duplication in `particle-card.tsx`!)
- Audit & Fix: all 12 effects (`ambient-glow`, `border-beam`, `card-spotlight`, `comet-card`, `gradient-hover-border`, `gradient-wash`, `interactive-3d-card`, `magic-card`, `orbital-rings`, `particle-card`, `perspective-card`, `shine-border`) + 2 widgets (`card-flip`, `expandable-card`)
- Create: `stories/effects/<kebab>.tsx` (12 files), `stories/widgets/<kebab>.tsx` (2 files)
- Rewrite: `stories/effects.stories.tsx`, `stories/widgets.stories.tsx`
- Test: `__tests__/card.effects.test.tsx`, `__tests__/card.widgets.test.tsx`

**Exact Parity Fixes Required:**

- Restore CSS `animate-shine` + `.shine-border` mask-composite in `card.css` and `shine-border.tsx` (replace rewritten `motion/react` loop).
- Diff `card-spotlight.tsx` (141→327L) and `particle-card.tsx` (70→697L) against `reference/web` so physics, dot spacing, opacity, and spotlight mask match 100%.
- Keep `CARD_EFFECT_TONES` (all 17 colors) across every tone-accepting card effect.

**Per-Effect Showcase Stages & Playground Specs (for every one of the 12 effects):**

- Playground exposes **all** props of that specific card effect (`tone` 17 roles, `secondaryTone`, `direction`/`placement`/`glowPreset`/`mode`, `intensity`, `duration`, `borderWidth`, `beamSize`, `rotateDepth`, `spacing`, `interactive`, `variant`, `size`, etc.).
- Multi-stage showcase per effect includes: (1) Default hero card, (2) **All 17 color roles** (where tone-accepting), (3) Presets / directions / placements / triggers / modes (e.g., `AmbientGlowCard`: `diagonal` vs. `podium` vs. `corner`, `soft` vs. `vivid`; `GradientWashCard`: all gradient directions + `hover` vs. `always`; `OrbitalRingsCard`: all placements; `MagicCard`: `gradient` vs. `orb`; `BorderBeamCard`: clockwise vs. reverse + single vs. dual beams; `ShineBorderCard`: single-tone vs. multi-stop 17-role combos + durations; `CometCard` / `Interactive3DCard` / `PerspectiveCard`: depth & glare strength ladder + static vs. interactive), (4) Card sizes (`sm`, `md`, `lg`) & base variants (`default`, `elevated`, `outline`).
- Widgets (`card-flip`, `expandable-card`): Playground + multi-stage showcases (horizontal/vertical flip directions, spring feel, click/hover trigger, expanded layouts, `play` tests).

- [ ] Execute Standard 6-Step Execution Loop for `panels/card`.

---

### Task 5: `panels/carousel` — Restore `carousel.css` 3D Utilities & 11 Effect Stories

**Files:**

- Modify: `src/components/panels/carousel/carousel.css` (restore all 45 dropped lines from `reference/web/src/components/feedback/carousel/carousel.css`: `[data-slot="carousel-viewport"]`, `.carousel-perspective-1200`, `.carousel-perspective-1500`, `.carousel-preserve-3d`, `.carousel-backface-hidden`, `.carousel-gpu`, `.interactive-3d-wrapper`)
- Audit & Fix: all 11 effects (`cards`, `coverflow`, `cube`, `fade`, `flip`, `interactive-3d`, `marquee`, `opacity`, `parallax`, `scale`, `wheel`) + `_shared/plugins/*.ts` against `reference/web`
- Create: `stories/effects/<kebab>.tsx` (11 files)
- Rewrite: `stories/effects.stories.tsx`
- Test: `__tests__/carousel.effects.test.tsx`

**Per-Effect Showcase Stages & Playground Specs:**

- Each of the 11 carousel effects gets a full Controls Playground (`orientation`, `loop`, effect-specific intensity/depth/speed/pauseOnHover/reverse/spacing props) + multi-stage `<Name>Showcase`: (1) Default horizontal carousel, (2) Vertical orientation (where supported), (3) Intensity / perspective / angle / speed comparisons, (4) Loop / autoplay / reverse direction (e.g., `MarqueeCarousel` forward vs. reverse + pause on hover), (5) Controls / indicators & responsive slide counts.

- [ ] Execute Standard 6-Step Execution Loop for `panels/carousel`.

---

### Task 6: `feedback/loader` — Restore `loader.css` (321 Lines) & 4 Effect Stories

**Files:**

- Create/Import: `src/components/feedback/loader/loader.css` (port all 321 lines from `reference/web/src/components/feedback/loader/loader.css` using semantic tokens, `var(--loader-*, default)` fallbacks, and `@media (prefers-reduced-motion: reduce)`)
- Audit & Fix: `effects/{deploy-loader,destructive-loader,isometric-loader,migration-loader}.tsx` (restore CSS-driven classes & exact geometry from `reference/web` — e.g., `isometric-loader` 62L CSS stage instead of 279L JS `motion/react`!)
- Create: `stories/effects/{deploy-loader,destructive-loader,isometric-loader,migration-loader}.tsx`
- Rewrite: `stories/effects.stories.tsx`
- Test: `__tests__/loader.effects.test.tsx`

**Per-Effect Showcase Stages & Playground Specs:**

- Each loader gets Playground (`size` `sm`/`md`/`lg` + custom number, `duration`, `color` 17 roles, `label`, status/stage props) + stages: (1) Default hero loader, (2) All 17 color roles (where configurable), (3) Size & speed ladders, (4) Status-label / surface contrast context.

- [ ] Execute Standard 6-Step Execution Loop for `feedback/loader`.

---

### Task 7: `feedback/progress-loader` — CSS/Component Parity & 2 Effect + 3 Widget Stories

**Files:**

- Modify: `src/components/feedback/progress-loader/progress-loader.css` (verify shimmer sweep timing/transform vs. `reference/web`)
- Audit & Fix: `effects/{blur-progress-count,liquid-wave-progress-loader}.tsx`, `widgets/{ascending-step-loader,circular-progress-loader,overlay-progress-loader}.tsx` against `reference/web` (confirm `blur-progress-count` 146→7L delegation preserves 100% of props/visuals and `motion/react` replaces `framer-motion`)
- Create: `stories/effects/{blur-progress-count,liquid-wave-progress-loader}.tsx`, `stories/widgets/{ascending-step-loader,circular-progress-loader,overlay-progress-loader}.tsx`
- Rewrite: `stories/effects.stories.tsx`, `stories/widgets.stories.tsx` (port interactive smooth-ramp demos from `reference/web/.../progress-loader-effects.stories.tsx`)
- Test: `__tests__/progress-loader.{effects,widgets}.test.tsx`

**Per-Effect Showcase Stages & Playground Specs:**

- **`liquid-wave-progress-loader`:** Playground (`value`, `size`, `tint` 17 roles, `variant` `liquid-glass`/`default`, `shape` `circle`/`rounded`, `label`) + stages: (1) Animated fill ramp controls (`20%`, `58%`, `86%`, `Animate 100%`), (2) All 17 color roles, (3) Shapes (`circle` vs. `rounded`) & vessel variants (`liquid-glass` vs. `default`), (4) Sizes (`sm`–`xl`).
- **`blur-progress-count`:** Playground (`value`, `size`, `tint`, `suffix`, `blur`) + stages: (1) Interactive ramp, (2) All 17 colors, (3) Sizes & numeric formats.
- **Widgets (`ascending-step-loader`, `circular-progress-loader`, `overlay-progress-loader`):** Full Playgrounds + multi-stage showcases mirroring `reference/web` (`default`/`glass`/`glow`, indeterminate, step progression, overlay trigger + dismiss `play`).

- [ ] Execute Standard 6-Step Execution Loop for `feedback/progress-loader`.

---

### Task 8: `feedback/toast` — Audit `toast.css` (1127L→392L) & `MorphToast` Widget Stories

**Files:**

- Audit & Modify: `src/components/feedback/toast/toast.css`, `widgets/morph-toast.tsx` (compare every `morph-toast` selector, SVG metaball filter, gooey neck roundness, pill align, `scaleY(-1)` bottom expansion, and 3 surface tiers `subtle`/`tint`/`elevated` — neutralizing `nightglass` tier name if needed — against `reference/web`)
- Create: `src/components/feedback/toast/stories/widgets/morph-toast.tsx`
- Rewrite: `stories/widgets.stories.tsx` (port interactive triggers from `reference/web/.../toast-effects.stories.tsx`!)
- Test: `__tests__/toast.widgets.test.tsx`

**Showcase Stages & Playground Specs:**

- **`morph-toast`:** Playground (`variant`, `role` 17 colors + neutral, `position` all 6 corners, `title`, `description`, `roundness`, `autopilot`, `closeButton`) + stages: (1) 3 surface tiers × inline previews + live trigger matrix across **all 17 color roles** + neutral, (2) Direction-aware morphing across all 6 viewport anchors (`top-*` expands down, `bottom-*` expands up), (3) Promise choreography (loading → success / error / action), (4) Autopilot off (hover/click) & roundness (`8` / `16` / `24`).

- [ ] Execute Standard 6-Step Execution Loop for `feedback/toast`.

---

### Task 9: `controls/rating` — `HelpfulRating` Parity Audit & Widget Stories

**Files:**

- Audit & Fix: `src/components/controls/rating/widgets/helpful-rating.tsx` (diff 517→672L against `reference/web`)
- Create: `src/components/controls/rating/stories/widgets/helpful-rating.tsx`
- Rewrite: `stories/widgets.stories.tsx`
- Test: `__tests__/rating.widgets.test.tsx`

**Showcase Stages & Playground Specs:**

- Playground (all configurable labels/prompts/variants/sizes/callbacks) + stages: (1) Default thumbs up/down prompt, (2) Expanded negative feedback textarea flow, (3) Submitted thank-you confirmation, (4) Variants/sizes & `play` interaction flow.

- [ ] Execute Standard 6-Step Execution Loop for `controls/rating`.

---

### Task 10: `controls/slider` (`LiquidSlider`) & `controls/toggle` (`GlowToggle`)

**Files:**

- Audit & Fix: `controls/slider/effects/liquid-slider.tsx`, `controls/toggle/effects/glow-toggle.tsx` (diff `glow-toggle` 73→147L against `reference/web`)
- Create: `controls/slider/stories/effects/liquid-slider.tsx`, `controls/toggle/stories/effects/glow-toggle.tsx`
- Rewrite: both `stories/effects.stories.tsx` files (port controlled pour physics demo from `reference/web/.../liquid-slider.stories.tsx`!)
- Test: `__tests__/slider.effects.test.tsx`, `__tests__/toggle.effects.test.tsx`

**Showcase Stages & Playground Specs:**

- **`liquid-slider`:** Playground (`value`, `min`, `max`, `step`, `unit`, `label`, `tone` 17 roles, `variant` `default`/`glass`/`subtle`, `size`, `isError`, `disabled`) + stages: (1) Controlled pour & bubble physics with quick-pour buttons (`+250 ml`, `+500 ml`, `Empty`), (2) All 17 semantic/categorical fluid tones, (3) Vessel variants (`default`, `glass`, `subtle`) & sizes, (4) `isError` & `disabled`.
- **`glow-toggle`:** Playground (`checked`, `tone` 17 roles, `variant`, `size`, `glowIntensity`, `disabled`) + stages: (1) Default glowing toggle, (2) All 17 glow color roles (active & inactive), (3) Sizes & variants, (4) Disabled & keyboard toggle state.

- [ ] Execute Standard 6-Step Execution Loop for `controls/slider` and `controls/toggle`.

---

### Task 11: `navigation/tabs` — Parity Audit & 11 Dedicated Per-Effect Stories

**Files:**

- Audit & Fix: `navigation/tabs/effects/_shared/shared.ts` (201→357L), all 11 tab effects (`expanding`, `floating-notch`, `gluey`, `gooey`, `liquid-glass`, `neon-wave`, `ripple-hop`, `spotlight`, `sticker`, `swipe`, `track`) against `reference/web`
- Create: `navigation/tabs/stories/effects/<kebab>.tsx` (11 files — porting the rich showcase scenarios from `reference/web/.../tabs-effects.stories.tsx`!)
- Rewrite: `stories/effects.stories.tsx`
- Test: `__tests__/tabs.effects.test.tsx`

**Per-Effect Showcase Stages & Playground Specs (for every one of the 11 tab effects):**

- Playground exposes **all** configurable props (`tone` 17 roles, `displayMode` `both`/`icon`/`text`, `size` `sm`/`md`/`lg`, `orientation` where supported, plus effect-specific props: `lensVariant`, `showBeam`, `pillStyle`, `notchStyle`, `waveHeight`, `blurAmount`, `viscosity`, `hopHeight`, `peelAngle`, `nodeStyle`).
- Multi-stage `<Name>Showcase` per effect: (1) Hero `both` (icon + label) with live content panels, (2) **All 17 color roles** matrix, (3) Display modes (`both` / `icon` / `text`), (4) Effect-specific variants/parameters (`refract` vs. `neon-lens`, `notch` vs. `bubble`, `light`/`medium`/`heavy` viscosity, `waveHeight` 10/14/18, `pillStyle`, `nodeStyle`, `showBeam` on/off, etc.), (5) Orientation (`horizontal` vs. `vertical` where supported) & sizes.

- [ ] Execute Standard 6-Step Execution Loop for `navigation/tabs`.

---

### Task 12: `navigation/stepper` (`GlowStepper`) & `navigation/nav` (`MorphicNav`, `SplitNav`)

**Files:**

- Audit & Fix: `navigation/stepper/effects/glow-stepper.tsx` (34→309L: confirm exact visual parity with ref's `stepper` glow treatment), `navigation/nav/widgets/{morphic-nav,split-nav}.tsx` (restore missing SVG in `split-nav.tsx` if dropped!)
- Create: `stepper/stories/effects/glow-stepper.tsx`, `nav/stories/widgets/{morphic-nav,split-nav}.tsx`
- Rewrite: `stepper/stories/effects.stories.tsx`, `nav/stories/widgets.stories.tsx`
- Test: `__tests__/stepper.effects.test.tsx`, `__tests__/nav.widgets.test.tsx`

**Showcase Stages & Playground Specs:**

- **`glow-stepper`:** Playground (`orientation`, `glowColor`/17 roles, `activeStep`, `linear`, `size`) + stages: (1) Default horizontal stepper, (2) Vertical orientation, (3) All 17 glow color roles, (4) Interactive step advancement + completed/error states.
- **`morphic-nav` & `split-nav`:** Full Playgrounds + stages covering active pill morphing, responsive collapse/split layouts, badge/icon slots, and `play` navigation clicks.

- [ ] Execute Standard 6-Step Execution Loop for `navigation/stepper` and `navigation/nav`.

---

### Task 13: `layout/background` — Parity Audit & 20 Dedicated Per-Effect Stories

**Files:**

- Audit & Fix: `layout/background/background.css` (verify `var(--zen-bg-*, default)` inheritance), all 20 effects (`animated-grid-pattern`, `background-beams`, `background-paths`, `background-ripple-effect`, `canvas-reveal-effect`, `dot-field`, `dot-pattern`, `grid-pattern`, `ink-background`, `interactive-grid`, `light-rays`, `liquid-glass`, `mask-container`, `noise-texture`, `retro-grid`, `ripple`, `shape-hero`, `spotlight`, `striped-pattern`, `topo-background`) + `_shared/` helpers against `reference/web`
- Remove remaining `rgb(` / `toRgb` false-flag only if raw literal — note canvas pixel readers using `getComputedStyle` token values are safe runtime parsers; keep tokens purely semantic and fix any hardcoded fallback colors.
- Reuse `src/components/_shared/dot-field-canvas.tsx` from Task 4 for `dot-field.tsx`.
- Create: `layout/background/stories/effects/<kebab>.tsx` (20 files)
- Rewrite: `stories/effects.stories.tsx` (`Gallery` + heavy canvas/WebGL stories tagged `!test`)
- Test: `__tests__/background.effects.test.tsx` (mount, unmount cleanup, `data-effect`, reduced motion, `vitest-axe`)

**Per-Effect Showcase Stages & Playground Specs (for every one of the 20 background effects):**

- Playground exposes **all** effect-specific props (color/17 roles where supported, density/spacing/size, speed/duration, angle/direction/fade mask, interactive toggle, opacity/intensity, seed).
- Multi-stage `<Name>Showcase`: (1) Default full-frame stage with foreground hero typography/card proving readability, (2) Color / semantic role matrix (all 17 roles where supported, or primary/secondary/subtle/categorical presets), (3) Density / angle / direction / fade-mask variants, (4) Interactive hover/click or animation speed comparison (with reduced-motion note).

- [ ] Execute Standard 6-Step Execution Loop for `layout/background`.

---

## Phase B — Port Remaining 4 Unported Families (12 Reference Files)

### Task 14: `navigation/command-menu` (`CommandPalette`) & `navigation/dropdown-menu` (`AccountMenu`)

**Files:**

- Ref: `reference/web/src/components/navigation/command-menu/effects/command-palette.tsx`, `reference/web/src/components/navigation/dropdown-menu/effects/account-menu.tsx`
- Create: `src/components/navigation/command-menu/widgets/command-palette.tsx`, `src/components/navigation/dropdown-menu/widgets/account-menu.tsx`
- Create: `command-menu/stories/widgets/command-palette.tsx`, `command-menu/stories/widgets.stories.tsx`, `dropdown-menu/stories/widgets/account-menu.tsx`, `dropdown-menu/stories/widgets.stories.tsx`
- Test: `command-menu/__tests__/command-menu.widgets.test.tsx`, `dropdown-menu/__tests__/dropdown-menu.widgets.test.tsx`

**Cleanups & Specs:** Replace `@nexync/*` imports, remove `/opacity` modifiers, use `fixtures.ts` neutral profile/command data (no real brand/product wording). Full Controls Playground + multi-stage showcases (open/closed, search filtering, keyboard shortcuts, empty state, nested groups/actions, `play` open/search/select flows).

- [ ] Execute Standard 6-Step Execution Loop for `command-menu` and `dropdown-menu`.

---

### Task 15: `navigation/dock` (`FloatingDock`, `ToolDock`)

**Files:**

- Ref: `reference/web/src/components/navigation/dock/effects/{floating-dock,tool-dock}.tsx`
- Create: `src/components/navigation/dock/widgets/{floating-dock,tool-dock}.tsx`
- Create: `dock/stories/widgets/{floating-dock,tool-dock}.tsx`, `dock/stories/widgets.stories.tsx`
- Test: `dock/__tests__/dock.widgets.test.tsx`

**Cleanups & Specs:** Clean 3 numeric `z-*` utilities → semantic `z-*`, strip `/opacity` modifiers, keep exact spring magnification physics & responsive mobile collapse from `reference/web`. Playground + multi-stage showcases (orientation horizontal/vertical if supported, magnification/icon size, active/badge states, desktop vs. mobile drawer/popover collapse, `play` hover/click).

- [ ] Execute Standard 6-Step Execution Loop for `dock`.

---

### Task 16: `controls/theme-toggler` (1 Widget — Pending Neutral Name Decision)

**Files:**

- Ref: `reference/web/src/components/others/theme-toggler/effects/symbiote-*` (8 files + `theme-toggler-effects.stories.tsx`)
- Create: `src/components/controls/theme-toggler/widgets/<neutral-name>.tsx` + `_*.ts(x)` helpers (using owner-approved name replacing `symbiote-*`, e.g., `fluid-theme-toggle`)
- Create: `theme-toggler/stories/widgets/<neutral-name>.tsx`, `theme-toggler/stories/widgets.stories.tsx`
- Test: `theme-toggler/__tests__/theme-toggler.widgets.test.tsx`

**Cleanups & Specs:** Neutralize all **129 `symbiote`/old-theme hits**, replace all **37 raw colors** with semantic theme tokens / runtime computed CSS color reads for WebGL uniforms, clean 6 `/opacity` + 1 numeric `z-*`, integrate with `#theme/theme-provider` (with standalone controlled fallback), preserve exact shader GLSL + fluid physics from `reference/web`, dispose WebGL context/RAF/listeners cleanly on unmount, honor `prefers-reduced-motion` static fallback. Playground + multi-stage showcases (sizes, states, speed/physics presets, standalone vs. provider mode). Tag heavy WebGL stories `!test`.

- [ ] Execute Standard 6-Step Execution Loop for `controls/theme-toggler`.

---

## Final Verification Gate

### Task 17: Full Repository Verification & Progress Update

- [ ] Update [docs/migration/PROGRESS.md](../../migration/PROGRESS.md) to reflect completed Phase 3 (100% parity + 4 remaining families) and Phase 4 (per-effect Playgrounds & multi-stage showcases).
- [ ] Run `bun run generate:exports && bun run format`
- [ ] Run `bun run verify` (titles, exports, `check:tokens`, `check:styles`, `check:contrast`, `test:exports`, `typecheck`, `lint`, `format:check`, `test`, `build:storybook`, `test:storybook`) — Expected: **PASS** with 0 errors.
- [ ] Verify `reference/web/` is completely untouched and `git status` contains only intentional changes.
- [ ] Visually spot-check light & dark modes across multiple themes in Storybook for restored parity effects (`ShimmerButton`, `ShinyButton`, `PulsatingButton`, `AnimatedGradientText`, `ShineBorderCard`, `ParticleCard`, `IsometricLoader`, `CubeCarousel`, `MorphToast`, `LiquidGlassTabs`, `FluidThemeToggle`).
