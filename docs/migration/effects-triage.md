# Effects & Widgets Triage — `reference/web` → `zenui`

> **Audited source:** `C:\dev\Codezeniths\zenui\reference\web\src\components\` (138 files across 22 directories, excluding `index.ts`, `*-stage.tsx`, and `*.stories.tsx`).
> **Classification rules:** `agents/effects.md` (Effect contract) & `agents/components.md` §7 (Widgets).
> **Status:** Complete read-only audit — awaiting owner sign-off on `symbiote-*` neutral name before implementation.

---

## 1. Automated Audit Summary

### 1.1 Undeclared CSS Variable (1 hit across all 138 files)

| Variable          | File                                                     | Fix                          |
| ----------------- | -------------------------------------------------------- | ---------------------------- |
| `--accent-violet` | `others/background/effects/background-ripple-effect.tsx` | Replace with `var(--violet)` |

_(Every other `var(--...)` token referenced in `reference/web` effects matches an existing token in `src/styles/*.css` or a local inline CSS property.)_

### 1.2 Pollution Totals by Family

| Ref Family                 | ZenUI Target                          | Files | External Deps                                                           | `nightglass` / `nexync` / `symbiote` | Raw Colors | `/opacity` Mods | `danger` | Numeric `z-*` | `dark:` |
| -------------------------- | ------------------------------------- | ----: | ----------------------------------------------------------------------- | -----------------------------------: | ---------: | --------------: | -------: | ------------: | ------: |
| `core/button`              | `primitives/button`                   |    16 | `lucide-react`, `motion/react`, `react`                                 |                                   19 |         14 |              66 |        2 |            20 |       0 |
| `core/card`                | `panels/card`                         |    15 | `@radix-ui/react-slot`, `motion/react`, `react`                         |                                   39 |         15 |               2 |        0 |             0 |       4 |
| `core/typography`          | `primitives/typography`               |    10 | `lucide-react`, `motion/react`, `react`                                 |                                   12 |          5 |               3 |        0 |             2 |       0 |
| `feedback/carousel`        | `panels/carousel`                     |    23 | `embla-carousel`, `react`                                               |                                   11 |          7 |               0 |        0 |             0 |       0 |
| `feedback/loader`          | `feedback/loader`                     |     4 | `lucide-react`, `motion/react`, `react`                                 |                                    7 |          0 |              12 |        0 |             0 |       0 |
| `feedback/progress-loader` | `feedback/progress-loader`            |     5 | `framer-motion`→`motion/react`, `lucide-react`, `motion/react`, `react` |                                    5 |          0 |               8 |        0 |             0 |       0 |
| `feedback/rating`          | `controls/rating`                     |     1 | `lucide-react`, `motion/react`, `react`                                 |                                    1 |          0 |               0 |        0 |             0 |       0 |
| `feedback/spinner`         | `feedback/spinner`                    |    10 | `cva`, `lucide-react`, `motion/react`, `react`                          |                                   18 |          0 |               7 |        0 |             2 |       0 |
| `feedback/toast`           | `feedback/toast`                      |     1 | `lucide-react`, `motion/react`, `react`                                 |                                    2 |          0 |               0 |        0 |             0 |       0 |
| `inputs/input`             | _(dropped)_                           |     1 | `motion/react`, `react`                                                 |                                    1 |          0 |               0 |        0 |             0 |       0 |
| `inputs/slider`            | `controls/slider`                     |     1 | `react`                                                                 |                                    2 |          0 |               2 |        0 |             0 |       0 |
| `inputs/toggle`            | `controls/toggle`                     |     1 | `motion/react`, `react`                                                 |                                    1 |          0 |               0 |        0 |             0 |       0 |
| `navigation/command-menu`  | `navigation/command-menu`             |     1 | `lucide-react`, `react`                                                 |                                    1 |          0 |               1 |        0 |             0 |       0 |
| `navigation/dock`          | `navigation/dock`                     |     2 | `lucide-react`, `motion/react`, `react`                                 |                                    2 |          0 |               2 |        0 |             3 |       0 |
| `navigation/dropdown-menu` | `navigation/dropdown-menu`            |     1 | `lucide-react`, `react`                                                 |                                    1 |          0 |               1 |        0 |             0 |       0 |
| `navigation/nav`           | `navigation/nav`                      |     2 | `motion/react`, `react`                                                 |                                    2 |          0 |               1 |        0 |             9 |       0 |
| `navigation/stepper`       | `navigation/stepper`                  |     1 | `react`                                                                 |                                    1 |          0 |               0 |        0 |             0 |       0 |
| `navigation/tabs`          | `navigation/tabs`                     |    12 | `motion/react`, `react`                                                 |                                   12 |          0 |               9 |        0 |            13 |       0 |
| `others/background`        | `layout/background`                   |    21 | `@react-three/fiber`, `motion/react`, `react`, `three`                  |                                   30 |         20 |             126 |        0 |             9 |      72 |
| `others/theme-toggler`     | `controls/theme-toggler`              |     8 | `cva`, `react`, `react-dom`                                             |                                  129 |         37 |               6 |        0 |             1 |       0 |
| `overlay/dialog`           | _(dropped)_                           |     1 | `react`                                                                 |                                    1 |          0 |               0 |        0 |             0 |       0 |
| `overlay/drawer`           | `overlay/drawer` _(folded into base)_ |     1 | `lucide-react`, `motion/react`, `react`, `vaul`                         |                                    1 |          0 |               0 |        0 |             0 |       0 |

### 1.3 Reference Effect Story & Stage Files Found (9 files)

- `feedback/progress-loader/effects/progress-loader-effects.stories.tsx`
- `feedback/toast/effects/toast-effects.stories.tsx`
- `inputs/input/effects/spotlight-input-stage.tsx` & `spotlight-input.stories.tsx` _(dropped)_
- `inputs/slider/effects/liquid-slider.stories.tsx`
- `navigation/tabs/effects/tabs-effects.stories.tsx`
- `others/theme-toggler/effects/theme-toggler-effects.stories.tsx`
- `overlay/dialog/effects/spotlight-dialog-stage.tsx` _(dropped)_
- `overlay/drawer/effects/smooth-drawer-stage.tsx` _(folded into base)_

---

## 2. File-by-File Classification: Effect vs. Widget vs. Helper vs. Drop

> Legend: **Effect** = drop-in visual/motion wrapper under `effects/` (`data-effect`, forwards base props/`ref`/`className`/`asChild`). **Widget** = independent interaction model, state machine, or non-drop-in prop contract under `widgets/`. **Helper** = internal non-exported helper (`_` prefix so `generate-exports.mjs` skips it).

### 2.1 Dropped & Base Fold-In

| Ref Path                                      | Verdict                 | Reason                                                                                                                                     |
| --------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `inputs/input/effects/spotlight-input.tsx`    | **Drop**                | Explicitly excluded (input effects dropped)                                                                                                |
| `overlay/dialog/effects/spotlight-dialog.tsx` | **Drop**                | Explicitly excluded (dialog effects dropped)                                                                                               |
| `overlay/drawer/effects/smooth-drawer.tsx`    | **Base Fold-In (Done)** | Already folded into `src/components/overlay/drawer/` (`expandable`, `DrawerPeek`, `DrawerExpanded`, `useDrawerExpand`, `Expandable` story) |

---

### 2.2 `primitives/button` (ref: `core/button`) — 7 Effects + 9 Widgets

| Ref File                               | Target                                 | Kind       | Rationale / Color Scope                                                                   |
| -------------------------------------- | -------------------------------------- | ---------- | ----------------------------------------------------------------------------------------- |
| `effects/gradient-button.tsx`          | `effects/gradient-button.tsx`          | **Effect** | Visual gradient frame/wash wrapping `Button`; expand `palette` from 6 → **all 17 colors** |
| `effects/hover-border-gradient.tsx`    | `effects/hover-border-gradient.tsx`    | **Effect** | Rotating perimeter spotlight border wrapping `Button`; add **all 17 color tokens**        |
| `effects/interactive-hover-button.tsx` | `effects/interactive-hover-button.tsx` | **Effect** | Hover dot flood + slide-in arrow wrapping `Button`; remove `danger` alias                 |
| `effects/pulsating-button.tsx`         | `effects/pulsating-button.tsx`         | **Effect** | Radiating pulse/ripple aura ring wrapping `Button`; semantic `--primary` default          |
| `effects/ripple-button.tsx`            | `effects/ripple-button.tsx`            | **Effect** | Click-origin radial wave wrapping `Button`; add timer cleanup on unmount                  |
| `effects/shimmer-button.tsx`           | `effects/shimmer-button.tsx`           | **Effect** | Orbiting conic beam perimeter wrapping `Button`; replace `#ffffff` with token             |
| `effects/shiny-button.tsx`             | `effects/shiny-button.tsx`             | **Effect** | Metallic specular sweep wrapping `Button`; honor `prefers-reduced-motion`                 |
| `actions/add-to-cart-button.tsx`       | `widgets/add-to-cart-button.tsx`       | **Widget** | Transforms into quantity stepper state machine (`qty`, `max`, `onQuantityChange`)         |
| `actions/bell-button.tsx`              | `widgets/bell-button.tsx`              | **Widget** | Double-pendulum physics + subscriber odometer counter state                               |
| `actions/hold-button.tsx`              | `widgets/hold-button.tsx`              | **Widget** | Pointer-hold progress confirmation state machine (`holdDuration`, `onComplete`)           |
| `actions/morph-popover.tsx`            | `widgets/morph-popover.tsx`            | **Widget** | Button-to-popover morphing form (deps: `popover`, `label`, `textarea`)                    |
| `actions/save-button.tsx`              | `widgets/save-button.tsx`              | **Widget** | Bookmark ribbon + collection picker panel (deps: `input`)                                 |
| `actions/slide-to-confirm.tsx`         | `widgets/slide-to-confirm.tsx`         | **Widget** | Drag-to-commit slider track + async confirm state machine                                 |
| `actions/status-button.tsx`            | `widgets/status-button.tsx`            | **Widget** | Async lifecycle + auto-reset + retry (deps: `spinner/effects/status-spinner`)             |
| `actions/tear-button.tsx`              | `widgets/tear-button.tsx`              | **Widget** | Ticket stub tear gesture revealing coupon/code                                            |
| `actions/undo-button.tsx`              | `widgets/undo-button.tsx`              | **Widget** | Pending countdown ring + undo/commit timer state machine                                  |

---

### 2.3 `primitives/typography` (ref: `core/typography`) — 5 Effects + 5 Widgets

| Ref File                             | Target                               | Kind       | Rationale                                                                             |
| ------------------------------------ | ------------------------------------ | ---------- | ------------------------------------------------------------------------------------- |
| `effects/animated-gradient-text.tsx` | `effects/animated-gradient-text.tsx` | **Effect** | Animated semantic gradient text clip wrapping `Typography` (**17 colors** / presets)  |
| `effects/animated-shiny-text.tsx`    | `effects/animated-shiny-text.tsx`    | **Effect** | Linear metallic shimmer sweep over `Typography`                                       |
| `effects/aurora-text.tsx`            | `effects/aurora-text.tsx`            | **Effect** | Multi-stop aurora gradient clip over `Typography`                                     |
| `effects/dia-text-reveal.tsx`        | `effects/dia-text-reveal.tsx`        | **Effect** | Diagonal masked reveal sweep over `Typography`                                        |
| `effects/text-animate.tsx`           | `effects/text-animate.tsx`           | **Effect** | Staggered word/character entrance animation over `Typography`                         |
| `effects/marker-text.tsx`            | `widgets/marker-text.tsx`            | **Widget** | Interactive highlight/marker annotation control (may compose `Button` + `Typography`) |
| `effects/spoiler-text.tsx`           | `widgets/spoiler-text.tsx`           | **Widget** | Click/keyboard-to-reveal concealed text (composes `Button` + `Typography`)            |
| `effects/text-hover-effect.tsx`      | `widgets/text-hover-effect.tsx`      | **Widget** | Interactive SVG cursor-tracking stroke reveal (`text: string` API)                    |
| `effects/typing-animation.tsx`       | `widgets/typing-animation.tsx`       | **Widget** | Stateful typewriter sequencer with cursor & word loop (`words: string[]`)             |
| `effects/video-text.tsx`             | `widgets/video-text.tsx`             | **Widget** | SVG-masked media `<video>` canvas (`src: string` required prop)                       |

---

### 2.4 `panels/card` (ref: `core/card`) — 12 Unified Effects + 2 Widgets + 1 Helper

> **Unified rule:** All card effects live under `src/components/panels/card/effects/` (no `surface-effects/` split). All tone-accepting effects use **all 17 semantic/categorical colors** via `effects/_tone-utils.ts`.

| Ref File                            | Target                              | Kind       | Rationale                                                                        |
| ----------------------------------- | ----------------------------------- | ---------- | -------------------------------------------------------------------------------- |
| `effects/tone-utils.ts`             | `effects/_tone-utils.ts`            | **Helper** | Shared 17-color `resolveCardToneColor` & `toneAlpha` helper (no Nightglass copy) |
| `effects/ambient-glow.tsx`          | `effects/ambient-glow.tsx`          | **Effect** | Soft ambient radial aura behind/around `Card` (**17 colors**)                    |
| `effects/border-beam.tsx`           | `effects/border-beam.tsx`           | **Effect** | Traveling luminous border beam wrapping `Card` (**17 colors**)                   |
| `effects/card-spotlight.tsx`        | `effects/card-spotlight.tsx`        | **Effect** | Pointer-tracking spotlight highlight on `Card` (**17 colors**)                   |
| `effects/comet-card.tsx`            | `effects/comet-card.tsx`            | **Effect** | 3D pointer tilt + glare specular wrapping `Card`                                 |
| `effects/gradient-hover-border.tsx` | `effects/gradient-hover-border.tsx` | **Effect** | Directional gradient border on hover (**17 colors**)                             |
| `effects/gradient-wash.tsx`         | `effects/gradient-wash.tsx`         | **Effect** | Soft multi-stop surface gradient wash (**17 colors**)                            |
| `effects/interactive-3d-card.tsx`   | `effects/interactive-3d-card.tsx`   | **Effect** | Multi-layer 3D depth card with parallax elevation                                |
| `effects/magic-card.tsx`            | `effects/magic-card.tsx`            | **Effect** | Pointer-tracking radial glow surface & border (**17 colors**)                    |
| `effects/orbital-rings.tsx`         | `effects/orbital-rings.tsx`         | **Effect** | Decorative rotating orbital rings accent (**17 colors**)                         |
| `effects/particle-card.tsx`         | `effects/particle-card.tsx`         | **Effect** | Floating ambient particle layer on `Card` (**17 colors**)                        |
| `effects/perspective-card.tsx`      | `effects/perspective-card.tsx`      | **Effect** | 3D perspective tilt transform on pointer hover                                   |
| `effects/shine-border.tsx`          | `effects/shine-border.tsx`          | **Effect** | Animated conic/linear shine border perimeter (**17 colors**)                     |
| `effects/card-flip.tsx`             | `widgets/card-flip.tsx`             | **Widget** | Interactive front/back 3D flip container (`front`/`back` API, flip state)        |
| `effects/expandable-card.tsx`       | `widgets/expandable-card.tsx`       | **Widget** | Stateful expandable/modal card with expanded layout & dismiss interaction        |

---

### 2.5 `layout/background` (ref: `others/background`) — 20 Effects + 1 Helper

> **Major cleanup:** 126 `/opacity` modifiers, 72 `dark:` overrides, 20 raw colors, 1 undeclared `--accent-violet` → `var(--violet)`. All pattern/canvas effects honor `prefers-reduced-motion` and clean up observers/RAFs/WebGL resources.

| Ref File                               | Target                                 | Kind       | Rationale                                                                    |
| -------------------------------------- | -------------------------------------- | ---------- | ---------------------------------------------------------------------------- |
| `effects/fade-mask.ts`                 | `effects/_fade-mask.ts`                | **Helper** | Shared radial/edge fade mask utility                                         |
| `effects/animated-grid-pattern.tsx`    | `effects/animated-grid-pattern.tsx`    | **Effect** | Randomly pulsing SVG grid cells                                              |
| `effects/background-beams.tsx`         | `effects/background-beams.tsx`         | **Effect** | Animated SVG light beam paths                                                |
| `effects/background-paths.tsx`         | `effects/background-paths.tsx`         | **Effect** | Flowing vector bezier paths                                                  |
| `effects/background-ripple-effect.tsx` | `effects/background-ripple-effect.tsx` | **Effect** | Interactive click-ripple cell grid (fix `--accent-violet` → `var(--violet)`) |
| `effects/canvas-reveal-effect.tsx`     | `effects/canvas-reveal-effect.tsx`     | **Effect** | R3F/Three dot-matrix reveal shader                                           |
| `effects/dot-field.tsx`                | `effects/dot-field.tsx`                | **Effect** | Pointer-reactive canvas dot field                                            |
| `effects/dot-pattern.tsx`              | `effects/dot-pattern.tsx`              | **Effect** | Static SVG dot grid pattern                                                  |
| `effects/grid-pattern.tsx`             | `effects/grid-pattern.tsx`             | **Effect** | Static SVG square grid pattern                                               |
| `effects/ink-background.tsx`           | `effects/ink-background.tsx`           | **Effect** | Fluid ink wash backdrop                                                      |
| `effects/interactive-grid.tsx`         | `effects/interactive-grid.tsx`         | **Effect** | Hover-illuminated grid cells                                                 |
| `effects/light-rays.tsx`               | `effects/light-rays.tsx`               | **Effect** | Sweeping volumetric light rays                                               |
| `effects/liquid-glass.tsx`             | `effects/liquid-glass.tsx`             | **Effect** | Refracted liquid-glass backdrop surface                                      |
| `effects/mask-container.tsx`           | `effects/mask-container.tsx`           | **Effect** | Cursor-following reveal mask container                                       |
| `effects/noise-texture.tsx`            | `effects/noise-texture.tsx`            | **Effect** | Subtle SVG grain/noise overlay                                               |
| `effects/retro-grid.tsx`               | `effects/retro-grid.tsx`               | **Effect** | Perspective scrolling horizon grid                                           |
| `effects/ripple.tsx`                   | `effects/ripple.tsx`                   | **Effect** | Concentric radiating pulse rings                                             |
| `effects/shape-hero.tsx`               | `effects/shape-hero.tsx`               | **Effect** | Floating geometric hero backdrop shapes                                      |
| `effects/spotlight.tsx`                | `effects/spotlight.tsx`                | **Effect** | Directional overhead spotlight beam                                          |
| `effects/striped-pattern.tsx`          | `effects/striped-pattern.tsx`          | **Effect** | Diagonal SVG stripe pattern                                                  |
| `effects/topo-background.tsx`          | `effects/topo-background.tsx`          | **Effect** | Topographic contour line backdrop                                            |

---

### 2.6 `panels/carousel` (ref: `feedback/carousel`) — 11 Effects + Internal Embla Plugins

| Ref Files                                          | Target                                | Kind       | Rationale                                                    |
| -------------------------------------------------- | ------------------------------------- | ---------- | ------------------------------------------------------------ |
| `effects/plugins/*.ts` + `utils/slide-progress.ts` | `effects/_plugins/*.ts`               | **Helper** | 11 Embla slide-progress plugins + shared progress calculator |
| `effects/cards-carousel.tsx`                       | `effects/cards-carousel.tsx`          | **Effect** | Stacked card-deck transition wrapping `Carousel`             |
| `effects/coverflow-carousel.tsx`                   | `effects/coverflow-carousel.tsx`      | **Effect** | 3D coverflow tilt transition wrapping `Carousel`             |
| `effects/cube-carousel.tsx`                        | `effects/cube-carousel.tsx`           | **Effect** | 3D rotating cube face transition wrapping `Carousel`         |
| `effects/fade-carousel.tsx`                        | `effects/fade-carousel.tsx`           | **Effect** | Cross-fade slide transition wrapping `Carousel`              |
| `effects/flip-carousel.tsx`                        | `effects/flip-carousel.tsx`           | **Effect** | 3D flip card transition wrapping `Carousel`                  |
| `effects/interactive-3d-carousel.tsx`              | `effects/interactive-3d-carousel.tsx` | **Effect** | Pointer-assisted 3D depth carousel                           |
| `effects/marquee-carousel.tsx`                     | `effects/marquee-carousel.tsx`        | **Effect** | Continuous marquee scrolling carousel                        |
| `effects/opacity-carousel.tsx`                     | `effects/opacity-carousel.tsx`        | **Effect** | Distance-based slide opacity transition                      |
| `effects/parallax-carousel.tsx`                    | `effects/parallax-carousel.tsx`       | **Effect** | Horizontal parallax offset transition                        |
| `effects/scale-carousel.tsx`                       | `effects/scale-carousel.tsx`          | **Effect** | Active-center scale emphasis transition                      |
| `effects/wheel-carousel.tsx`                       | `effects/wheel-carousel.tsx`          | **Effect** | Curved wheel rotation transition                             |

---

### 2.7 `feedback/` Families (5 Families, 21 Files)

| Family            | Ref File                          | Target                                    | Kind       | Notes                                                                               |
| ----------------- | --------------------------------- | ----------------------------------------- | ---------- | ----------------------------------------------------------------------------------- |
| `loader`          | `deploy-loader.tsx`               | `effects/deploy-loader.tsx`               | **Effect** | Deployment stage ring loader                                                        |
| `loader`          | `destructive-loader.tsx`          | `effects/destructive-loader.tsx`          | **Effect** | Destructive purge arc loader                                                        |
| `loader`          | `isometric-loader.tsx`            | `effects/isometric-loader.tsx`            | **Effect** | Isometric cube loader                                                               |
| `loader`          | `migration-loader.tsx`            | `effects/migration-loader.tsx`            | **Effect** | Schema/data migration loader                                                        |
| `progress-loader` | `ascending-step-loader.tsx`       | `widgets/ascending-step-loader.tsx`       | **Widget** | Multi-step ascending checklist flow (replace `framer-motion` → `motion/react`)      |
| `progress-loader` | `blur-progress-count.tsx`         | `effects/blur-progress-count.tsx`         | **Effect** | Blurred rolling numeric counter                                                     |
| `progress-loader` | `circular-progress-loader.tsx`    | `widgets/circular-progress-loader.tsx`    | **Widget** | Radial multi-step progress orchestrator                                             |
| `progress-loader` | `liquid-wave-progress-loader.tsx` | `effects/liquid-wave-progress-loader.tsx` | **Effect** | Animated liquid fill progress bar                                                   |
| `progress-loader` | `overlay-progress-loader.tsx`     | `widgets/overlay-progress-loader.tsx`     | **Widget** | Fullscreen/overlay blocking progress state                                          |
| `rating`          | `helpful-rating.tsx`              | `widgets/helpful-rating.tsx`              | **Widget** | Stateful thumbs-up/down + feedback textarea flow                                    |
| `spinner`         | `concentric-spinner.tsx`          | `effects/concentric-spinner.tsx`          | **Effect** | Concentric counter-rotating rings (**17 colors**)                                   |
| `spinner`         | `destructive-spinner.tsx`         | `effects/destructive-spinner.tsx`         | **Effect** | Destructive-toned alert spinner                                                     |
| `spinner`         | `dots-ring-spinner.tsx`           | `effects/dots-ring-spinner.tsx`           | **Effect** | Orbiting dot ring (**17 colors**)                                                   |
| `spinner`         | `liquid-wave-spinner.tsx`         | `effects/liquid-wave-spinner.tsx`         | **Effect** | Liquid wave ring (**17 colors**)                                                    |
| `spinner`         | `motion-loader.tsx`               | `effects/motion-loader.tsx`               | **Effect** | Smooth motion-driven loader (**17 colors**)                                         |
| `spinner`         | `orbital-spinner.tsx`             | `effects/orbital-spinner.tsx`             | **Effect** | Dual-axis orbital rings (**17 colors**)                                             |
| `spinner`         | `spark-spinner.tsx`               | `effects/spark-spinner.tsx`               | **Effect** | Radial spark spinner (**17 colors**)                                                |
| `spinner`         | `status-spinner.tsx`              | `widgets/status-spinner.tsx`              | **Widget** | Stateful morphing `loading/success/error/warning` spinner (used by `StatusButton`!) |
| `spinner`         | `success-spinner.tsx`             | `effects/success-spinner.tsx`             | **Effect** | Success check spinner                                                               |
| `spinner`         | `warning-spinner.tsx`             | `effects/warning-spinner.tsx`             | **Effect** | Warning pulse spinner                                                               |
| `toast`           | `morph-toast.tsx`                 | `widgets/morph-toast.tsx`                 | **Widget** | Morphing expandable toast state machine                                             |

---

### 2.8 `controls/`, `navigation/` & `theme-toggler` (9 Families, 28 Files)

| Family                     | Ref File                  | Target                                            | Kind       | Notes                                                                                                                                                                                                        |
| -------------------------- | ------------------------- | ------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `controls/slider`          | `liquid-slider.tsx`       | `effects/liquid-slider.tsx`                       | **Effect** | Liquid thumb/track motion treatment (**17 colors**)                                                                                                                                                          |
| `controls/toggle`          | `glow-toggle.tsx`         | `effects/glow-toggle.tsx`                         | **Effect** | Ambient glow active toggle (**17 colors**)                                                                                                                                                                   |
| `navigation/command-menu`  | `command-palette.tsx`     | `widgets/command-palette.tsx`                     | **Widget** | Full command palette wrapper with groups, search, shortcuts                                                                                                                                                  |
| `navigation/dock`          | `floating-dock.tsx`       | `widgets/floating-dock.tsx`                       | **Widget** | Magnetic magnification floating dock                                                                                                                                                                         |
| `navigation/dock`          | `tool-dock.tsx`           | `widgets/tool-dock.tsx`                           | **Widget** | Grouped action toolbar dock                                                                                                                                                                                  |
| `navigation/dropdown-menu` | `account-menu.tsx`        | `widgets/account-menu.tsx`                        | **Widget** | Pre-composed account profile dropdown widget                                                                                                                                                                 |
| `navigation/nav`           | `morphic-nav.tsx`         | `widgets/morphic-nav.tsx`                         | **Widget** | Morphing active pill header navigation                                                                                                                                                                       |
| `navigation/nav`           | `split-nav.tsx`           | `widgets/split-nav.tsx`                           | **Widget** | Split left/right responsive nav layout                                                                                                                                                                       |
| `navigation/stepper`       | `glow-stepper.tsx`        | `effects/glow-stepper.tsx`                        | **Effect** | Glowing step connector treatment (**17 colors**)                                                                                                                                                             |
| `navigation/tabs`          | `shared.ts`               | `effects/_shared.ts`                              | **Helper** | Expand `TABS_TONE_TOKENS` from 7 → **all 17 colors**                                                                                                                                                         |
| `navigation/tabs`          | `expanding-tabs.tsx`      | `effects/expanding-tabs.tsx`                      | **Effect** | Expanding pill label tabs (**17 colors**)                                                                                                                                                                    |
| `navigation/tabs`          | `floating-notch-tabs.tsx` | `effects/floating-notch-tabs.tsx`                 | **Effect** | Floating notch indicator tabs (**17 colors**)                                                                                                                                                                |
| `navigation/tabs`          | `gluey-tabs.tsx`          | `effects/gluey-tabs.tsx`                          | **Effect** | Elastic stretch indicator tabs (**17 colors**)                                                                                                                                                               |
| `navigation/tabs`          | `gooey-tabs.tsx`          | `effects/gooey-tabs.tsx`                          | **Effect** | SVG goo-filtered indicator tabs (**17 colors**)                                                                                                                                                              |
| `navigation/tabs`          | `liquid-glass-tabs.tsx`   | `effects/liquid-glass-tabs.tsx`                   | **Effect** | Translucent glass pill tabs (**17 colors**)                                                                                                                                                                  |
| `navigation/tabs`          | `neon-wave-tabs.tsx`      | `effects/neon-wave-tabs.tsx`                      | **Effect** | Glowing wave underline tabs (**17 colors**)                                                                                                                                                                  |
| `navigation/tabs`          | `ripple-hop-tabs.tsx`     | `effects/ripple-hop-tabs.tsx`                     | **Effect** | Hopping ripple indicator tabs (**17 colors**)                                                                                                                                                                |
| `navigation/tabs`          | `spotlight-tabs.tsx`      | `effects/spotlight-tabs.tsx`                      | **Effect** | Hover spotlight indicator tabs (**17 colors**)                                                                                                                                                               |
| `navigation/tabs`          | `sticker-tabs.tsx`        | `effects/sticker-tabs.tsx`                        | **Effect** | Tactile lifted sticker tabs (**17 colors**)                                                                                                                                                                  |
| `navigation/tabs`          | `swipe-tabs.tsx`          | `effects/swipe-tabs.tsx`                          | **Effect** | Swipe-sliding panel tabs (**17 colors**)                                                                                                                                                                     |
| `navigation/tabs`          | `track-tabs.tsx`          | `effects/track-tabs.tsx`                          | **Effect** | Recessed track sliding tabs (**17 colors**)                                                                                                                                                                  |
| `controls/theme-toggler`   | `symbiote-*` (8 files)    | `widgets/<neutral-name>.tsx` + `_*.ts(x)` helpers | **Widget** | Heavy WebGL shader + physics toggle (129 old-name hits, 37 raw colors). **Neutral name options for owner:** (1) `fluid-theme-toggle` _(recommended)_, (2) `liquid-theme-toggle`, (3) `orbital-liquid-toggle` |

---

## 3. Cross-Component Dependency Graph (Strict Build Order)

1. **Tooling prerequisite:** Fix `scripts/check-styles.mjs` bare-package import bug (`effects/react` false positive).
2. `feedback/spinner` _(produces `StatusSpinner` needed by `button/widgets/status-button`)_
3. `primitives/button` effects (`effects/*`), then `primitives/button` widgets (`widgets/*` — now `spinner/widgets/status-spinner`, `fields/input`, `overlay/popover`, `fields/label`, `fields/textarea` all exist!)
4. `primitives/typography` effects & widgets _(depends on `button` for `marker-text` & `spoiler-text`)_
5. `panels/card` unified effects & widgets
6. `layout/background` effects
7. `panels/carousel` effects + `_plugins/`
8. `feedback/loader`, `feedback/progress-loader`, `feedback/rating`, `feedback/toast`
9. `controls/slider`, `controls/toggle`
10. `navigation/command-menu`, `navigation/dock`, `navigation/dropdown-menu`, `navigation/nav`, `navigation/stepper`, `navigation/tabs`
11. `controls/theme-toggler` _(after owner picks neutral name for `symbiote-*`)_
