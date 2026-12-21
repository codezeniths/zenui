# Migration Decisions Needed (Phase 0.5 Gate)

These decisions were uncovered by the full 69-component semantic audit of `reference/web`. Resolving them before Phase 1 execution ensures clean, consistent APIs across Waves 2–7 and avoids rework in Phases 2–5.

---

## D1. `feedback/toast`: Renaming the `nightglass` Variant

- **Finding (`reference/web/src/components/feedback/toast/toast-variants.ts` & `toast.css`):**
  The toast component defines three aesthetic tiers: `subtle`, `tint`, and `nightglass` (`toast-nightglass-neutral`, `toast-nightglass-primary`, etc.) along with a `glass` alias mapping to `toast-nightglass-*`. In CSS, it applies `backdrop-filter: blur(16px)`, role-tinted linear gradients against `--popover`, and deep ambient elevation shadows.
- **Recommended Decision:** Keep the frosted translucent tier and drop the theme-specific `nightglass` name — expose **`variant="glass"`** only, rename CSS classes to `.toast-glass-*` / `.toast-variant-glass`, and ensure high contrast on light + dark themes.

## D2. `secondary` Color Policy Across Components & Effects

- **Finding:** In ZenUI (`src/styles/colors.css`), `secondary` is a neutral/tonal supporting fill (`--secondary-ink: var(--foreground)`), unlike `reference/web` where `secondary` acted as a vivid cyan accent.
- **Recommended Decision (Hybrid Remap):**
  1. **Keep `secondary`** wherever it denotes **supporting UI hierarchy**: `Button` (`variant="secondary"`), `Card` (`variant="subtle"` / neutral supporting panels), `Calendar` (`navButtonVariant="secondary"`), `Checkbox`/`Radio`/`Input`/`Container` neutral-supporting styles.
  2. **Remap `secondary`** where it expects **vibrant chromatic glow or multi-stop gradient contrast**:
     - `NavigationProgressBar` & `ScrollProgress` gradients: replace `secondary` stop with `teal` / `cyan` / `primary`.
     - `Alert` & `Toast`: avoid treating `secondary` as an accent banner with cyan shield icon; either keep `secondary` strictly neutral/supporting with muted foreground contrast or remove chromatic glow styling on `role="secondary"`.
     - **Phase 3 Effects (`aurora-text`, `animated-gradient-text`, `gradient-button`, `background-beams`, `concentric-spinner`, `orbital-spinner`, `liquid-slider`, `tabs/effects`):** remap default vibrant gradient stops from `var(--secondary)` to `var(--cyan)` / `var(--teal)` / `var(--indigo)` / `var(--primary)`.

## D3. `core/button`: `destructive` Standardization & `actions/` Separation

- **Finding:** `button-variants.ts` has a `danger` variant alias; `core/button/index.ts` re-exports `./actions` (9 composite interactive buttons) and `./effects`.
- **Confirmed / Recommended:**
  - **Drop `danger`** everywhere (including `interactive-hover-button.tsx`); standardize strictly on **`destructive`**.
  - **Flatten exports** (`Button`, `ButtonGroup`) without `Object.assign` or `./effects` / `./actions` re-exports.
  - **Move `actions/` (`AddToCartButton`, `BellButton`, `HoldButton`, `MorphPopover`, `SaveButton`, `SlideToConfirm`, `StatusButton`, `TearButton`, `UndoButton`)** to `widgets/` during Phase 3 (see D10).

## D4. Base -> Effect Imports (`others/background`, `navigation/nav`)

- **Finding:**
  - `others/background/background.tsx` imports `./effects/noise-texture` directly (`noise` prop).
  - `navigation/nav/nav.tsx` imports `./effects/split-nav` and `./effects/morphic-nav` directly (`Nav.Split`, `Nav.Morphic`, `Nav.MorphicNavbar`).
- **Constraint (`AGENTS.md`):** _"Base files cannot import effects."_
- **Recommended Decision:** Remove `noise` / `NoiseTexture` coupling from `Background` base, and remove `SplitNav` / `MorphicNav` from `Nav` base. Expose `NoiseTexture`, `SplitNav`, and `MorphicNav` exclusively from their component `effects/` entry points in Phase 3 (composing `Background` / `Nav` rather than reverse-imported by base).

## D5. `overlay/alert`: Raw `<details>`/`<summary>` in `AlertDetails`

- **Finding (`overlay/alert/alert.tsx` L319–337):** `AlertDetails` renders native `<details>` and `<summary>` with a `"▶"` text glyph.
- **Rule Check:** `agents/components.md` forbids raw HTML semantic elements outside their owning base primitive.
- **Recommended Decision:** Refactor `AlertDetails` in Wave 3 to compose `@/components/core/collapsible` (`Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`) — which is also in Wave 3 — and a Lucide `ChevronRight` icon with `group-data-[state=open]/details:rotate-90` rotation.

