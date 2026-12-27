# Phase 3 Reworked Plan — Effects, Widgets & Stories (`reference/web` Inventory)

> **Source of truth:** `C:\dev\Codezeniths\zenui\reference\web\src\components\`
> **Supersedes:** Separate Phase 3 (implementation) + Phase 4 (stories) split.
> **Goal:** Deliver clean, semantic-token-only, contract-tested **Effects** and **Widgets** together with their `effects.stories.tsx` / `widgets.stories.tsx` stories in one unified iteration per batch.

---

## 1. Core Architectural Rules

1. **Unified Per-Component Delivery:** Each batch delivers implementation (`effects/` or `widgets/`), tests (`__tests__/*.effects.test.tsx` / `*.widgets.test.tsx`), `package.json` exports (`bun run generate:exports`), and Storybook stories (`stories/effects.stories.tsx` / `stories/widgets.stories.tsx`).
2. **Effect vs. Widget Classification (`agents/effects.md` & `agents/components.md` §7):**
   - **Effect (`effects/<kebab-name>.tsx`):** Drop-in visual/motion treatment wrapping the actual base, forwarding all base props (`children`, events, `ref`, `className`), preserving `asChild` + `data-slot`, adding `data-effect="<name>"`, honoring `prefers-reduced-motion`, cleaning up listeners/timers/RAFs.
   - **Widget (`widgets/<kebab-name>.tsx`):** Independent interaction model, state machine, async flow, or custom prop contract (may compose the base, never advertises drop-in interchangeability).
3. **No Legacy / Nightglass / Registry Patterns:** Zero `EFFECT_REGISTRY`, zero `effect="..."` selector props on base, zero `Object.assign`, zero hardcoded hex/rgb colors or old-theme wording. All colors use ZenUI semantic tokens; color-accepting effects/widgets support and showcase the **full 17-color palette**.
4. **Card Unification:** All `card` effects live together under `src/components/panels/card/effects/` and `src/components/panels/card/stories/effects.stories.tsx` (no `surface-effects` split).
5. **Story Standard:** Use `Stage`, `Card`, `Badge`, `Typography`, and real ZenUI components (zero raw semantic HTML). Showcase variants, sizes, states, orientations, and all 17 colors where applicable.
6. **Scope Reductions:**
   - **Dropped:** `inputs/input/effects/spotlight-input.tsx` (irrelevant)
   - **Dropped:** `overlay/dialog/effects/spotlight-dialog.tsx` (irrelevant)
   - **Folded into Base:** `overlay/drawer/effects/smooth-drawer.tsx` -> built into `overlay/drawer` (`expandable`, `DrawerPeek`, `DrawerExpanded`, `useDrawerExpand`, `showExpandHint`)

---

## 2. Complete `reference/web` Batch Inventory (20 Active Families)

### Batch 1 — `overlay/drawer` (Base Fold-In) — **DONE**

- Folded `smooth-drawer.tsx` into `src/components/overlay/drawer/` + `Expandable` story in `base.stories.tsx` + unit test.

### Batch 2 — `primitives/button` (7 Effects + 9 Widgets)

- **Effects (`effects/`):** `gradient-button.tsx`, `hover-border-gradient.tsx`, `interactive-hover-button.tsx`, `pulsating-button.tsx`, `ripple-button.tsx`, `shimmer-button.tsx`, `shiny-button.tsx`
- **Widgets (`widgets/`):** `add-to-cart-button.tsx`, `bell-button.tsx`, `hold-button.tsx`, `morph-popover.tsx`, `save-button.tsx`, `slide-to-confirm.tsx`, `status-button.tsx`, `tear-button.tsx`, `undo-button.tsx`

### Batch 3 — `primitives/typography` (5 Effects + 5 Widgets)

- **Effects (`effects/`):** `animated-gradient-text.tsx`, `animated-shiny-text.tsx`, `aurora-text.tsx`, `dia-text-reveal.tsx`, `text-animate.tsx`
- **Widgets (`widgets/`):** `marker-text.tsx`, `spoiler-text.tsx`, `text-hover-effect.tsx`, `typing-animation.tsx`, `video-text.tsx`

### Batch 4 — `panels/card` (14 Unified Effects — no `surface-effects` split)

- **Effects (`effects/`):** `ambient-glow.tsx`, `border-beam.tsx`, `card-spotlight.tsx`, `comet-card.tsx`, `gradient-hover-border.tsx`, `gradient-wash.tsx`, `interactive-3d-card.tsx`, `magic-card.tsx`, `orbital-rings.tsx`, `particle-card.tsx`, `perspective-card.tsx`, `shine-border.tsx` (plus internal `tone-utils.ts`)
- **Widgets (`widgets/`):** `card-flip.tsx`, `expandable-card.tsx`

### Batch 5 — `layout/background` (20 Effects)

- **Effects (`effects/`):** `animated-grid-pattern.tsx`, `background-beams.tsx`, `background-paths.tsx`, `background-ripple-effect.tsx`, `canvas-reveal-effect.tsx`, `dot-field.tsx`, `dot-pattern.tsx`, `grid-pattern.tsx`, `ink-background.tsx`, `interactive-grid.tsx`, `light-rays.tsx`, `liquid-glass.tsx`, `mask-container.tsx`, `noise-texture.tsx`, `retro-grid.tsx`, `ripple.tsx`, `shape-hero.tsx`, `spotlight.tsx`, `striped-pattern.tsx`, `topo-background.tsx` (plus internal `fade-mask.ts`)

### Batch 6 — `panels/carousel` (11 Effects + Plugins)

- **Effects (`effects/`):** `cards-carousel.tsx`, `coverflow-carousel.tsx`, `cube-carousel.tsx`, `fade-carousel.tsx`, `flip-carousel.tsx`, `interactive-3d-carousel.tsx`, `marquee-carousel.tsx`, `opacity-carousel.tsx`, `parallax-carousel.tsx`, `scale-carousel.tsx`, `wheel-carousel.tsx` (plus `effects/plugins/` helpers)

### Batch 7 — `feedback/` Families

- **`feedback/loader` (4 Effects):** `deploy-loader.tsx`, `destructive-loader.tsx`, `isometric-loader.tsx`, `migration-loader.tsx`
- **`feedback/progress-loader` (5 Effects/Widgets):** `ascending-step-loader.tsx`, `blur-progress-count.tsx`, `circular-progress-loader.tsx`, `liquid-wave-progress-loader.tsx`, `overlay-progress-loader.tsx`
- **`feedback/rating` (1 Widget):** `helpful-rating.tsx`
- **`feedback/spinner` (10 Effects):** `concentric-spinner.tsx`, `destructive-spinner.tsx`, `dots-ring-spinner.tsx`, `liquid-wave-spinner.tsx`, `motion-loader.tsx`, `orbital-spinner.tsx`, `spark-spinner.tsx`, `status-spinner.tsx`, `success-spinner.tsx`, `warning-spinner.tsx`
- **`feedback/toast` (1 Effect/Widget):** `morph-toast.tsx`

### Batch 8 — `controls/`, `navigation/` & `theme-toggler`

- **`controls/slider` (1 Effect):** `liquid-slider.tsx`
- **`controls/toggle` (1 Effect):** `glow-toggle.tsx`
- **`navigation/command-menu` (1 Widget):** `command-palette.tsx`
- **`navigation/dock` (2 Effects/Widgets):** `floating-dock.tsx`, `tool-dock.tsx`
- **`navigation/dropdown-menu` (1 Widget):** `account-menu.tsx`
- **`navigation/nav` (2 Effects/Widgets):** `morphic-nav.tsx`, `split-nav.tsx`
- **`navigation/stepper` (1 Effect):** `glow-stepper.tsx`
- **`navigation/tabs` (11 Effects):** `expanding-tabs.tsx`, `floating-notch-tabs.tsx`, `gluey-tabs.tsx`, `gooey-tabs.tsx`, `liquid-glass-tabs.tsx`, `neon-wave-tabs.tsx`, `ripple-hop-tabs.tsx`, `spotlight-tabs.tsx`, `sticker-tabs.tsx`, `swipe-tabs.tsx`, `track-tabs.tsx` (plus internal `shared.ts`)
- **`controls/theme-toggler` (1 Widget/Effect — renamed neutral from `symbiote-*`):** `liquid-theme-toggle.tsx` (decide neutral name during Batch 8)

---

## 3. Per-Batch Verification Gate

After each batch:

- `bun run generate:exports`
- `bun run format`
- `bun run check:tokens`
- `bun run check:styles`
- `bun run typecheck`
- `bun run lint`
- `bun run test` (for the batch's tests)
- Final gate: `bun run build:storybook` + full `bun run test`