## D6. Prop-Coupled Animations & Effects in Base (`carousel`, `skeleton`, `stepper`)

- **Finding:**
  - `feedback/carousel`: base wires 11 visual/3D transitions via `effect` prop (`coverflow`, `interactive3d`, `cube`, `flip`, `cards`, `wheel`, etc.).
  - `feedback/skeleton`: base mixes CSS keyframe animations with `motion/react` (`engine="motion"`).
  - `navigation/stepper`: base accepts an `effect` prop and couples `GlowStepper`.
- **Recommended Decision:**
  - Keep **Base** minimal, deterministic, and lightweight: `Carousel` base keeps standard horizontal/vertical Embla slide primitives (nav/dots) while `coverflow`/`cube`/`flip`/`cards`/`wheel`/`parallax` move to `feedback/carousel/effects/*` in Phase 3; `Stepper` base removes `effect` coupling; `Skeleton` base uses pure CSS keyframes (`pulse` / `shimmer` / `breathe` / `none`) and defers `motion/react` orchestration to `feedback/skeleton/effects/*` in Phase 3.

## D7. Unregistered & Radix Runtime CSS Variables (`scripts/check-styles.mjs`)

- **Finding:**
  - Missing/unknown theme vars in base: `--canvas` (`others/background`), `--radius-md` (`feedback/toast`), `--scrollbar-thumb` (`inputs/select`, `datetime-picker`), `--card-spacing` (`core/card`), `--container-gutter` (`layout/container`).
  - Radix runtime CSS variables used in Tailwind arbitrary classes: `--radix-select-content-available-height`, `--radix-select-trigger-width`, `--radix-popover-trigger-width`, `--radix-navigation-menu-viewport-height`, `--radix-navigation-menu-viewport-width`, `--radix-collapsible-content-height`, `--radix-accordion-content-height`.
  - Component-local `@theme inline` utilities in `skeleton.css` (`bg-skeleton-*`, `via-skeleton-shine-*`, `bg-card-skeleton-*`).
- **Recommended Decision:**
  1. Replace `--canvas` -> `--background`; replace `--scrollbar-thumb` -> `--line-strong` / `--foreground-subtle`; replace `--radius-md` -> ZenUI `src/styles/radius.css` tokens.
  2. Define `--container-gutter` inside `container.css` and `--card-spacing` inside `card.css` so they resolve locally without global token pollution.
  3. Update `scripts/check-styles.mjs` to explicitly allowlist Radix / cmdk runtime `--radix-*` CSS variables and verify component-local `@theme inline` utility registration (or migrate `skeleton.css` colors cleanly onto ZenUI semantic surface mixes).

## D8. `others/theme-toggler`: Decoupling `@nexync/design-theme`

- **Finding:** `reference/web/src/components/others/theme-toggler/` imports `@nexync/design-theme` and `@nexync/design-theme/web`.
- **Recommended Decision:** Make `ThemeToggler` framework-agnostic in ZenUI: accept explicit props (`theme`, `mode`, `themes`, `onModeChange`, `onThemeChange`) with optional integration helpers pointing to `@/theme` rather than external `@nexync/*` packages.

## D9. Phase 3 Theme-Named Effects Inventory (Rename, Do Not Delete)

- **`core/typography/effects/aurora-text.tsx` (`AuroraText`):** Ambient animated gradient text using 4 stops (`primary`, `secondary`, `info`, `fuchsia`). Recommend keeping the implementation and deciding whether to retain `AuroraText` (visual phenomenon, like CSS aurora animation) or rename to `IridescentText` / `GradientWaveText`.
- **Other clean effect/component names:** Inspect `overlay/dialog` (`luminescent` comment pollution only), `inputs/toggle` (`luminescent` comment pollution only), `navigation/stepper` (`luminescent` / `nightglass` comment pollution only) — no functional effect renames needed beyond `toast`'s `nightglass` -> `glass` tier!

## D10. Reclassifying `core/button/actions/*` to `widgets/` (Phase 3)

- **Finding:** `core/button/actions/` houses 9 self-contained compound widgets (`AddToCartButton`, `BellButton`, `HoldButton`, `MorphPopover`, `SaveButton`, `SlideToConfirm`, `StatusButton`, `TearButton`, `UndoButton`), which violate _"Base modules never import widgets"_ and category separation when bundled inside `core/button`.
- **Recommended Decision:** Relocate these 9 widgets into `src/components/widgets/` (with explicit owner approval recorded in `docs/decisions.md` per `AGENTS.md` protected-tree rule) during **Phase 3**.
