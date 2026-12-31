# ZenUI Component Reference

A complete, source-verified guide to every **base component**, **effect**, and **widget** in `@codezeniths/zenui` — including canonical import paths, named exports, functionality, visual appearance, accessibility/motion behavior, and all configurable options.

> **Library snapshot:** **8 domains · 69 base components · 78 effects · 29 widget files** (30 exported widgets counting `FluidLiquidToggle`, re-exported from `theme-toggler/widgets/fluid-theme-toggle`).

---

## Architecture Overview

ZenUI organizes every component family into three strict tiers under `src/components/<domain>/<component>/`:

| Tier       | Location             | Responsibility                                                                                                                               |
| ---------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Base**   | `<component>.tsx`    | Semantic element, accessibility, keyboard interaction, variants, sizes, and states. Works standalone with zero effects.                      |
| **Effect** | `effects/<name>.tsx` | Optional drop-in visual or motion treatment wrapping/replacing a base. Never alters core semantics and leaves the base unchanged if removed. |
| **Widget** | `widgets/<name>.tsx` | Higher-level UI with its own state machine, interaction model, or standalone API. May compose one or more base components.                   |

### Import Conventions

All exports point directly to TypeScript/CSS source files in `package.json` (`transpilePackages: ["@codezeniths/zenui"]` for Next.js).

- **Base components:** `@codezeniths/zenui/<component>` (e.g., `import { Button } from "@codezeniths/zenui/button"`)
- **Effects & widgets:** `@codezeniths/zenui/<component>/<name>` (flat per-file subpaths — e.g., `@codezeniths/zenui/button/shimmer-button`, `@codezeniths/zenui/button/hold-button`). Base barrels never re-export effects or widgets, keeping RSC boundaries clean and preventing heavy dependency leakage.
- **Styles & theme:** `@codezeniths/zenui/styles/globals.css`, `@codezeniths/zenui/styles/fonts.css`, `@codezeniths/zenui/theme`, `@codezeniths/zenui/theme/script`, `@codezeniths/zenui/theme/themes`.

See [consuming.md](./consuming.md) for Next.js, Vite, and Bun workspace setup instructions.

---

## Shared Design System Tokens

### 17 Color Roles (`COLOR_FAMILIES` / `ColorRole`)

Defined in `src/lib/cn.ts`. Most components, effects, and widgets accept this exact 17-role union (often extended with `"neutral"`, `"default"`, `"subtle"`, `"muted"`, or `"current"` where noted):

```ts
type ColorRole =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "info"
  | "destructive"
  | "rose"
  | "orange"
  | "amber"
  | "gold"
  | "olive"
  | "emerald"
  | "teal"
  | "cyan"
  | "indigo"
  | "violet"
  | "fuchsia";
```

### Surface & Elevation Hierarchy

All components pair semantic surfaces with matching foregrounds and insets (only palette and font stacks vary by theme):

| Layer | Surface         | Foreground                | Recess (Inset)     |
| ----- | --------------- | ------------------------- | ------------------ |
| 0     | `bg-background` | `text-foreground`         | `bg-inset`         |
| 1     | `bg-section`    | `text-section-foreground` | `bg-section-inset` |
| 1     | `bg-sidebar`    | `text-sidebar-foreground` | `bg-sidebar-inset` |
| 2     | `bg-card`       | `text-card-foreground`    | `bg-card-inset`    |
| 3     | `bg-dialog`     | `text-dialog-foreground`  | `bg-dialog-inset`  |
| 4     | `bg-popover`    | `text-popover-foreground` | `bg-popover-inset` |
| Input | `bg-field`      | `text-field-foreground`   | —                  |
| Hint  | `bg-tooltip`    | `text-tooltip-foreground` | —                  |

Neutral borders use `border-line` (dividers) and `border-control` (interactive edges); hover uses `hover:bg-highlight`; focus rings use `outline-halo`; backdrops use `bg-scrim`.

### 17 Themes (`THEMES` in `src/theme/themes.ts`)

Default theme: **`onyx`** (`DEFAULT_THEME = "onyx"`). Every theme supports both **light** and **dark** modes.

| ID                 | Label            | Tagline                                            | Sans Font             | Serif Font       | Mono Font      |
| ------------------ | ---------------- | -------------------------------------------------- | --------------------- | ---------------- | -------------- |
| `onyx`             | Onyx             | Pure black and white, high contrast                | Geist                 | Georgia          | Geist Mono     |
| `graphite`         | Graphite         | Flat grey, crisp borders, brutalist calm           | Montserrat            | Georgia          | Fira Code      |
| `milky-chalk`      | Milky Chalk      | Cool chalk white and quiet navy                    | Inter                 | Georgia          | JetBrains Mono |
| `stillwater`       | Stillwater       | Steel blue, Nordic and precise                     | Geist                 | Instrument Serif | JetBrains Mono |
| `washi-sumi`       | Washi Sumi       | Warm paper, sumi ink, editorial serif              | Inter                 | Playfair Display | JetBrains Mono |
| `seastone`         | Seastone         | Inked teal on vellum with gold accent              | Andika                | Fraunces         | IBM Plex Mono  |
| `sea-glass`        | Sea Glass        | Soft seafoam mint                                  | Plus Jakarta Sans     | Playfair Display | Fira Code      |
| `amethyst-haze`    | Amethyst Haze    | Muted violet tint and gentle haze                  | Geist                 | Lora             | Fira Code      |
| `apricot-dusk`     | Apricot Dusk     | Warm amber dusk, tactile readability               | Atkinson Hyperlegible | Playfair Display | JetBrains Mono |
| `lagoon`           | Lagoon           | Balanced coastal cyan-teal clarity                 | Inter                 | Georgia          | JetBrains Mono |
| `malachite`        | Malachite        | Botanical deep emerald and clean grain             | Inter                 | Georgia          | JetBrains Mono |
| `nightglass`       | Nightglass       | Cool slate indigo with bright cyan highlight       | Andika                | Gowun Batang     | Fira Code      |
| `cobalt-rush`      | Cobalt Rush      | Vivid electric cobalt on deep slate                | Inter                 | Merriweather     | JetBrains Mono |
| `cosmic-night`     | Cosmic Night     | Deep twilight violet and crisp highlights          | Inter                 | Georgia          | JetBrains Mono |
| `tokyo-midnight`   | Tokyo Midnight   | Neon blue-magenta over midnight slate              | Andika                | Gowun Batang     | Fira Code      |
| `vermillion-flare` | Vermillion Flare | High-energy vermillion red with sharp display type | DM Sans               | DM Serif Text    | DM Mono        |
| `mint-circuit`     | Mint Circuit     | Electric neon mint on pure obsidian canvas         | Plus Jakarta Sans     | Lora             | IBM Plex Mono  |

---

## Domain Summary Matrix

| Domain                      | Components | Effects | Widget Files        | Highlights                                                                                      |
| --------------------------- | ---------- | ------- | ------------------- | ----------------------------------------------------------------------------------------------- |
| [Primitives](#1-primitives) | 6          | 12      | 14                  | Button (7e, 9w), Typography (5e, 5w), Avatar, Badge, Icon, Separator                            |
| [Panels](#2-panels)         | 6          | 22      | 1                   | Card (11e, 1w), Carousel (11e), Accordion, Collapsible, StackPanel, Table                       |
| [Fields](#3-fields)         | 12         | 0       | 0                   | Form (RHF + Zod), Input, SearchInput, LocationInput, SignaturePad, OTP, Phone, Upload           |
| [Controls](#4-controls)     | 10         | 2       | 2 (+1 re-export)    | DateTimePicker (5 pickers), ThemeToggler (FluidThemeToggle & FluidLiquidToggle), Slider, Rating |
| [Navigation](#5-navigation) | 12         | 12      | 7                   | Tabs (11e), Dock (3w), Nav (2w), Stepper (1e), CommandMenu (1w), DropdownMenu (1w), MarkingMenu |
| [Overlay](#6-overlay)       | 7          | 0       | 0                   | Dialog, AlertDialog, Drawer, Sheet, Popover, HoverCard, Tooltip                                 |
| [Feedback](#7-feedback)     | 10         | 11      | 5                   | Spinner (7e, 1w), ProgressLoader (1e, 3w), Loader (3e), Toast (1w), Alert, Skeleton             |
| [Layout](#8-layout)         | 6          | 19      | 0                   | Background (19e), AspectRatio, Container, Grid, Resizable, Scrollable                           |
| **Total**                   | **69**     | **78**  | **29** (30 widgets) | Complete source-verified library catalog                                                        |

---

## Table of Contents

- [1. Primitives](#1-primitives): [Avatar](#avatar), [Badge](#badge), [Button](#button), [Icon](#icon), [Separator](#separator), [Typography](#typography)
- [2. Panels](#2-panels): [Accordion](#accordion), [Card](#card), [Carousel](#carousel), [Collapsible](#collapsible), [StackPanel](#stack-panel), [Table](#table)
- [3. Fields](#3-fields): [Field](#field), [Form](#form), [Input](#input), [InputGroup](#input-group), [Label](#label), [LocationInput](#location-input), [OtpInput](#otp-input), [PhoneInput](#phone-input), [SearchInput](#search-input), [SignaturePad](#signature-pad), [Textarea](#textarea), [UploadInput](#upload-input)
- [4. Controls](#4-controls): [Calendar](#calendar), [Checkbox](#checkbox), [DateTimePicker](#datetime-picker), [Radio](#radio), [Rating](#rating), [Select](#select), [Slider](#slider), [Switch](#switch), [ThemeToggler](#theme-toggler), [Toggle](#toggle)
- [5. Navigation](#5-navigation): [Breadcrumb](#breadcrumb), [CommandMenu](#command-menu), [ContextMenu](#context-menu), [Dock](#dock), [DropdownMenu](#dropdown-menu), [MarkingMenu](#marking-menu), [Menubar](#menubar), [Nav](#nav), [NavigationMenu](#navigation-menu), [Pagination](#pagination), [Stepper](#stepper), [Tabs](#tabs)
- [6. Overlay](#6-overlay): [AlertDialog](#alert-dialog), [Dialog](#dialog), [Drawer](#drawer), [HoverCard](#hovercard), [Popover](#popover), [Sheet](#sheet), [Tooltip](#tooltip)
- [7. Feedback](#7-feedback): [Alert](#alert), [CircularProgress](#circular-progress), [Loader](#loader), [NavigationProgressBar](#navigation-progress-bar), [Progress](#progress), [ProgressLoader](#progress-loader), [ScrollProgress](#scroll-progress), [Skeleton](#skeleton), [Spinner](#spinner), [Toast](#toast)
- [8. Layout](#8-layout): [AspectRatio](#aspect-ratio), [Background](#background), [Container](#container), [Grid](#grid), [Resizable](#resizable), [Scrollable](#scrollable)
- [Source Notes & Known Quirks](#source-notes--known-quirks)

---

## 1. Primitives

Small foundational building blocks reused across every other domain. **6 components · 12 effects · 14 widgets.**

### Avatar

- **Import:** `@codezeniths/zenui/avatar`
- **Named exports:** `Avatar`, `AvatarFallback`, `AvatarGroup`, `AvatarImage`, `AvatarStatus`, `avatarVariants`
- **Types:** `AvatarFallbackProps`, `AvatarGroupProps`, `AvatarImageProps`, `AvatarProps`, `AvatarShape`, `AvatarSize`, `AvatarStatusProps`, `AvatarStatusType`, `AvatarVariantProps`
- **Functionality:** Radix UI Avatar wrapper coordinating image loading and fallback display, optional presence indicator dot (`role="status"`, `aria-label={status}`), and overlapping cluster (`AvatarGroup`) with `max` overflow count (`+N`). No keyboard handlers or motion.
- **Visual appearance:** `inline-flex overflow-hidden select-none font-sans font-medium`, `rounded-full` (`circle`) or `rounded-xl` (`square`). Sizes range from `xs` (`size-5 text-kbd`) to `2xl` (`size-16 text-lg`). Fallback uses `bg-section border-line text-section-foreground uppercase`. Status dot sits bottom-right with `ring-2 ring-background` and semantic dot colors (`online`: `bg-success`, `offline`: `bg-foreground-faint`, `away`: `bg-warning`, `busy`: `bg-destructive`). Group overlaps via `-space-x-2.5` with `ring-2 ring-background`.

| Component        | Prop        | Type                                            | Default      | Description                               |
| ---------------- | ----------- | ----------------------------------------------- | ------------ | ----------------------------------------- |
| `Avatar`         | `size`      | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| "2xl"` | `"md"`       | Avatar and status indicator size          |
| `Avatar`         | `shape`     | `"circle" \| "square"`                          | `"circle"`   | Corner shape                              |
| `Avatar`         | `status`    | `"online" \| "offline" \| "away" \| "busy"`     | `undefined`  | Renders `AvatarStatus` dot when provided  |
| `Avatar`         | `className` | `string`                                        | `undefined`  | Extends `AvatarPrimitive.Root` props      |
| `AvatarImage`    | `className` | `string`                                        | `undefined`  | Extends `AvatarPrimitive.Image` props     |
| `AvatarFallback` | `className` | `string`                                        | `undefined`  | Extends `AvatarPrimitive.Fallback` props  |
| `AvatarStatus`   | `status`    | `AvatarStatusType`                              | `"online"`   | Presence color & `aria-label`             |
| `AvatarStatus`   | `size`      | `AvatarSize`                                    | `"md"`       | Dot scale (extends `div` props)           |
| `AvatarGroup`    | `max`       | `number`                                        | `undefined`  | Max visible avatars before `+excess` pill |
| `AvatarGroup`    | `size`      | `AvatarSize`                                    | `"md"`       | Excess pill size                          |
| `AvatarGroup`    | `shape`     | `AvatarShape`                                   | `"circle"`   | Ring and excess pill shape                |
| `AvatarGroup`    | `children`  | `ReactNode`                                     | _(required)_ | Avatar elements to stack                  |

---

### Badge

- **Import:** `@codezeniths/zenui/badge`
- **Named exports:** `Badge`, `BadgeDot`, `TopicBadge`, `badgeVariants`, `BADGE_COLORS`, `BADGE_DOT_COLORS`
- **Types:** `BadgeColor`, `BadgeDotProps`, `BadgeProps`, `BadgeShape`, `BadgeSize`, `BadgeVariant`, `BadgeVariantProps`, `TopicBadgeProps`
- **Functionality:** Semantic status tag/chip primitive using `Typography` (`<span>`) or Radix `Slot` (`asChild`). Supports optional status dot (with ping), leading/trailing icon slots, and removable `×` button (`type="button"`, `aria-label="Remove badge"`, calls `e.stopPropagation()` before `onRemove`). `TopicBadge` pairs a `Badge` with `×` and monospace `tabular-nums` counter.
- **Visual appearance:** `inline-flex items-center justify-center whitespace-nowrap border font-sans font-medium select-none`, focus outline `outline-2 outline-halo`. 6 surface variants (`tint`, `solid`, `muted`, `outline`, `surface`, `glass`), 18 colors (17 `ColorRole` + `"neutral"`). `badge.css` applies `color-mix` 30% (`tint`/`muted`) and 35% (`outline`) role borders. Heights: `xs` (`h-5`), `sm` (`h-6`), `md` (`h-7`), `lg` (`h-8`). Shapes: `pill` (`rounded-full`), `rounded` (`rounded-md`), `square` (`rounded-xs`).

| Component    | Prop             | Type                                                                | Default      | Description                               |
| ------------ | ---------------- | ------------------------------------------------------------------- | ------------ | ----------------------------------------- |
| `Badge`      | `variant`        | `"tint" \| "solid" \| "muted" \| "outline" \| "surface" \| "glass"` | `"tint"`     | Visual surface style                      |
| `Badge`      | `color`          | `ColorRole \| "neutral"`                                            | `"primary"`  | 18 semantic/categorical roles             |
| `Badge`      | `size`           | `"xs" \| "sm" \| "md" \| "lg"`                                      | `"md"`       | Height and typography scale               |
| `Badge`      | `shape`          | `"pill" \| "rounded" \| "square"`                                   | `"pill"`     | Border radius preset                      |
| `Badge`      | `asChild`        | `boolean`                                                           | `false`      | Merge props onto child via Radix `Slot`   |
| `Badge`      | `dot`            | `boolean`                                                           | `false`      | Prepend `BadgeDot`                        |
| `Badge`      | `pulse`          | `boolean`                                                           | `false`      | Adds `animate-ping` on status dot         |
| `Badge`      | `leftIcon`       | `ReactNode`                                                         | `undefined`  | Leading icon slot                         |
| `Badge`      | `rightIcon`      | `ReactNode`                                                         | `undefined`  | Trailing icon slot                        |
| `Badge`      | `removable`      | `boolean`                                                           | `false`      | Renders remove button                     |
| `Badge`      | `onRemove`       | `() => void`                                                        | `undefined`  | Callback on remove click                  |
| `BadgeDot`   | `color`          | `BadgeColor`                                                        | `"primary"`  | Dot color role                            |
| `BadgeDot`   | `pulse`          | `boolean`                                                           | `false`      | Enables pulsing ring animation            |
| `TopicBadge` | `label`          | `string`                                                            | _(required)_ | Topic name (defaults `variant="outline"`) |
| `TopicBadge` | `count`          | `number \| string`                                                  | _(required)_ | Monospace tabular count                   |
| `TopicBadge` | `countClassName` | `string`                                                            | `undefined`  | Custom class for counter                  |

---

### Button

- **Import:** `@codezeniths/zenui/button`
- **Named exports:** `Button`, `ButtonGroup`, `ButtonSpinner`, `buttonVariants`
- **Types:** `ButtonOwnProps`, `ButtonProps`, `ButtonGroupProps`, `ButtonSpinnerProps`, `ButtonRadius`, `ButtonSize`, `ButtonVariant`, `ButtonVariantProps`, `ButtonWidth`
- **Functionality:** Polymorphic button (`<button>` or Radix `Slot` via `asChild`). Coordinates `isLoading` (`aria-busy`, `aria-disabled`, native `disabled`, `data-loading="true"`, swaps `leftIcon`/label for spinner + optional `loadingText`). `ButtonGroup` renders `role="group"` with `data-orientation`. `ButtonSpinner` pairs spinning SVG with `sr-only` label.
- **Visual appearance:** `inline-flex items-center justify-center font-sans font-medium transition-all select-none cursor-pointer`, `focus-visible:outline-2 outline-halo outline-offset-2`. 23 variants: `primary`, `secondary`, `destructive`, `success`, `warning`, `info` (each solid, `-tint`, `-outline`), plus `outline`, `subtle`, `ghost`, `link`, `unstyled`. `button.css` applies `color-mix` 25% (`-tint`) and 30% (`-outline`) borders. Loading uses `cursor-wait opacity-75`; disabled uses `bg-inset text-foreground-faint border-line opacity-50`.

| Component       | Prop          | Type                                                                                                                                                                                                                                                                                                                                                                                        | Default                                            | Description                                     |
| --------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------- |
| `Button`        | `variant`     | `"primary" \| "primary-tint" \| "primary-outline" \| "secondary" \| "secondary-tint" \| "secondary-outline" \| "outline" \| "subtle" \| "ghost" \| "destructive" \| "destructive-tint" \| "destructive-outline" \| "success" \| "success-tint" \| "success-outline" \| "warning" \| "warning-tint" \| "warning-outline" \| "info" \| "info-tint" \| "info-outline" \| "link" \| "unstyled"` | `"primary"`                                        | Surface and role treatment                      |
| `Button`        | `size`        | `"xs" \| "sm" \| "md" \| "lg" \| "xl" \| "icon-xs" \| "icon-sm" \| "icon-md" \| "icon-lg" \| "icon-xs-full" \| "icon-sm-full" \| "icon-md-full" \| "icon-lg-full" \| "unstyled"`                                                                                                                                                                                                            | `"unstyled"` if `variant="unstyled"`, else `"md"`  | Button dimensions and padding                   |
| `Button`        | `radius`      | `"default" \| "none" \| "xs" \| "sm" \| "md" \| "lg" \| "xl" \| "full"`                                                                                                                                                                                                                                                                                                                     | `"none"` if `variant="unstyled"`, else `"default"` | Border radius                                   |
| `Button`        | `width`       | `"auto" \| "full"`                                                                                                                                                                                                                                                                                                                                                                          | `"auto"`                                           | Hug content or full container width             |
| `Button`        | `asChild`     | `boolean`                                                                                                                                                                                                                                                                                                                                                                                   | `false`                                            | Merge onto child element via Radix `Slot`       |
| `Button`        | `isLoading`   | `boolean`                                                                                                                                                                                                                                                                                                                                                                                   | `false`                                            | Disables interaction and shows loading state    |
| `Button`        | `loadingText` | `string`                                                                                                                                                                                                                                                                                                                                                                                    | `undefined`                                        | Replaces children while loading                 |
| `Button`        | `leftIcon`    | `ReactNode`                                                                                                                                                                                                                                                                                                                                                                                 | `undefined`                                        | Leading icon slot                               |
| `Button`        | `rightIcon`   | `ReactNode`                                                                                                                                                                                                                                                                                                                                                                                 | `undefined`                                        | Trailing icon slot                              |
| `Button`        | `spinner`     | `ReactNode`                                                                                                                                                                                                                                                                                                                                                                                 | `undefined`                                        | Custom spinner node                             |
| `Button`        | `type`        | `button["type"]`                                                                                                                                                                                                                                                                                                                                                                            | `"button"`                                         | Native button type                              |
| `ButtonSpinner` | `srLabel`     | `string`                                                                                                                                                                                                                                                                                                                                                                                    | `"Loading..."`                                     | Screen-reader text                              |
| `ButtonGroup`   | `orientation` | `"horizontal" \| "vertical"`                                                                                                                                                                                                                                                                                                                                                                | `"horizontal"`                                     | Group layout axis                               |
| `ButtonGroup`   | `attached`    | `boolean`                                                                                                                                                                                                                                                                                                                                                                                   | `true`                                             | Collapses shared borders between adjacent items |

#### Button Effects (7)

##### GradientButton

- **Import:** `@codezeniths/zenui/button/gradient-button`
- **Exports:** `GradientButton`, `GRADIENT_BUTTON_PALETTES`; types `GradientButtonPalette`, `GradientButtonProps`.
- **Functionality:** Wraps `Button` (`data-effect="gradient"`, `size="unstyled"`), mapping semantic size classes and active-disabled overrides. Pure CSS hover opacity transition.
- **Visual appearance:** Concentric `p-px` linear-gradient border wrapping a `bg-inset` interior with inset glow shadow, vertical wash overlay, and corner accent gradient (brightens on hover), `active:translate-y-px`. Default `rounded-full`.
- **Props** (extends `ButtonProps`; defaults `variant="unstyled"`, `size="md"`, `type="button"`): `palette?: ColorRole` (`"primary"`), `icon?: ReactNode` (alias for `leftIcon`), `borderRadius?: string` (`"rounded-full"`), `gradientFrom?: string`, `gradientTo?: string`, `glowColor?: string`.

##### HoverBorderGradient

- **Import:** `@codezeniths/zenui/button/hover-border-gradient`
- **Exports:** `HoverBorderGradient`, `HOVER_BORDER_COLORS`; types `HoverBorderColor`, `HoverBorderGradientProps`.
- **Functionality:** Wraps `Button` (`data-effect="hover-border-gradient"`) with a rotating interval-driven radial spotlight border (`useEffect` pauses on hover, `asChild`, or `useReducedMotion()`).
- **Visual appearance:** `p-px bg-line` outer shell with blurred (`blur(2px)`) animated radial gradient moving around `TOP`/`LEFT`/`BOTTOM`/`RIGHT` edges, expanding to full perimeter highlight on hover/reduced-motion. Interior uses `bg-card`.
- **Props** (extends `ButtonProps`; defaults `variant="unstyled"`, `size="md"`, `type="button"`): `color?: ColorRole` (`"primary"`), `highlightColor?: string` (overrides `color`), `duration?: number` (`1.2` s/step, clamped `>= 0.2`), `clockwise?: boolean` (`true`), `background?: string` (`"var(--card)"`), `textColor?: string` (`"var(--foreground-emphasis)"`), `borderRadius?: string` (`"rounded-full"`).

##### InteractiveHoverButton

- **Import:** `@codezeniths/zenui/button/interactive-hover-button`
- **Exports:** `InteractiveHoverButton`; type `InteractiveHoverButtonProps`.
- **Functionality:** Wraps `Button` (`data-effect="interactive-hover"`). Pure CSS `:hover`/`:focus-visible` transition (disabled when `disabled`/`aria-disabled`/`isLoading`). Reduced motion disables CSS transitions in `button.css`.
- **Visual appearance:** Resting state shows an 8px indicator dot + label; hover/focus floods the interior with an expanding circular `clip-path`, slides resting content right/out, and slides active label + trailing icon (default `<ArrowRight />`) in.
- **Props** (extends `ButtonProps`; defaults `variant="subtle"`, `size="md"`, `radius="full"`, `type="button"`): `dotColor?: string`, `hoverColor?: string`, `textColor?: string`, `hoverTextColor?: string` (all derived from solid role token or `--primary`), `icon?: ReactNode` (default `<ArrowRight />`).

##### PulsatingButton

- **Import:** `@codezeniths/zenui/button/pulsating-button`
- **Exports:** `PulsatingButton`; type `PulsatingButtonProps`.
- **Functionality:** Wraps `Button` (`data-effect="pulsating"`). Renders pulse overlay unless `disabled`. Reduced motion stops animation and sets overlay `opacity: 0` via `button.css`.
- **Visual appearance:** `overflow-visible isolate` with behind-layer box-shadow pulse (`zen-button-pulse-aura` or scaling `zen-button-pulse-ripple`).
- **Props** (extends `ButtonProps`; defaults `variant="primary"`, `size="md"`, `type="button"`): `pulseColor?: string` (`"var(--primary)"`), `pulseDuration?: string` (`"1.5s"`), `pulseDistance?: string` (`"10px"`), `pulseVariant?: "pulse" | "ripple"` (`"pulse"`).

##### RippleButton

- **Import:** `@codezeniths/zenui/button/ripple-button`
- **Exports:** `RippleButton`; type `RippleButtonProps`.
- **Functionality:** Wraps `Button` (`data-effect="ripple"`). On click, spawns expanding radial wave at pointer coordinates, auto-cleaned via `setTimeout` (all cleared on unmount). Checks `prefers-reduced-motion` and skips spawning.
- **Visual appearance:** `overflow-hidden` container with absolutely positioned `rounded-full` divs animated by `.zen-button-rippling` (`scale(0)` → `scale(2)`, fade out).
- **Props** (extends `ButtonProps`; defaults `variant="primary"`, `size="md"`, `type="button"`): `rippleColor?: string` (auto `color-mix` from active variant), `rippleDuration?: string` (`"600ms"`), `rippleOpacity?: number` (`0.45`).

##### ShimmerButton

- **Import:** `@codezeniths/zenui/button/shimmer-button`
- **Exports:** `ShimmerButton`, `SHIMMER_BUTTON_COLORS`; types `ButtonEffectColor`, `ShimmerButtonColor`, `ShimmerButtonProps`.
- **Functionality:** Wraps `Button` (`data-effect="shimmer"`). Pure CSS keyframe slide+spin conic light beam (`button.css`); pauses automatically under `prefers-reduced-motion`.
- **Visual appearance:** `border-line overflow-hidden isolate`, blurred orbiting conic-gradient beam behind an inset interior mask (`shimmerSize`) plus inset highlight shadow that intensifies on hover, `active:translate-y-px`.
- **Props** (extends `ButtonProps`; defaults `variant="unstyled"`, `size="md"`, `type="button"`): `tone?: ColorRole` (defaults internally to `--primary`), `direction?: "forward" | "reverse"` (`"forward"`), `shimmerColor?: string`, `highlightColor?: string`, `shimmerSize?: string` (`"0.05em"`), `spread?: string` (`"90deg"`), `borderRadius?: string` (`"9999px"`), `shimmerDuration?: string` (`"3s"`), `background?: string` (`"var(--card)"`), `textColor?: string` (`"var(--foreground-emphasis)"`).

##### ShinyButton

- **Import:** `@codezeniths/zenui/button/shiny-button`
- **Exports:** `ShinyButton`; type `ShinyButtonProps`.
- **Functionality:** `motion.create(Button)` (`data-effect="shiny"`) driving shared `--x` CSS variable spring loop (`whileTap` scale `0.96`). Disabled entirely when `useReducedMotion()` is true (no mask/border sheen layer rendered).
- **Visual appearance:** `border-line backdrop-blur-xl overflow-hidden` with diagonal (`-75deg`) traveling specular mask over text and masked `p-px` perimeter sheen border.
- **Props** (extends `ButtonProps`; defaults `variant="unstyled"`, `size="md"`, `type="button"`): `shineColor?: string` (`"var(--primary)"`), `shineOpacity?: number` (`0.6`), `repeatDelay?: number` (`1.2` s between sheen cycles), `background?: string` (`"var(--card)"`), `textColor?: string` (`"var(--foreground-emphasis)"`), `borderRadius?: string` (`"rounded-xl"`).

#### Button Widgets (9)

##### AddToCartButton

- **Import:** `@codezeniths/zenui/button/add-to-cart-button`
- **Exports:** `AddToCartButton`; type `AddToCartButtonProps`.
- **Functionality:** Controlled/uncontrolled button (`qty === 0`) morphing via `AnimatePresence` into an inline quantity stepper (`-`/trash when `qty === 1`, count, `+` disabled at `max`). Accessible button labels: `"Decrease quantity"` / `"Increase quantity"`. Honors `useReducedMotion()`.
- **Visual appearance:** Resting primary `Button` with `ShoppingCart` icon; stepper pill uses `border-primary bg-primary-subtle text-primary-ink` with monospace `tabular-nums` bold counter.
- **Props:** `quantity?: number`, `defaultQuantity?: number` (`0`), `max?: number` (`99`), `label?: string` (`"Add to Cart"`), `size?: ButtonSize` (`"md"`), `borderRadius?: "rounded-xs" | "rounded-sm" | "rounded-full"` (`"rounded-full"`), `onQuantityChange?: (quantity: number) => void`, `className?: string`.

##### BellButton

- **Import:** `@codezeniths/zenui/button/bell-button`
- **Exports:** `BellButton`; type `BellButtonProps`.
- **Functionality:** Notification toggle (`aria-pressed={subscribed}`) with damped double-pendulum bell + clapper physics (`requestAnimationFrame`), Web Animations API sound-wave flares, optional `navigator.vibrate`, hover nudge when unmuted, and rolling odometer counter (`sr-only` total). Respects `prefers-reduced-motion`.
- **Visual appearance:** `h-10 rounded-full border`; unsubscribed `bg-card border-line text-card-foreground` with diagonal slash over bell; subscribed `bg-primary border-primary text-primary-foreground` with filled bell and `bg-primary-emphasis` count pill.
- **Props:** `displayVariant?: "default" | "compact" | "icon"` (`"default"`), `subscribed?: boolean`, `defaultSubscribed?: boolean` (`false`), `onSubscribedChange?: (subscribed: boolean) => void`, `count?: number` (`1284`), `label?: string` (`"Notify me"`), `subscribedLabel?: string` (`"Subscribed"`), `className?: string`.

##### HoldButton

- **Import:** `@codezeniths/zenui/button/hold-button`
- **Exports:** `HoldButton`; types `HoldButtonVariant`, `HoldButtonProps`.
- **Functionality:** Requires sustained left-pointer hold or `Space`/`Enter` key hold (non-repeat) to complete (`data-completed="true"`). Early release, leave, blur, cancel, or disable drains progress smoothly. Honors `useReducedMotion()` (timer fallback, instant fill bar).
- **Visual appearance:** Tinted bordered button (`bg-*-subtle border-*`) with rising left-to-right progress fill layer (`--zen-button-hold-fill`), swapping to solid fill (`bg-* text-*-foreground`) and `<Check />` icon on completion.
- **Props** (extends `Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onAnimationEnd">`): `holdDuration?: number` (`1500` ms), `variant?: "destructive" | "primary" | "secondary" | "success" | "warning"` (`"destructive"`), `fillColor?: string`, `label?: string`, `completeLabel?: string` (defaults per variant), `icon?: LucideIcon`, `size?: ButtonSize` (`"md"`), `borderRadius?: "rounded-xs" | "rounded-sm" | "rounded-full"` (`"rounded-full"`), `onComplete?: () => void`.

##### MorphPopover

- **Import:** `@codezeniths/zenui/button/morph-popover`
- **Exports:** `MorphPopover`; type `MorphPopoverProps`.
- **Functionality:** Trigger pill (`aria-haspopup="dialog"`, `aria-expanded`) morphing via Framer `LayoutGroup`/`layoutId` into a `role="dialog"` feedback textarea popover (`open` → `sending` → `sent` pill → auto-reset `idle` after `1600ms`). Outside click close, `Escape` close, focus return, `Cmd/Ctrl+Enter` submit (platform-detected shortcut badge), rejected promise rollback. Honors `useReducedMotion()` + `<MotionConfig reducedMotion="user">`.
- **Visual appearance:** `h-9` pill (`rounded-full bg-popover border-line`) expanding to `rounded-2xl` dialog with `Textarea`, `bg-inset` footer bar showing `<Kbd>` hints, primary Send button with inline spinner, and `text-success-ink` animated check pill on sent.
- **Props:** `label?: string` (`"Feedback"`), `icon?: ReactNode` (`<ChatIcon />`), `placeholder?: string` (`"What would make this better?"`), `sentLabel?: string` (`"Thanks!"`), `onSubmit?: (value: string) => void | Promise<void>`, `align?: "start" | "end"` (`"start"`), `width?: number` (`340`), `className?: string`.

##### SaveButton

- **Import:** `@codezeniths/zenui/button/save-button`
- **Exports:** `SaveButton`; types `SaveCollection`, `SaveButtonProps`.
- **Functionality:** Bookmark toggle (`aria-pressed={saved}`) with animated SVG ribbon fill and expanding popover strip (`closed` → `saved` / `removed` / `picking`). Auto-dismisses after `4000ms` (`1600ms` on remove, paused on hover/focus). Picker moves between collections or creates new ones (`Enter` or Create button). `Escape` / outside pointer closes and restores focus. Honors `useReducedMotion()`.
- **Visual appearance:** `h-9 rounded-full` pill (`bg-card` unsaved, `bg-primary` saved) with clipped SVG ribbon. Popover (`w-72 rounded-xl bg-popover border-line`) displays swatch rows, checkmark for active collection, and inline `flush` `<Input>` for creating collections.
- **Props:** `collections?: SaveCollection[]` (4 defaults: Favorites, Services, Reading List, Architecture; shape `{ id, name, count, swatch }`), `defaultCollection?: string`, `defaultSaved?: boolean` (`false`), `label?: string` (`"Save"`), `savedLabel?: string` (`"Saved"`), `onSave?: (collectionId: string) => void`, `onMove?: (collectionId: string) => void`, `onRemove?: () => void`, `className?: string`.

##### SlideToConfirm

- **Import:** `@codezeniths/zenui/button/slide-to-confirm`
- **Exports:** `SlideToConfirm`; type `SlideToConfirmProps`.
- **Functionality:** Horizontal drag-to-commit track (`COMMIT_AT = 0.9`, velocity flick commit `> 900px/s` past `0.45`, rubber-band overdrag, tap nudge). Keyboard activation via Enter/click (`event.detail === 0`) smoothly glides to confirm. Async `onConfirm` keeps `confirming` spinner; rejected promise settles back. Auto-rewinds after `resetAfter` ms (`null` stays done). Announces status via `aria-live="polite"`. Honors `useReducedMotion()`.
- **Visual appearance:** `h-[52px] max-w-sm rounded-full bg-inset border-line` track, clipping `bg-primary` (or `bg-success` done) fill bar behind sliding circular `bg-card border-line` thumb holding `<ArrowRight />`, spinner, or `<Check />`.
- **Props:** `label?: string` (`"Slide to confirm action"`), `confirmingLabel?: string` (`"Confirming"`), `doneLabel?: string` (`"Confirmed"`), `onConfirm?: () => unknown`, `resetAfter?: number | null` (`2600`), `disabled?: boolean` (`false`), `className?: string`.

##### StatusButton

- **Import:** `@codezeniths/zenui/button/status-button`
- **Exports:** `StatusButton`; types `StatusButtonState`, `StatusButtonProps`.
- **Functionality:** Wraps `Button` (`data-slot="status-button"`, `data-status={internalStatus}`) embedding `StatusSpinner` from `feedback/spinner/widgets/status-spinner`. Locks interaction while `loading` or `success`; clicking retries/resets on `error`/`warning`. Auto-resets `error`/`warning` after `4000ms` by default (`success` persists unless `{ success: ms }` passed). Announces state transitions via `role="status" aria-live="polite"`. Honors `useReducedMotion()`.
- **Visual appearance:** Retains active semantic tint colors (`success-tint`, `destructive-tint`, `warning-tint`) even when disabled. Animates label text vertically with `AnimatePresence`; renders countdown ring in `StatusSpinner`.
- **Props** (extends `Omit<ButtonProps, "asChild">`; defaults `variant="primary"`, `size="md"`, `width="auto"`): `status?: "idle" | "loading" | "success" | "error" | "warning"` (`"idle"`), `spinnerVariant?: StatusSpinnerVariant` (`"morph"`), `statusText?: Partial<Record<StatusSpinnerState, string>>`, `autoResetDelay?: number | { success?: number; error?: number; warning?: number } | false`, `onReset?: () => void`, `onRetry?: () => void`.

##### TearButton

- **Import:** `@codezeniths/zenui/button/tear-button`
- **Exports:** `TearButton`; type `TearButtonProps`.
- **Functionality:** Interactive perforated ticket stub (`data-phase="idle" | "tearing" | "torn"`). Dragging downward (`dy >= 100px`) dynamically clips jagged fiber polygon edges and rotates the stub up to 32°; pressing `Enter`/`Space` on the stub tears immediately. Reveals `CODE: {couponCode}` on body. Rotation skipped under `useReducedMotion()`.
- **Visual appearance:** Two-part ticket (`h-[58px]`, `bodyWidth + stubWidth`), `border-line bg-card` with 6 circular perforation holes, rotated `<Scissors />` icon, and mono uppercase stub label. Torn state switches body text to `text-primary-ink font-mono`.
- **Props:** `label?: string` (`"SUMMER PASS • 20% OFF"`), `stubLabel?: string` (`"TEAR"`), `couponCode?: string` (`"SAVE20-DEMO"`), `bodyWidth?: number` (`240`), `stubWidth?: number` (`72`), `background?: string` (`"var(--card)"`), `textColor?: string` (`"var(--foreground-emphasis)"`), `onTear?: () => void`, `className?: string`.

##### UndoButton

- **Import:** `@codezeniths/zenui/button/undo-button`
- **Exports:** `UndoButton`; type `UndoButtonProps`.
- **Functionality:** Deferred action (`idle` → `pending` → `done`). Clicking fires `onAction` and opens timed countdown window (`setInterval` 100ms + `requestAnimationFrame` sync). Clicking `Undo` cancels and fires `onUndo`; timeout fires `onCommit` and enters `done`. Uses `role="status"` and `aria-live="polite"`. Honors `useReducedMotion()`.
- **Visual appearance:** `idle` renders outline `Button` with `<Archive />`; `pending` renders `bg-card border-line rounded-full` pill with draining circular SVG progress ring, mono countdown `{seconds}s`, and xs primary Undo button; `done` renders `bg-success-subtle border-success text-success-ink` pill with `<Check />`.
- **Props:** `label?: string` (`"Archive Project"`), `doneLabel?: string` (`"Archived"`), `duration?: number` (`4000`), `ringColor?: string` (`"var(--primary)"`), `size?: ButtonSize` (`"md"`), `onAction?: () => void`, `onCommit?: () => void`, `onUndo?: () => void`, `className?: string`.

---

### Icon

- **Import:** `@codezeniths/zenui/icon`
- **Named exports:** `Icon`, `iconVariants`
- **Types:** `IconColor`, `IconFrame`, `IconProps`, `IconSize`, `IconVariantProps`
- **Functionality:** Wrapper `<div>` applying consistent SVG sizing, semantic ink colors, and optional framing. If `title` is provided, sets `role="img"` and `aria-label={title}`; otherwise `role="presentation"` and `aria-hidden={true}`.
- **Visual appearance:** `inline-flex items-center justify-center shrink-0 select-none`. Plain sizes match glyph (`xs`: `size-3.5` → `xl`: `size-8`); framed variants (`circle`/`square`: `bg-section border-line`; `tinted`: `*-subtle` fill & 30% `color-mix` border via `icon.css`) enlarge the container (`xs`: `size-6` → `xl`: `size-14`).

| Prop    | Type                                          | Default     | Description                     |
| ------- | --------------------------------------------- | ----------- | ------------------------------- |
| `size`  | `"xs" \| "sm" \| "md" \| "lg" \| "xl"`        | `"md"`      | Glyph/frame size scale          |
| `color` | `"inherit" \| "muted" \| "base" \| ColorRole` | `"inherit"` | 20 semantic/neutral ink roles   |
| `frame` | `"plain" \| "circle" \| "square" \| "tinted"` | `"plain"`   | Optional enclosing badge frame  |
| `title` | `string`                                      | `undefined` | Accessible label (`role="img"`) |

---

### Separator

- **Import:** `@codezeniths/zenui/separator`
- **Named exports:** `Separator`, `separatorVariants`
- **Types:** `SeparatorProps`, `SeparatorVariant`, `SeparatorVariantProps`
- **Functionality:** Radix UI Separator wrapper (`horizontal` or `vertical`). When `label` or `children` is supplied on a `horizontal` separator, renders a flex wrapper with two `flex-1` rules flanking a `<span>` label (`data-slot="separator-label"`). `gradient` renders an inline SVG linearGradient using `useId()`.
- **Visual appearance:** `horizontal` (`w-full h-px`), `vertical` (`h-full w-px`). Variants: `default` (`bg-line`), `subtle` (`bg-line opacity-60`), `strong` (`bg-control`), `gradient` (fading `currentColor` SVG mask with `text-control`), `dashed` (`border-dashed border-line`).

| Prop             | Type                                                          | Default        | Description                               |
| ---------------- | ------------------------------------------------------------- | -------------- | ----------------------------------------- |
| `orientation`    | `"horizontal" \| "vertical"`                                  | `"horizontal"` | Divider axis                              |
| `decorative`     | `boolean`                                                     | `true`         | Hides from assistive tech when true       |
| `variant`        | `"default" \| "subtle" \| "strong" \| "gradient" \| "dashed"` | `"default"`    | Rule stroke style                         |
| `label`          | `ReactNode`                                                   | `undefined`    | Centered text/node (alias for `children`) |
| `labelClassName` | `string`                                                      | `undefined`    | Class override for inline label           |

---

### Typography

- **Import:** `@codezeniths/zenui/typography`
- **Named exports:** `Typography`, `DEFAULT_TAG_MAP`, `createTypography`, `Display`, `H1`, `H2`, `H3`, `H4`, `H5`, `H6`, `Lead`, `Paragraph`, `P`, `Text`, `Subtext`, `Caption`, `Fineprint`, `Code`, `Kbd`, `Blockquote`, `Label`, `typographyVariants`
- **Types:** `TextTag`, `TypographyOwnProps`, `TypographyProps`, `TypographyAlign`, `TypographyColor`, `TypographyFamily`, `TypographyTransform`, `TypographyTruncate`, `TypographyUnderline`, `TypographyVariant`, `TypographyVariantProps`, `TypographyWeight`, plus `<Element>Props` for all wrappers.
- **Functionality:** Polymorphic text primitive supporting `as` (16 semantic tags: `h1`–`h6`, `p`, `span`, `div`, `label`, `small`, `code`, `kbd`, `blockquote`, `figcaption`, `legend`) and `asChild` via Radix `Slot`. If `variant` is omitted, infers from `as` (`p` → `paragraph`, `span`/`div` → `text`). Shorthand wrappers bind default variant + tag.
- **Visual appearance:** Maps to shared scale tokens (`text-display`, `text-h1`–`text-h6`, `text-lead`, `text-p`, `text-subtext`, `text-label`, `text-caption`, `text-fineprint`, `text-kbd`), font stacks (`font-sans`, `font-serif`, `font-mono`), `code`/`kbd` inset pills (`bg-inset border-line rounded-xs`), and `blockquote` left-border italic serif rule.

| Prop        | Type                                                                                                                                                                                     | Default           | Description                       |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | --------------------------------- |
| `as`        | `TextTag`                                                                                                                                                                                | `DEFAULT_TAG_MAP` | Rendered semantic HTML tag        |
| `asChild`   | `boolean`                                                                                                                                                                                | `false`           | Merge onto child via Radix `Slot` |
| `variant`   | `"display" \| "h1"–"h6" \| "lead" \| "paragraph" \| "prose" \| "subtext" \| "label" \| "caption" \| "text" \| "fineprint" \| "code" \| "kbd" \| "data" \| "blockquote" \| "unstyled"`    | `"paragraph"`     | Scale & style preset              |
| `color`     | Neutral (`heading`, `base`, `body`, `muted`, `subtle`, `disabled`, `inverse`), 17 roles × 4 tiers (`*-ink`, `*-ink-muted`, `*-ink-subtle`, `*-foreground` + solid), `inherit`, `current` | token default     | Semantic text color               |
| `family`    | `"sans" \| "serif" \| "mono"`                                                                                                                                                            | token default     | Font stack override               |
| `weight`    | `"thin" \| "extralight" \| "light" \| "normal" \| "medium" \| "semibold" \| "bold" \| "extrabold" \| "black"`                                                                            | token default     | Font weight override              |
| `align`     | `"left" \| "center" \| "right" \| "justify"`                                                                                                                                             | `undefined`       | Text alignment                    |
| `truncate`  | `"none" \| "truncate" \| "clamp-1" \| "clamp-2" \| "clamp-3" \| "clamp-4" \| "clamp-5"`                                                                                                  | `undefined`       | Ellipsis / line clamp             |
| `transform` | `"none" \| "uppercase" \| "lowercase" \| "capitalize"`                                                                                                                                   | `undefined`       | Letter casing                     |
| `italic`    | `boolean`                                                                                                                                                                                | `undefined`       | Italic style                      |
| `underline` | `"none" \| "hover" \| "always"`                                                                                                                                                          | `undefined`       | Underline behavior                |

#### Typography Effects (5)

> All typography effects extend `TypographyOwnProps` (minus `color` where overridden) and render inside `Typography`.

##### AnimatedGradientText

- **Import:** `@codezeniths/zenui/typography/animated-gradient-text`
- **Exports:** `AnimatedGradientText`, `ANIMATED_GRADIENT_TEXT_PRESETS`, `ANIMATED_GRADIENT_TEXT_ROLE_PRESETS`, `ANIMATED_GRADIENT_TEXT_NAV_PRESETS`; types `AnimatedGradientTextPreset`, `AnimatedGradientTextProps`.
- **Functionality/Appearance:** `inline-block bg-clip-text text-transparent` with 300%+ horizontal sweeping linear gradient (`typography.css` `.zen-animate-gradient`). Stops under `prefers-reduced-motion`.
- **Props** (defaults `variant="paragraph"`, `as="span"`): `preset?: ColorRole | "twilight" | "horizon" | "breeze" | "vernal" | "orchard" | "ember" | "prism" | "spectrum"` (`"primary"`), `speed?: number` (`1`, min `0.1`), `colorFrom?: string`, `colorTo?: string`.

##### AnimatedShinyText

- **Import:** `@codezeniths/zenui/typography/animated-shiny-text`
- **Exports:** `AnimatedShinyText`, `ANIMATED_SHINY_TEXT_PRESETS`; types `AnimatedShinyTextPreset`, `AnimatedShinyTextProps`.
- **Functionality/Appearance:** Sweeps a `110deg` specular glint band clipped to text (`typography.css` `.zen-animate-shiny-text`), adapting via `light-dark()`. Stops and snaps to end under `prefers-reduced-motion`.
- **Props** (defaults `variant="paragraph"`, `as="span"`): `preset?: ColorRole` (defaults to `"primary"` when `shineColor` omitted), `shimmerWidth?: number` (`100`), `shineColor?: string` (`shimmerColor` deprecated alias), `duration?: number` (`8` s, min `0.5`).

##### AuroraText

- **Import:** `@codezeniths/zenui/typography/aurora-text`
- **Exports:** `AuroraText`, `AURORA_TEXT_PRESETS`, `AURORA_TEXT_ROLE_PRESETS`, `AURORA_TEXT_NAV_PRESETS`; types `AuroraTextPreset`, `AuroraTextProps`.
- **Functionality/Appearance:** `135deg` multi-stop aurora gradient (`background-size: 200% auto`) oscillating across text. Non-`asChild` mode preserves an `sr-only` copy while marking the animated copy `aria-hidden="true"`. Stops `.zen-animate-aurora` under `prefers-reduced-motion`.
- **Props** (defaults `variant="paragraph"`, `as="span"`): `preset?: ColorRole | NavPreset` (`"primary"`), `colors?: readonly string[]`, `speed?: number` (`1`, min `0.1`).

##### DiaTextReveal

- **Import:** `@codezeniths/zenui/typography/dia-text-reveal`
- **Exports:** `DiaTextReveal`, `DIA_TEXT_REVEAL_PRESETS`, `DIA_TEXT_REVEAL_ROLE_PRESETS`, `DIA_TEXT_REVEAL_NAV_PRESETS`; types `DiaTextRevealPreset`, `DiaTextRevealProps`.
- **Functionality/Appearance:** Framer Motion `motion.span` sweeping a 90° multicolor gradient band to reveal opaque `textColor` behind it (or cycling through `string[]` with measured ghost width transitions). Supports `useInView`, `repeat`, and `useReducedMotion()` (static `textColor`).
- **Props** (defaults `variant="paragraph"`): `text?: string | string[]` (fallback `children`), `preset?: ColorRole | NavPreset` (`"primary"`), `colors?: readonly string[]`, `textColor?: string` (`"var(--foreground-emphasis)"`), `duration?: number` (`1.5` s), `delay?: number` (`0` s), `repeat?: boolean` (`false`), `repeatDelay?: number` (`0.5` s), `startOnView?: boolean` (`true`), `once?: boolean` (`true`), `fixedWidth?: boolean` (`false`), `ref?: Ref<HTMLElement>`.

##### TextAnimate

- **Import:** `@codezeniths/zenui/typography/text-animate`
- **Exports:** `TextAnimate`; types `TextAnimateProps`, `TextAnimateType`, `TextAnimateVariant`.
- **Functionality/Appearance:** Splits string `children` by `character`, `word`, `line`, or whole `text` with staggered Framer Motion `AnimatePresence mode="popLayout"` transitions. Sets `aria-label` + `sr-only` copy when `accessible` is true. Static `Typography` under `useReducedMotion()`.
- **Props** (defaults `as="p"`, `variant="paragraph"`): `children: ReactNode` (req), `segmentClassName?: string`, `delay?: number` (`0` s), `duration?: number` (`0.3` s total stagger), `variants?: Variants`, `by?: "text" | "word" | "character" | "line"` (`"word"`), `startOnView?: boolean` (`true`), `once?: boolean` (`false`), `animation?: "fadeIn" | "blurIn" | "blurInUp" | "blurInDown" | "slideUp" | "slideDown" | "slideLeft" | "slideRight" | "scaleUp" | "scaleDown"` (`"fadeIn"`), `accessible?: boolean` (`true`), `ref?: Ref<HTMLElement>`.

#### Typography Widgets (5)

##### MarkerText

- **Import:** `@codezeniths/zenui/typography/marker-text`
- **Exports:** `MarkerText`, `Mark`, `MarkerTextDemo`; types `MarkType`, `MarkProps`, `MarkerTextProps`, `MarkerTextDemoProps`.
- **Functionality/Appearance:** Coordinates nested `<Mark>` elements via context, measures client rects in document order, and draws hand-drawn masked SVG strokes sequentially on scroll-in-view (`IntersectionObserver` threshold `0.6`) or controlled `show`. `<Mark>` renders `<mark>` (`highlight`), `<s>` (`strike`), or `<span>`. Semantic default colors: `highlight` (`--warning`), `underline` (`--primary`), `circle` (`--secondary-ink`), `box` (`--emerald`), `strike` (`--destructive`). Re-measures on resize/font load; instant draw under `prefers-reduced-motion`. `MarkerTextDemo` is an editorial specimen with replay button.
- **Props:**
  - `MarkerText`: `children: ReactNode`, `ref?: Ref<HTMLElement>`, `show?: boolean`, `gap?: number` (`140` ms), `onDrawn?: () => void`, `as?: ElementType` (`"div"`), `className?: string`.
  - `Mark`: `children: ReactNode`, `type?: "highlight" | "underline" | "circle" | "box" | "strike"` (`"highlight"`), `color?: string`, `strokeWidth?: number`, `className?: string`.
  - `MarkerTextDemo`: `className?: string`.

##### SpoilerText

- **Import:** `@codezeniths/zenui/typography/spoiler-text`
- **Exports:** `Spoiler`, `SpoilerText`; types `SpoilerProps`, `SpoilerTextProps`.
- **Functionality/Appearance:** `Spoiler` conceals inline text under an HTML5 `<canvas>` particle field (`bg-inset border-line rounded-xs`, up to 2400 drifting specks). Renders `role="button" tabIndex={0}` with `aria-label={label}` while hidden (`aria-hidden` on text). Clicking or pressing `Enter`/`Space` disperses specks via radial shockwave and reveals text (`data-revealed="true"`). Static specks & instant reveal under `prefers-reduced-motion`. `SpoilerText` is an interactive 3-message chat specimen with "Hide all" button.
- **Props:**
  - `Spoiler`: `children: ReactNode`, `ref?: Ref<HTMLSpanElement>`, `revealed?: boolean`, `defaultRevealed?: boolean` (`false`), `onRevealedChange?: (revealed: boolean) => void`, `label?: string` (`"Hidden text. Activate to reveal."`), `speckColor?: string`, `className?: string`.
  - `SpoilerText`: `className?: string`.

##### TextHoverEffect

- **Import:** `@codezeniths/zenui/typography/text-hover-effect`
- **Exports:** `TextHoverEffect`, `TEXT_HOVER_EFFECT_PRESETS`; types `TextHoverEffectPreset`, `TextHoverEffectProps`.
- **Functionality/Appearance:** Interactive outlined SVG display lettering (`viewBox="0 0 300 100"`, `text-7xl font-bold`, `--control` stroke) with `sr-only` text copy. Initial stroke draws in over 4s (`strokeDashoffset`). Pointer move moves a radial spotlight mask (`SPOTLIGHT_RADIUS = 65`) revealing a 5-stop gradient stroke. Instant stroke & zero-duration tracking under `useReducedMotion()`.
- **Props:** `text: string` (req), `duration?: number` (default instant `0`), `preset?: ColorRole` (`"primary"`), `colors?: readonly string[]`, `strokeColor?: string` (`"var(--control)"`), `family?: "sans" | "serif" | "mono"` (`"sans"`), `textTransform?: TypographyOwnProps["transform"]` _(accepted in type, unused in render)_, `ref?: Ref<HTMLDivElement>`.

##### TypingAnimation

- **Import:** `@codezeniths/zenui/typography/typing-animation`
- **Exports:** `TypingAnimation`; type `TypingAnimationProps`.
- **Functionality/Appearance:** Typewriter sequencer (`data-slot="typing-animation"`) cycling graphemes through `typing` → `pause` → `deleting` phases for single or multiple `words` with optional `loop` and `useInView` start (`amount: 0.3, once: true`). Optional `text-primary` blinking cursor (`|`, `▌`, `_`). Renders first word immediately without cursor under `useReducedMotion()`.
- **Props** (defaults `as="span"`, `variant="paragraph"`): `children?: string`, `words?: string[]`, `cursorClassName?: string`, `duration?: number` (`100` ms/char fallback), `typeSpeed?: number`, `deleteSpeed?: number` (default `typingSpeed / 2`), `delay?: number` (`0` ms), `pauseDelay?: number` (`1000` ms), `loop?: boolean` (`false`), `startOnView?: boolean` (`true`), `showCursor?: boolean` (`true`), `blinkCursor?: boolean` (`true`), `cursorStyle?: "line" | "block" | "underscore"` (`"line"`), `ref?: Ref<HTMLElement>`.

##### VideoText

- **Import:** `@codezeniths/zenui/typography/video-text`
- **Exports:** `VideoText`; type `VideoTextProps`.
- **Functionality/Appearance:** Auto-playing `<video playsInline>` masked through a dynamically generated data-URI SVG `<text>` (`viewBox="0 0 800 300"`, updates on resize). Keeps `sr-only` text copy (`aria-hidden="true"` on video). Disables `autoPlay` and pauses video under `useReducedMotion()`.
- **Props** (default `variant="display"`): `src: string` (req), `children: ReactNode` (req), `autoPlay?: boolean` (`true`), `muted?: boolean` (`true`), `loop?: boolean` (`true`), `preload?: "auto" | "metadata" | "none"` (`"auto"`), `fontSize?: string | number` (`15`, numbers scaled by `11.5px` inside SVG), `fontWeight?: string | number` (`"bold"`), `textAnchor?: string` (`"middle"`), `dominantBaseline?: string` (`"central"` — JSDoc states `"middle"`), `fontFamily?: string`.

---

## 2. Panels

Bounded containers that organize, disclose, or cycle content. **6 components · 22 effects · 1 widget.**

### Accordion

- **Import:** `@codezeniths/zenui/accordion`
- **Named exports:** `Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`, `accordionContentVariants`, `accordionItemVariants`, `accordionTriggerVariants`, `accordionVariants`
- **Types:** `AccordionContentProps`, `AccordionContextValue`, `AccordionItemProps`, `AccordionProps`, `AccordionTriggerProps`, `AccordionVariant`, `AccordionVariantProps`
- **Functionality:** Radix UI Accordion wrapper supporting `single`/`multiple` expansion, full Radix keyboard navigation (`ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter`/`Space`), and context-propagated `variant`. Smooth height/opacity disclosure animations via `accordion.css` (`accordion-down` 0.22s / `accordion-up` 0.2s cubic-bezier `(0.16, 1, 0.3, 1)`).
- **Visual appearance:** `w-full font-sans`. Variants: `default` (flush `border-b border-line`), `bordered` (`rounded-xl border-line bg-card divide-y`), `separated` (`space-y-3`, individual `rounded-xl bg-card border-line hover:border-control` items), `ghost` (`px-2` borderless). Trigger rotates trailing `<ChevronDown />` 180° when `data-state="open"`, `hover:text-primary-ink`, `focus-visible:outline-2 outline-halo`.

| Component          | Prop        | Type                                                | Default      | Description                          |
| ------------------ | ----------- | --------------------------------------------------- | ------------ | ------------------------------------ |
| `Accordion`        | `variant`   | `"default" \| "bordered" \| "separated" \| "ghost"` | `"default"`  | Extends `AccordionPrimitive.Root`    |
| `AccordionItem`    | `className` | `string`                                            | `undefined`  | Extends `AccordionPrimitive.Item`    |
| `AccordionTrigger` | `icon`      | `ReactNode`                                         | `undefined`  | Custom trailing indicator icon       |
| `AccordionTrigger` | `children`  | `ReactNode`                                         | _(required)_ | Extends `AccordionPrimitive.Trigger` |
| `AccordionContent` | `children`  | `ReactNode`                                         | _(required)_ | Extends `AccordionPrimitive.Content` |

---

### Card

- **Import:** `@codezeniths/zenui/card`
- **Named exports:** `Card`, `CardAction`, `CardContent`, `CardDescription`, `CardFooter`, `CardHeader`, `CardTitle`, `cardVariants`
- **Types:** `CardActionProps`, `CardContentProps`, `CardDescriptionOwnProps`, `CardDescriptionProps`, `CardFooterProps`, `CardHeaderProps`, `CardOwnProps`, `CardProps`, `CardTitleOwnProps`, `CardTitleProps`, `CardRadius`, `CardSize`, `CardVariant`, `CardVariantProps`
- **Functionality:** Compositional surface container with optional `asChild` (Radix `Slot`) on every slot. `CardHeader` uses `@container/card-header` CSS grid that auto-adds a 2nd column when `CardAction` is present (`card.css`). Direct `<img>` first/last children inherit top/bottom rounding and flush padding.
- **Visual appearance:** `relative isolate flex flex-col overflow-hidden text-card-foreground font-sans`, spacing controlled by `--card-spacing` (`sm`: `0.875rem`, `default`/`md`: `1.25rem`, `lg`: `1.75rem`). Variants: `default` (`bg-card border-line`), `section` (`bg-section border-line`), `inset` (`bg-card-inset border-line`), `elevated` (`bg-card border-line shadow-float`), `featured` (`bg-card shadow-float`, 40% `--primary` border), `outline` (`bg-transparent border-line`), `dashed` (`border-dashed border-line`). `interactive` adds hover highlight/border, `active:translate-y-px`, focus outline. `CardFooter` uses `bg-card-inset border-t border-line`.

| Component                                      | Prop          | Type                                                                                     | Default     | Description                      |
| ---------------------------------------------- | ------------- | ---------------------------------------------------------------------------------------- | ----------- | -------------------------------- |
| `Card`                                         | `variant`     | `"default" \| "section" \| "inset" \| "elevated" \| "featured" \| "outline" \| "dashed"` | `"default"` | Surface & border preset          |
| `Card`                                         | `size`        | `"sm" \| "default" \| "md" \| "lg"`                                                      | `"default"` | Internal `--card-spacing` scale  |
| `Card`                                         | `radius`      | `"default" \| "none" \| "sm" \| "md" \| "lg" \| "xl" \| "2xl"`                           | `"default"` | Border radius (`default` → `lg`) |
| `Card`                                         | `interactive` | `boolean`                                                                                | `false`     | Hover, active press & focus ring |
| `Card`                                         | `asChild`     | `boolean`                                                                                | `false`     | Merge via Radix `Slot`           |
| `CardHeader` / `Action` / `Content` / `Footer` | `asChild`     | `boolean`                                                                                | `false`     | Extends `div` props              |
| `CardTitle`                                    | `as`          | `"h1" \| "h2" \| "h3" \| "h4" \| "h5" \| "h6" \| "div" \| "span"`                        | `"h3"`      | Heading tag (+ `asChild`)        |
| `CardDescription`                              | `as`          | `"p" \| "span" \| "div"`                                                                 | `"p"`       | Description tag (+ `asChild`)    |

#### Card Effects (11)

> Shared tone union: `CardEffectTone = ColorRole` (17 roles), `CardEffectColor = CardEffectTone | (string & {})`.

##### AmbientGlow

- **Import:** `@codezeniths/zenui/card/ambient-glow`
- **Exports:** `AmbientGlow`, `AmbientGlowCard`; types `AmbientGlowIntensity`, `AmbientGlowOwnProps`, `AmbientGlowPreset`, `AmbientGlowProps`, `AmbientGlowSize`, `AmbientGlowSpot`, `AmbientGlowSpotPosition`, `AmbientGlowCardProps`.
- **Functionality/Appearance:** Drop-in `z-behind` glow layer (`AmbientGlow`, binds parent pointer listeners when `hoverBoost && hovered === undefined`) or wrapped `AmbientGlowCard` (`data-effect="ambient-glow"`). Heavily blurred (`blur-3xl`) colored orbs or vertical gradient cones positioned by preset or custom `spots`, boosting opacity on hover. Removes opacity transition under `useReducedMotion()`.
- **Props:**
  - `AmbientGlow`: `tone?: CardEffectColor` (`"primary"`), `secondaryTone?: CardEffectColor`, `preset?: "top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "diagonal" | "diagonal-reverse" | "podium"` (`"top-right"`), `intensity?: "whisper" | "subtle" | "soft" | "vivid"` (`"subtle"`), `size?: "sm" | "md" | "lg"` (`"md"`), `hoverBoost?: boolean` (`true`), `hovered?: boolean`, `spots?: AmbientGlowSpot[]`.
  - `AmbientGlowCard` (extends `CardProps`): `tone`, `secondaryTone`, `glowPreset` (`"top-right"`), `intensity` (`"subtle"`), `glowSize` (`"md"`), `hoverBoost` (`true`), `spots`, `glowProps?: Partial<AmbientGlowProps>`.

##### BorderBeam

- **Import:** `@codezeniths/zenui/card/border-beam`
- **Exports:** `BorderBeam`, `BorderBeamCard`; types `BorderBeamProps`, `BorderBeamCardProps`.
- **Functionality/Appearance:** Perimeter-masked traveling rim light + soft inner glow (`.zen-card-border-beam-mask` in `card.css`) animating Framer Motion `offsetDistance` along CSS `offsetPath: rect(...)`. Freezes at `initialOffset` under `useReducedMotion()`.
- **Props:**
  - `BorderBeam` (extends `HTMLAttributes<HTMLDivElement>`): `tone?: CardEffectColor` (`"primary"`), `size?: number` (`100` px), `duration?: number` (`6` s), `delay?: number` (`0` s), `colorFrom?: CardEffectColor`, `colorTo?: CardEffectColor`, `transition?: Transition`, `reverse?: boolean` (`false`), `initialOffset?: number` (`0` %), `borderWidth?: number` (`1.5` px).
  - `BorderBeamCard` (extends `CardProps`): `tone`, `beamProps?: BorderBeamProps`, direct overrides `colorFrom`, `colorTo`, `beamSize`, `duration`, `borderWidth`, `reverse`.

##### CardSpotlight

- **Import:** `@codezeniths/zenui/card/card-spotlight`
- **Exports:** `CardSpotlight`; types `CardSpotlightDensity`, `CardSpotlightMaskVariant`, `CardSpotlightOwnProps`, `CardSpotlightProps`.
- **Functionality/Appearance:** `Card` (`data-effect="card-spotlight"`) tracking pointer to reveal an animated HTML5 `<canvas>` dot/grid matrix + optional pulsing radial hover halo (`dark:mix-blend-screen`). Static canvas frame under `useReducedMotion()`.
- **Props** (extends `Omit<CardProps, "radius">`): `tone?: CardEffectColor` (`"primary"`), `maskVariant?: "radial" | "ellipse" | "conic" | "linear-beam" | "dot-grid" | "line-grid"` (`"radial"`), `density?: "sparse" | "balanced" | "dense"` (`"balanced"`), `showSpotlightGlow?: boolean` (`true`), `radius?: number` (`320` px spotlight), `cardRadius?: CardRadius` (`"default"`), `color?: string` (`"transparent"`), `animationSpeed?: number` (`2.5` — JSDoc states `4`), `revealColors?: number[][]`, `dotSize?: number` (`3`), `opacities?: number[]`.

##### CometCard

- **Import:** `@codezeniths/zenui/card/comet-card`
- **Exports:** `CometCard`; types `CometCardOwnProps`, `CometCardProps`.
- **Functionality/Appearance:** `Card` (`data-effect="comet-card"`) in a `perspective: 1200px` stage. Spring-damped pointer movement tilts (`rotateX`/`rotateY`), translates, scales up, lifts along `Z`, and sweeps radial specular glare (`dark:mix-blend-screen`). Transforms/glare disabled under `useReducedMotion()`.
- **Props** (extends `CardProps`): `tone?: CardEffectColor` (`"primary"`), `rotateDepth?: number` (`17.5` deg), `translateDepth?: number` (`20` px), `zDepth?: number` (`45` px), `scaleOnHover?: number` (`1.04`), `glareOpacity?: number` (`0.4`), `glareColor?: string`, `glareSize?: number` (`80` %), `shadowDepth?: "subtle" | "medium" | "deep" | "none"` (`"deep"`).

##### GradientHoverBorder

- **Import:** `@codezeniths/zenui/card/gradient-hover-border`
- **Exports:** `GradientHoverBorder`, `GradientHoverBorderLayer` (alias), `GradientHoverCard`, `GradientHoverBorderCard` (alias), `useGradientHoverBorder`, `useGradientHoverBorderEffect` (alias); types `GradientHoverBorderData`, `GradientHoverBorderLayerData`, `GradientHoverBorderOwnProps`, `GradientHoverBorderProps`, `GradientHoverBorderSpeed`, `GradientHoverCardProps`, `UseGradientHoverBorderOptions`.
- **Functionality/Appearance:** Hook + perimeter-masked hairline spotlight overlay (`.zen-gradient-hover-border`) + wrapped `Card` (`data-effect="gradient-hover-border"`). Tracks pointer with damped spring; clears on `pointerout`/window `blur`/tab hidden. Snaps instantly under `useReducedMotion()`.
- **Props:**
  - `GradientHoverBorder`: `data?: GradientHoverBorderLayerData`, `overlayRef`, `background`, `gradientColor?: CardEffectColor` (`"primary"`), `gradientFrom?: CardEffectColor`, `gradientTo?: CardEffectColor`, `gradientSize?: number` (`160`), `gradientOpacity?: number` (`0.55`), `speed?: "slow" | "balanced" | "fast"` (`"balanced"`), `borderWidth?: number` (`1.25`).
  - `GradientHoverCard` (extends `CardProps`): `tone` (`"primary"`), `gradientColor`, `gradientFrom`, `gradientTo`, `gradientSize` (`160`), `gradientOpacity` (`0.55`), `speed` (`"balanced"`), `borderWidth` (`1.25`), `restingBorderColor?: string`, `borderProps?: Partial<GradientHoverBorderProps>`.

##### GradientWash

- **Import:** `@codezeniths/zenui/card/gradient-wash`
- **Exports:** `GradientWash`, `GradientWashCard`; types `GradientWashDirection`, `GradientWashIntensity`, `GradientWashOwnProps`, `GradientWashProps`, `GradientWashTrigger`, `GradientWashCardProps`.
- **Functionality/Appearance:** Drop-in `z-behind` OKLab `color-mix` linear or radial translucent surface wash across 12 directions (`right`, `left`, `bottom`, `top`, diagonals, `radial-tr`/`tl`/`br`/`center`). Removes opacity transition under `useReducedMotion()`.
- **Props:** `tone?: CardEffectColor` (`"primary"`), `secondaryTone?: CardEffectColor`, `trigger?: "hover" | "always" | "hover-boost"` (`"hover"`), `direction?: GradientWashDirection` (`"right"`), `intensity?: "whisper" | "subtle" | "soft" | "vivid"` (`"subtle"`), `hovered?: boolean` (+ `washProps` on `GradientWashCard`).

##### Interactive3DCard

- **Import:** `@codezeniths/zenui/card/interactive-3d-card`
- **Exports:** `Interactive3DCard`, `Interactive3DWrapperLayer`; types `Interactive3DCardOwnProps`, `Interactive3DCardProps`, `Interactive3DLayerData`, `Interactive3DWrapperLayerProps`.
- **Functionality/Appearance:** Static-stage `perspective: 1000px` tilt card (`data-effect="interactive-3d-card"`) with spring-smoothed `rotateX`/`rotateY` and a `420px` circular tone-tinted specular glare (`dark:mix-blend-screen`). Disabled under `useReducedMotion()`.
- **Props** (extends `CardProps`): `tone?: CardEffectColor` (`"indigo"`), `rotateDepth?: number` (`15` deg), `glareOpacity?: number` (`0.16`), `glareColor?: string`.

##### LiquidGlassCard

- **Import:** `@codezeniths/zenui/card/liquid-glass`
- **Exports:** `LiquidGlassCard` (named & default); type `LiquidGlassCardProps`.
- **Functionality/Appearance:** WebGL fragment-shader optical glass `Card` (`data-effect="liquid-glass"`, `data-webgl="true" | "false"`). Computes rounded-box SDF bevel normals, Snell's-law refraction, R/G/B chromatic dispersion, Schlick Fresnel rims, damped-spring specular light tracking, 3D tilt, and click-induced radial ripples. Auto-syncs with `.dark`/`data-theme` changes via `MutationObserver` and resizes via `ResizeObserver`. Gracefully degrades to CSS frosted glass if WebGL is unavailable. Single static frame under `useReducedMotion()`.
- **Props** (extends `CardProps`): `tone?: CardEffectTone` (`"primary"`), `ior?: number` (`1.48`, range `1.1–2.0`), `bevelWidth?: number` (`18` px, range `8–56`), `dispersion?: number` (`0.35`, range `0–1`), `frost?: number` (`0.18`, range `0–1`), `tint?: number` (`0.08`, range `0–0.45`), `cornerRadius?: number` (`20` px), `tilt?: boolean` (`true`), `maxTilt?: number` (`6` deg).

##### MagicCard

- **Import:** `@codezeniths/zenui/card/magic-card`
- **Exports:** `MagicCard`; types `MagicCardGradientProps`, `MagicCardOrbProps`, `MagicCardProps`.
- **Functionality/Appearance:** `Card` (`data-effect="magic-card"`) with discriminated union `mode`: `"gradient"` (cursor-following spotlight + excluded `1.5px` border glow) or `"orb"` (spring-damped drifting glowing orb, `dark:mix-blend-screen`). Resets on `pointerout`/window `blur`/tab hidden; snaps under `useReducedMotion()`.
- **Props** (extends `Omit<CardProps, "mode">`): Shared: `tone?: CardEffectColor` (`"primary"`), `gradientSize?: number` (`260`), `gradientFrom?: CardEffectColor`, `gradientTo?: CardEffectColor`, `borderColor?: string` (`"var(--line)"`). `mode="gradient"` (default): `gradientColor?: string`, `gradientOpacity?: number` (`0.8`). `mode="orb"`: `glowFrom?: CardEffectColor`, `glowTo?: CardEffectColor`, `glowAngle?: number`, `glowSize?: number` (`280`), `glowBlur?: number` (`52`), `glowOpacity?: number` (`0.6`).

##### PerspectiveCard

- **Import:** `@codezeniths/zenui/card/perspective-card`
- **Exports:** `CardContainer`, `PerspectiveCard` (alias), `CardBody`, `CardItem`, `PerspectiveCardHeader`, `PerspectiveCardTitle`, `PerspectiveCardDescription`, `PerspectiveCardContent`, `PerspectiveCardFooter`, `PerspectiveCardAction`, `useMouseEnter`; types `CardBodyProps`, `CardContainerProps`, `CardItemProps`, `MouseEnterContextType`, `PerspectiveCard*Props`.
- **Functionality/Appearance:** Direct-DOM `perspective: 1000px` `preserve-3d` stage tilting `CardBody` on mouse move and sharing hover state via context so child `CardItem` layers float along X/Y/Z axes. Pre-tuned `translateZ` slots: `Footer` (25), `Header` (30), `Content` (40), `Action` (45), `Title` (50), `Description` (60). Disabled under `useReducedMotion()`.
- **Props:**
  - `CardContainer` / `PerspectiveCard`: `asChild?: boolean` (`false`), `containerClassName?: string`.
  - `CardBody`: `variant?: CardVariant` (`"default"`), `size?: CardSize` (`"default"`), `radius?: CardRadius` (`"default"`).
  - `CardItem`: `as?: ElementType` (`"div"`), `asChild?: boolean` (`false`), `translateX`/`translateY`/`translateZ`/`rotateX`/`rotateY`/`rotateZ`: `number | string` (`0`).

##### ShineBorder

- **Import:** `@codezeniths/zenui/card/shine-border`
- **Exports:** `ShineBorder`, `ShineBorderCard`; types `ShineBorderProps`, `ShineBorderCardProps`.
- **Functionality/Appearance:** Dual-mask exclude perimeter stroke (`.zen-shine-border`) cycling an elliptical radial gradient (`tone` + `secondary` + `indigo` by default) at `350%` background size via CSS keyframes. Automatically suppressed under `prefers-reduced-motion` (`card.css`).
- **Props:**
  - `ShineBorder`: `tone?: CardEffectColor` (`"primary"`), `borderWidth?: number` (`1.5`), `duration?: number` (`14` s), `shineColor?: CardEffectColor | CardEffectColor[]`, `backgroundSizePercent?: number` (`350`).
  - `ShineBorderCard` (extends `CardProps`): `tone`, `shineProps?: ShineBorderProps`, direct overrides `shineColor`, `duration`, `borderWidth`.

#### Card Widget (1)

##### CardFlip

- **Import:** `@codezeniths/zenui/card/card-flip`
- **Exports:** `CardFlip`, `FlickCard` (alias); type `CardFlipProps`.
- **Functionality:** Interactive 3D physics two-sided card (`role="button"`, `aria-roledescription="flip card"`, `aria-pressed={isFlipped}`, `sr-only` hint via `aria-describedby`). Supports click (flips toward clicked half), drag/flick inertia (velocity projection, max 6 half-turns), mouse hover pre-tilt, and `Enter`/`Space` toggling. Ignores drags starting inside `button, a, input, select, textarea, [data-no-flip]`. Manages `aria-hidden` on hidden face. Snaps instantly under `prefers-reduced-motion`.
- **Visual appearance:** `h-96 w-72 rounded-2xl`, 7 stacked thickness slices (`6px` depth) between front/back faces (`bg-card border-line`), dynamic floor shadow, and gyroscopic light shading during rotation.
- **Props:** `front?: ReactNode`, `back?: ReactNode`, `flipped?: boolean`, `defaultFlipped?: boolean` (`false`), `onFlippedChange?: (flipped: boolean) => void`, `axis?: "x" | "y"` (`"y"`), `label?: string` (`"Interactive flip card"`), `className?: string`, `faceClassName?: string`, `ref?: Ref<HTMLDivElement>`.

---

### Carousel

- **Import:** `@codezeniths/zenui/carousel`
- **Named exports:** `Carousel`, `CarouselAutoplayToggle`, `CarouselContent`, `CarouselDots`, `CarouselItem`, `CarouselNext`, `CarouselPrevious`, `CarouselProgress`, `CarouselThumb`, `CarouselThumbs`, `useCarousel`, `carouselItemVariants`, `carouselNavButtonVariants`, `carouselProgressIndicatorVariants`, `carouselProgressRootVariants`, `carouselTrackVariants`, `carouselVariants`, `carouselViewportVariants`
- **Types:** `CarouselAutoplayToggleProps`, `CarouselContentProps`, `CarouselContextValue`, `CarouselDotsProps`, `CarouselDotsVariant`, `CarouselItemProps`, `CarouselNavPlacement`, `CarouselNextProps`, `CarouselOrientation`, `CarouselOwnProps`, `CarouselPreviousProps`, `CarouselProgressColor`, `CarouselProgressMode`, `CarouselProgressProps`, `CarouselProgressSize`, `CarouselProps`, `CarouselThumbProps`, `CarouselThumbsProps`, `EmblaViewportRefType`, plus `*VariantsProps`.
- **Functionality:** Embla Carousel v8 wrapper (`role="region"`, `aria-roledescription="carousel"`, `tabIndex={0}`). ArrowLeft/Right (horizontal) or ArrowUp/Down (vertical) navigate slides (skipped inside editable inputs). Tracks `autoplay`/`autoScroll` plugins automatically for `CarouselAutoplayToggle`. Slides carry `role="group" aria-roledescription="slide"`; dots/thumbs use `role="tablist"`/`role="tab"`; progress uses `role="progressbar"`. `carousel.css` disables 3D perspective/transforms under `prefers-reduced-motion`.
- **Visual appearance:** Responsive viewport/track with `-ml-4`/`pl-4` (horizontal) or `-mt-4`/`pt-4` (vertical) gutters. Nav buttons support `outside`, `inside` (`shadow-float`), or `inline` placement. Dots support `bullets` (expanding `bg-primary` pill), `bars`, or `fraction` (`1 / N` badge). Progress bar (`sm`/`md`/`lg`) supports 18 colors and optional label. Thumbs highlight active item with `border-primary ring-halo scale-105`.

| Component                 | Prop                | Type                                                                                                                                               | Default              | Description                                      |
| ------------------------- | ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------ |
| `Carousel`                | `opts`              | `EmblaOptionsType`                                                                                                                                 | `undefined`          | Embla configuration options                      |
| `Carousel`                | `plugins`           | `EmblaPluginType[]`                                                                                                                                | `undefined`          | Embla plugins (e.g., Autoplay)                   |
| `Carousel`                | `orientation`       | `"horizontal" \| "vertical"`                                                                                                                       | `"horizontal"`       | Scroll axis                                      |
| `Carousel`                | `effect`            | `"none" \| "marquee" \| "fade" \| "opacity" \| "scale" \| "parallax" \| "coverflow" \| "interactive-3d" \| "cube" \| "flip" \| "cards" \| "wheel"` | `"none"`             | Active carousel effect slot                      |
| `Carousel`                | `setApi`            | `(api: EmblaCarouselType \| undefined) => void`                                                                                                    | `undefined`          | Receives Embla API instance                      |
| `CarouselContent`         | `viewportClassName` | `string`                                                                                                                                           | `undefined`          | Viewport class override (+ `asChild`, `effect`)  |
| `CarouselItem`            | `asChild`           | `boolean`                                                                                                                                          | `false`              | Radix `Slot` (+ `effect`)                        |
| `CarouselPrevious`/`Next` | `placement`         | `"outside" \| "inside" \| "inline"`                                                                                                                | `"outside"`          | Button position (+ `variant`, `size`, `asChild`) |
| `CarouselDots`            | `variant`           | `"bullets" \| "fraction" \| "bars"`                                                                                                                | `"bullets"`          | Indicator style (+ `renderDot`)                  |
| `CarouselProgress`        | `color`             | `ColorRole \| "neutral"`                                                                                                                           | `"primary"`          | 18 progress bar colors                           |
| `CarouselProgress`        | `mode`              | `"continuous" \| "steps"`                                                                                                                          | `"steps"`            | Continuous scroll or discrete step fill          |
| `CarouselProgress`        | `size`              | `"sm" \| "md" \| "lg"`                                                                                                                             | `"md"`               | Bar thickness (+ `showLabel`)                    |
| `CarouselAutoplayToggle`  | `variant`/`size`    | `ButtonProps`                                                                                                                                      | `"outline"` / `"sm"` | Pause/play button (+ `asChild`)                  |
| `CarouselThumb`           | `index`             | `number`                                                                                                                                           | _(required)_         | Target slide index (+ `active`, `asChild`)       |

#### Carousel Effects (11)

> All 11 wrap `<Carousel>`, honor `useReducedMotion()` (falling back to `effect="none"`, `duration: 0`, removing plugin/3D perspective), and inherit all `CarouselProps`.

| Effect (`@codezeniths/zenui/carousel/<slug>`) | Export                  | Effect & Visuals                                                                                      | Own Props (`type`, default)                                                                                                                                                                                                                                                                                                                                                                                      |
| --------------------------------------------- | ----------------------- | ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `cards-carousel`                              | `CardsCarousel`         | Stacked deck behind active card; past slides tilt/fade out. `loop: false, align: "start"`.            | `stackOffset?: number` (`12` px), `scaleStep?: number` (`0.05`), `maxVisible?: number` (`4`)                                                                                                                                                                                                                                                                                                                     |
| `coverflow-carousel`                          | `CoverflowCarousel`     | 3D perspective angle rotation, Z recession & dimming on side slides. `loop: true, align: "center"`.   | `rotate?: number` (`50` deg), `stretch?: number` (`0` px), `depth?: number` (`100` px), `modifier?: number` (`1`), `scale?: number` (`0.85`), `brightness?: number` (`0.65`)                                                                                                                                                                                                                                     |
| `cube-carousel`                               | `CubeCarousel`          | 3D rotating cube faces (`rotateY(90deg)`) with ambient floor shadow & shading. `loop: true`.          | `shadow?: boolean` (`true`), `brightnessModifier?: number` (`0.7`)                                                                                                                                                                                                                                                                                                                                               |
| `fade-carousel`                               | `FadeCarousel`          | Stack-pinned opacity cross-fade. `loop: true, duration: 30`.                                          | _(inherits `CarouselProps` only)_                                                                                                                                                                                                                                                                                                                                                                                |
| `flip-carousel`                               | `FlipCarousel`          | 180° card flip with backface culling, 3D arc lift, specular glare sheen & floor shadow. `loop: true`. | `axis?: "x" \| "y"` (`"y"`), `glare?: boolean` (`true`), `maxGlare?: number` (`0.5`), `lift?: number` (`40` px), `shadow?: boolean` (`true`)                                                                                                                                                                                                                                                                     |
| `interactive-3d-carousel`                     | `Interactive3DCarousel` | Auto-adaptive 3D perspective deck with non-linear peek displacement & depth scaling. `loop: true`.    | `depth?: number` (`250` px), `maxRotation?: number` (`14` deg), `scale?: number` (`0.86`), `opacity?: number` (`0.5`), `edgeClearance?: number` (`16` px), `peekPercent?: number` (`55`)                                                                                                                                                                                                                         |
| `marquee-carousel`                            | `MarqueeCarousel`       | Continuous stream with C1-smooth momentum deceleration on hover/focus. `loop: true, dragFree: true`.  | `speed?: number` (`1.5`), `direction?: "forward" \| "backward"` (`"forward"`), `playOnInit?: boolean` (`true`), `stopOnInteraction?: boolean` (`false`), `stopOnHover?: boolean` (`true`), `hoverStopDuration?: number` (`10000`), `hoverResumeDuration?: number` (`1200`), `stopOnFocusIn?: boolean` (`true`), `startDelay?: number` (`1000`), `rootNode?: ((el: HTMLElement) => HTMLElement) \| null` (`null`) |
| `opacity-carousel`                            | `OpacityCarousel`       | Focal opacity fade for peripheral slides relative to viewport center. `loop: true, duration: 30`.     | `minOpacity?: number` (`0.2`), `tweenFactor?: number` (`0.84`), `curve?: "liquid" \| "linear"` (`"liquid"`)                                                                                                                                                                                                                                                                                                      |
| `parallax-carousel`                           | `ParallaxCarousel`      | Multi-layer parallax panning `[data-parallax-layer]` & `[data-global-parallax]`. `dragFree: true`.    | `parallaxFactor?: number` (`0.2`), `selector?: string` (`"[data-parallax-layer]"`)                                                                                                                                                                                                                                                                                                                               |
| `scale-carousel`                              | `ScaleCarousel`         | Center-focused scaling & fading of peripheral slides. `loop: true, align: "center"`.                  | `minScale?: number` (`0.84` — plugin default `0.75`), `minOpacity?: number` (`0.6`)                                                                                                                                                                                                                                                                                                                              |
| `wheel-carousel`                              | `WheelCarousel`         | 3D cylindrical drum with mouse vertical tilt, rear hemisphere culling & shading. `dragFree: true`.    | `radius?: number` (`280` px), `tiltSensitivity?: number` (`4` deg), `perspective?: number` (`1500` px), `cullBackfaces?: boolean` (`true`), `depthShading?: boolean` (`true`)                                                                                                                                                                                                                                    |

---

### Collapsible

- **Import:** `@codezeniths/zenui/collapsible`
- **Named exports:** `Collapsible`, `CollapsibleContent`, `CollapsibleTrigger`
- **Types:** `CollapsibleContentProps`, `CollapsibleProps`, `CollapsibleTriggerProps`
- **Functionality:** Thin Radix UI Collapsible wrapper for single-panel disclosure (`open`, `defaultOpen`, `onOpenChange`, `disabled`). Animated via `collapsible.css` (`collapsible-down` 0.22s / `collapsible-up` 0.2s) with margin-leak guard when closed and automatic rotation rules for `[data-slot="collapsible-chevron"]` (90°) and `[data-slot="collapsible-chevron-down"]` (180°).
- **Visual appearance:** Unstyled `w-full` root; trigger has `focus-visible:outline-2 outline-halo cursor-pointer select-none disabled:opacity-50`; content uses `overflow-hidden`.
- **Props:** Direct passthrough of `CollapsiblePrimitive.Root`, `.Trigger` (`asChild` defaults `false`), and `.Content` props + `className?: string`.

---

### StackPanel

- **Import:** `@codezeniths/zenui/stack-panel`
- **Named exports:** `StackPanel`, `StackPanelHeader`, `StackPanelPage`, `StackPanelRow`, `useStackPanel`, `stackPanelRowVariants`, `stackPanelVariants`
- **Types:** `StackPanelHeaderProps`, `StackPanelPageProps`, `StackPanelProps`, `StackPanelRowProps`
- **Functionality:** Stateful multi-page drill-down navigation panel managing a `history: string[]` stack via React context (`pushPage`, `popPage`). Controlled via `activePage` or uncontrolled from `initialPage`. `StackPanelPage` mounts only when `activePage === id`. `StackPanelHeader` renders a back button (`aria-label="Back"`) when `history.length > 1`. `StackPanelRow` runs `onClick` and pushes `to` page if provided.
- **Visual appearance:** `rounded-xl border-line bg-card text-card-foreground overflow-hidden font-sans`. Header uses `bg-inset border-b border-line p-3`. Rows are full-width `border-b border-line last:border-b-0 px-4 py-3 hover:bg-highlight` with label, muted `detail`, `trailing` slot, and `<ChevronRight />` when `to` is set.

| Component          | Prop           | Type                       | Default      | Description                      |
| ------------------ | -------------- | -------------------------- | ------------ | -------------------------------- |
| `StackPanel`       | `initialPage`  | `string`                   | `"root"`     | Starting page id (uncontrolled)  |
| `StackPanel`       | `activePage`   | `string`                   | `undefined`  | Controlled active page id        |
| `StackPanel`       | `onPageChange` | `(pageId: string) => void` | `undefined`  | Fires on push/pop                |
| `StackPanelPage`   | `id`           | `string`                   | _(required)_ | Page identifier                  |
| `StackPanelHeader` | `title`        | `string`                   | _(required)_ | Header text (+ `onBack`)         |
| `StackPanelRow`    | `label`        | `string`                   | _(required)_ | Primary row text                 |
| `StackPanelRow`    | `detail`       | `string`                   | `undefined`  | Secondary muted caption          |
| `StackPanelRow`    | `to`           | `string`                   | `undefined`  | Target page id to push           |
| `StackPanelRow`    | `trailing`     | `ReactNode`                | `undefined`  | Right-aligned slot (+ `onClick`) |

---

### Table

- **Import:** `@codezeniths/zenui/table`
- **Named exports:** `Table`, `TableBody`, `TableCaption`, `TableCell`, `TableContainer`, `TableFooter`, `TableHead`, `TableHeader`, `TableRow`, `tableRowVariants`, `tableVariants`
- **Types:** `TableBodyProps`, `TableCaptionProps`, `TableCellProps`, `TableContainerProps`, `TableFooterProps`, `TableHeaderProps`, `TableHeadProps`, `TableProps`, `TableRowProps`, `TableRowVariantProps`, `TableVariantProps`
- **Functionality:** Semantic HTML table subcomponents (`<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`, `<caption>`). `Table` auto-wraps inside `TableContainer` (`overflow-x-auto`) when `wrapContainer={true}`. `TableRow` maps `selected` to `data-state="selected"`.
- **Visual appearance:** Container: `rounded-lg border border-line bg-card text-card-foreground overflow-x-auto`. Variants: `default`, `striped` (`even:bg-inset`), `bordered` (`border-line` on all cells), `borderless`. Density: `default` (`py-3 px-4 text-sm`), `dense` (`py-1.5 px-2.5 text-xs`), `spacious` (`py-4 px-6 text-base`). Header: `bg-inset border-b border-line`; Footer: `bg-section border-t border-line`; Row: `hover:bg-highlight` when `interactive`, `bg-primary-subtle text-primary-ink` when selected; Caption: `text-foreground-subtle text-xs italic`. Checkbox cells auto-drop right padding (`[&:has([role=checkbox])]:pr-0`).

| Component     | Prop                 | Type                                                          | Default     | Description                               |
| ------------- | -------------------- | ------------------------------------------------------------- | ----------- | ----------------------------------------- |
| `Table`       | `variant`            | `"default" \| "striped" \| "bordered" \| "borderless"`        | `"default"` | Border & zebra-striping treatment         |
| `Table`       | `density`            | `"default" \| "dense" \| "spacious"`                          | `"default"` | Cell padding and text scale               |
| `Table`       | `wrapContainer`      | `boolean`                                                     | `true`      | Auto-wrap in `TableContainer`             |
| `Table`       | `containerClassName` | `string`                                                      | `undefined` | Class for wrapper container               |
| `Table`       | `containerProps`     | `ComponentProps<"div">`                                       | `undefined` | Props forwarded to `TableContainer`       |
| `TableRow`    | `interactive`        | `boolean`                                                     | `true`      | Enables hover highlight                   |
| `TableRow`    | `selected`           | `boolean`                                                     | `undefined` | Sets `data-state="selected"` tint         |
| Subcomponents | _(native)_           | `div` / `thead` / `tbody` / `tfoot` / `th` / `td` / `caption` | —           | Standard HTML element props + `className` |

---

## 3. Fields

Entering values and the wrappers, labels, and schema bindings that accompany them. **12 components · 0 effects · 0 widgets.**

### Field

- **Import:** `@codezeniths/zenui/field`
- **Named exports:** `Field`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLabel`, `FieldRequiredIndicator`, `FloatingField`, `useFieldContext`
- **Types:** `FieldContextValue`, `FieldDescriptionProps`, `FieldErrorProps`, `FieldGroupProps`, `FieldLabelProps`, `FieldOrientation`, `FieldProps`, `FieldRequiredIndicatorProps`, `FloatingFieldProps`
- **Functionality:** Context-linked form field wrapper generating stable `id`, `descriptionId`, and `errorId` via `useId()`. `Field` renders `role="group"` with `data-orientation`/`data-invalid`; `FieldLabel` binds `htmlFor` to `ctx.id` and appends `FieldRequiredIndicator` (`*`) when `ctx.isRequired`; `FieldDescription` attaches `ctx.descriptionId`; `FieldError` renders `role="alert"` with `AlertCircle` icon and normalizes `children` or `errors` (strings or `{ message?: string }`), returning `null` if empty; `FloatingField` wraps the shared `FloatingLabelShell`.
- **Visual appearance:** Vertical (`flex-col gap-1.5`) or horizontal (`flex-row items-center justify-between`). Label uses `text-foreground text-xs font-medium` (destructive when invalid); description uses `text-foreground-muted text-xs leading-relaxed`; error uses `text-destructive-ink text-xs font-medium`; required asterisk uses `text-destructive-ink font-mono`; `FieldGroup` is `flex-col gap-4`.

| Component                | Prop                                                    | Type                                                 | Default             | Description                                        |
| ------------------------ | ------------------------------------------------------- | ---------------------------------------------------- | ------------------- | -------------------------------------------------- |
| `Field`                  | `id`                                                    | `string`                                             | auto `useId()`      | Shared base ID for label/description/error         |
| `Field`                  | `orientation`                                           | `"vertical" \| "horizontal"`                         | `"vertical"`        | Layout axis                                        |
| `Field`                  | `required`                                              | `boolean`                                            | `false`             | Appends required indicator on `FieldLabel`         |
| `Field`                  | `isInvalid`                                             | `boolean`                                            | `false`             | Marks invalid styling & `data-invalid`             |
| `FieldLabel`             | `htmlFor`                                               | `string`                                             | `ctx.id`            | Associated control ID                              |
| `FieldDescription`       | `id`                                                    | `string`                                             | `ctx.descriptionId` | Description ID (`<p>`)                             |
| `FieldError`             | `errors`                                                | `Array<{ message?: string } \| undefined \| string>` | `undefined`         | Error messages (`role="alert"`)                    |
| `FieldRequiredIndicator` | `children`                                              | `ReactNode`                                          | `"*"`               | Indicator glyph                                    |
| `FloatingField`          | `label`                                                 | `ReactNode`                                          | _(required)_        | Floating notch label                               |
| `FloatingField`          | `float`                                                 | `"auto" \| "always"`                                 | `"auto"`            | Lift on focus/value/autofill or always stay lifted |
| `FloatingField`          | `htmlFor` / `required` / `isInvalid` / `labelClassName` | `string \| boolean`                                  | from context        | Overrides inherited field context                  |

---

### Form

- **Import:** `@codezeniths/zenui/form`
- **Named exports:** `Form`, `FormContext`, `FormFieldContext`, `useFormContext`, `useFormField`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormError`, `FormAlert`, `FormSubmit`, `FormReset`, `FormRow`, `FormGrid`, `FormSection`, `FormActions`, `defineForm`; bound controls: `FormInput`, `FormPassword`, `FormTextarea`, `FormSelect`, `FormCheckbox`, `FormSwitch`, `FormRadioGroup`, `FormDatePicker`, `FormPhone`, `FormOtp`, `FormUpload`, `FormLocation`, `FormSearch`, `FormSignaturePad`.
- **Types:** Matching `*Props`, `*ContextValue`, `FormBound*Props`, `FormSelectOption`, `FormRadioOption`, `DefineFormOptions`.
- **Functionality:** React Hook Form integration (`FormProvider` + `FormContext`). `Form` renders `<form noValidate>` calling `form.handleSubmit`, triggers `toast.success`/`toast.error` lifecycle hooks (rethrows submit errors after error toast). `FormField` wraps RHF `Controller`. `FormControl` uses Radix `Slot` (`asChild = true`) to inject `id`, `aria-describedby`, `aria-invalid`, and `data-invalid`. `FormError` renders `role="alert" aria-live="polite"`. `FormAlert` reads `formState.errors.root.message`. `FormSubmit` wires `isLoading`/`disabled` to `formState.isSubmitting`; `FormReset` calls `form.reset()`. `defineForm` binds a Zod schema via `zodResolver` returning `{ Form, useForm, schema }` with default `mode: "onTouched"`. `FormPassword` adds a show/hide eye toggle button (`tabIndex={-1}`).
- **Visual appearance:** `Form`: `w-full space-y-5`; `FormItem`: `space-y-1.5`; `FormRow`: `flex-col sm:flex-row gap-4`; `FormGrid`: responsive columns (`1|2|3|4|5|6|12`); `FormSection`: `border-b border-line py-3 last:border-b-0 space-y-4`; `FormActions`: `flex flex-wrap gap-3 pt-4`; `FormSwitch`: bordered inset card row (`border-line bg-inset rounded-xl p-3.5`).

| Component / Helper | Key Props (Type, Default)                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Form<T>`          | `form: UseFormReturn<T>` (req), `onSubmit?`, `onError?`, `toastOnSuccess?: string \| ((data) => string \| void) \| boolean`, `toastOnError?: boolean \| ((err) => string \| void)` (`true`)                                                                                                                                                                                                                          |
| `FormField<T, N>`  | `name: N` (req), `control?`, `defaultValue?`, `shouldUnregister?`, `render?`, `children?`                                                                                                                                                                                                                                                                                                                            |
| `FormControl`      | `asChild?: boolean` (`true`) — injects a11y & invalid props via Radix `Slot`                                                                                                                                                                                                                                                                                                                                         |
| `FormAlert`        | Extends `AlertProps` (`variant="tint"`, `color="destructive"`), `showRootErrorOnly?: boolean` (`true`)                                                                                                                                                                                                                                                                                                               |
| `FormSubmit`       | Extends `ButtonProps` (`variant="primary"`, `type="submit"`), `loadingText?`, `autoDisable?: boolean` (`true`)                                                                                                                                                                                                                                                                                                       |
| `FormReset`        | Extends `ButtonProps` (`type="button"`, `variant="ghost"`, `children="Reset"`)                                                                                                                                                                                                                                                                                                                                       |
| `FormGrid`         | `cols?: 1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 12` (`2`)                                                                                                                                                                                                                                                                                                                                                                      |
| `FormSection`      | `title?: ReactNode`, `description?: ReactNode`                                                                                                                                                                                                                                                                                                                                                                       |
| `FormActions`      | `align?: "left" \| "center" \| "right" \| "between"` (`"right"`)                                                                                                                                                                                                                                                                                                                                                     |
| `defineForm`       | `schema: TSchema` (req), `defaultValues?`, `mode?: keyof ValidationMode` (`"onTouched"`)                                                                                                                                                                                                                                                                                                                             |
| Bound controls     | All take `name` (req), `label?`, `description?`, `required?`, `containerClassName?` + underlying component props (`FormInput`/`FormTextarea`: `isFloating?`; `FormPassword`: `showToggle?=true`; `FormSelect`: `options`, `placeholder`; `FormCheckbox`: `variant?`; `FormRadioGroup`: `options`, `variant?`, `orientation?`; `FormLocation`: `valueMode?: "label" \| "object"`; `FormSignaturePad`: `canvasLabel?`) |

---

### Input

- **Import:** `@codezeniths/zenui/input`
- **Named exports:** `Input`, `FloatingLabelInput`, `inputVariants`
- **Types:** `FloatingLabelInputProps`, `InputProps`, `InputVariantProps`
- **Functionality:** Single-line native `<input>` with React 19 `ref` forwarding and `isError`/`aria-invalid` normalization. `FloatingLabelInput` composes `Input` inside `FloatingLabelShell` with auto-generated `id` (`useId()`).
- **Visual appearance:** `default` (`border-control bg-field`, focus ring `halo`), `filled` (`bg-inset` bottom border), `underlined` (`border-b-2 border-control bg-transparent rounded-none px-0`), `flush` (borderless transparent). Shapes: `rounded` (`rounded-md`), `pill` (`rounded-full px-5`), `square` (`rounded-none`). Heights: `sm` (`h-8`), `md` (`h-10`), `lg` (`h-12`). Error turns border/ring/text/placeholder destructive; disabled uses `bg-inset opacity-50 text-foreground-faint`.

| Component            | Prop      | Type                                               | Default      | Description                                                                 |
| -------------------- | --------- | -------------------------------------------------- | ------------ | --------------------------------------------------------------------------- |
| `Input`              | `type`    | `string`                                           | `"text"`     | Native input type                                                           |
| `Input`              | `variant` | `"default" \| "filled" \| "underlined" \| "flush"` | `"default"`  | Surface & border style                                                      |
| `Input`              | `shape`   | `"rounded" \| "pill" \| "square"`                  | `"rounded"`  | Corner radius                                                               |
| `Input`              | `size`    | `"sm" \| "md" \| "lg"`                             | `"md"`       | Control height                                                              |
| `Input`              | `isError` | `boolean`                                          | `false`      | Sets `aria-invalid="true"` & error tone                                     |
| `FloatingLabelInput` | `label`   | `ReactNode`                                        | _(required)_ | Floating notch label (+ `required`, `containerClassName`, `labelClassName`) |

---

### InputGroup

- **Import:** `@codezeniths/zenui/input-group`
- **Named exports:** `InputGroup`, `InputGroupAddon`, `InputGroupClearButton`, `InputGroupControl`, `InputGroupPrefix`, `InputGroupSuffix`, `inputGroupAddonVariants`, `inputGroupVariants`
- **Types:** `InputGroupAddonProps`, `InputGroupAddonVariantProps`, `InputGroupClearProps`, `InputGroupPrefixProps`, `InputGroupProps`, `InputGroupSuffixProps`, `InputGroupVariantProps`
- **Functionality:** Composable `role="group"` container pairing `InputGroupControl` (flush `Input`) with inline icons (`Prefix`/`Suffix`), bordered side labels (`Addon`), and a clear button (`aria-label="Clear input value"`, `tabIndex={-1}`). Without `onClear`, the clear button locates its sibling `<input>`, clears it, dispatches `input` & `change` events, and refocuses it. Propagates error state automatically.
- **Visual appearance:** `border-line bg-field` flex row (`overflow-hidden`, `focus-within:border-control focus-within:ring-1 focus-within:ring-halo`, `has-disabled:opacity-50`). Heights: `sm` (`h-8`), `md` (`h-10`), `lg` (`h-12`). Shapes: `rounded`, `pill` (`rounded-full px-1`), `square`. Addons use `bg-section text-caption text-section-foreground-muted` with divider border.

| Component               | Prop      | Type                              | Default           | Description                                |
| ----------------------- | --------- | --------------------------------- | ----------------- | ------------------------------------------ |
| `InputGroup`            | `size`    | `"sm" \| "md" \| "lg"`            | `"md"`            | Container height                           |
| `InputGroup`            | `shape`   | `"rounded" \| "pill" \| "square"` | `"rounded"`       | Corner radius                              |
| `InputGroup`            | `isError` | `boolean`                         | `false`           | Destructive border/ring state              |
| `InputGroupAddon`       | `align`   | `"start" \| "end"`                | `"start"`         | Placement (`order-first` / `order-last`)   |
| `InputGroupClearButton` | `onClear` | `() => void`                      | `undefined`       | Custom clear handler (auto-clears sibling) |
| `InputGroupControl`     | —         | `InputProps`                      | `variant="flush"` | Forces flush inner `<Input>`               |

---

### Label

- **Import:** `@codezeniths/zenui/label`
- **Named exports:** `Label`, `labelVariants`
- **Types:** `LabelProps`, `LabelSize`, `LabelVariant`, `LabelVariantProps`
- **Functionality:** Wrapper over `@radix-ui/react-label` `Root` with double-click selection suppression, `asChild` support, and automatic `group-data-[disabled=true]`, `peer-disabled`, `group-data-[invalid=true]`, and `aria-invalid` reactivity.
- **Visual appearance:** `font-sans font-medium select-none leading-none transition-colors duration-150`. Disabled dims to `opacity-50 text-foreground-faint`; invalid switches to `text-destructive-ink`.

| Prop      | Type                                                             | Default     | Description |
| --------- | ---------------------------------------------------------------- | ----------- | ----------- |
| `variant` | `"default" \| "muted" \| "subtle" \| "primary" \| "destructive"` | `"default"` | Ink tone    |
| `size`    | `"sm" \| "default" \| "lg" \| "unstyled"`                        | `"default"` | Font scale  |

---

### LocationInput

- **Import:** `@codezeniths/zenui/location-input`
- **Named exports:** `LocationInput`, `locationDropdownVariants`, `locationInputVariants`, `locationItemVariants`, `defaultFetchPhoton`, `useLocation`
- **Types:** `UseLocationOptions`, `LocationInputProps`, `LocationInputValue`, `LocationOption`, `PhotonFeature`, `PhotonFeatureProperties`, `PhotonResponse`
- **Functionality:** Geocoding combobox (`role="combobox"`, `aria-expanded`, `aria-haspopup="listbox"`, `aria-autocomplete="list"`, `aria-controls`, `aria-activedescendant`) in a non-portaled `Popover`. Defaults to OpenStreetMap Photon API (`https://photon.komoot.io/api/`) with debouncing and `AbortController` cancellation. Supports local filtering when `options` is passed. Keyboard: `ArrowDown`/`ArrowUp` open & cycle, `Enter` selects, `Escape`/`Tab` close. Includes clear (`X`) and dropdown toggle (`Globe`).
- **Visual appearance:** `default`/`filled`/`ghost` variants, `sm`/`md`/`lg` heights, `rounded`/`pill`/`sharp` shapes. Leading `MapPin` shifts to `text-primary-ink` on focus. Dropdown (`bg-popover rounded-xl border-line`, `min-w 17.5rem`, `max-w 26.25rem`) shows "Worldwide Locations" header, `ScrollArea`, city/state/country text, monospace `countryCode` badge, and `Loader2` spinner.
- **Props** (extends `Omit<input, "value" | "defaultValue" | "onChange" | "size">`): `value?: LocationOption | string | null`, `defaultValue?`, `onChange?: (loc: LocationOption | null) => void`, `onTextChange?: (q: string) => void`, `fetchLocations?: (q: string, signal?: AbortSignal) => Promise<LocationOption[]>`, `options?: LocationOption[]`, `layer?: "city" | "country" | "all"` (`"city"`), `debounceMs?: number` (`300`), `minQueryLength?: number` (`2`), `isClearable?: boolean` (`true`), `isLoading?: boolean`, `isError?: boolean` (`false`), `emptyMessage?: ReactNode`, `containerClassName?: string`, `leadingIcon?: ReactNode`, `placeholder?: string` (`"Search city or country..."`), `variant?: "default" | "filled" | "ghost"` (`"default"`), `size?: "sm" | "md" | "lg"` (`"md"`), `shape?: "rounded" | "pill" | "sharp"` (`"rounded"`).

---

### OtpInput

- **Import:** `@codezeniths/zenui/otp-input`
- **Named exports:** `OtpInput`, `OtpGroup`, `OtpSlot`, `OtpSeparator`, `otpSlotVariants`
- **Types:** `OtpGroupProps`, `OtpInputContextValue`, `OtpInputProps`, `OtpSeparatorProps`, `OtpSlotProps`
- **Functionality:** Wraps `input-otp` (`OTPInput` + `OTPInputContext`) with ZenUI error context. Supports paste, arrow keys, `pushPasswordManagerStrategy="none"` default, `spellCheck={false}`. `OtpSlot` reads `char`, `hasFakeCaret`, and `isActive` by `index` and renders a blinking caret when focused. `OtpSeparator` sets `role="separator"`.
- **Visual appearance:** Flex row (`gap-2`). Slots are `bg-field border-line font-mono font-medium rounded-lg size-12 text-lg` (note: `otpSlotVariants` defines `sm`/`md`/`lg` though `OtpSlot` calls `otpSlotVariants()` with no size prop). Active slot gets `border-control ring-2 ring-halo`; error gets `border-destructive text-destructive-ink ring-destructive`. Fake caret is `bg-primary h-5 w-px animate-pulse`. Default separator is `<Minus />`.

| Component      | Prop                          | Type        | Default      | Description                                   |
| -------------- | ----------------------------- | ----------- | ------------ | --------------------------------------------- |
| `OtpInput`     | `isError`                     | `boolean`   | `false`      | Propagates error tone to slots                |
| `OtpInput`     | `containerClassName`          | `string`    | `undefined`  | Class for outer wrapper (+ `input-otp` props) |
| `OtpInput`     | `pushPasswordManagerStrategy` | `string`    | `"none"`     | Passed to `input-otp`                         |
| `OtpSlot`      | `index`                       | `number`    | _(required)_ | 0-based character index                       |
| `OtpSeparator` | `children`                    | `ReactNode` | `<Minus />`  | Divider between groups                        |

---

### PhoneInput

- **Import:** `@codezeniths/zenui/phone-input`
- **Named exports:** `PhoneInput`, `ALL_COUNTRIES`, `DEFAULT_COUNTRIES`, `getCountryFlag`, `phoneInputContainerVariants`
- **Types:** `CountryOption`, `PhoneInputProps`
- **Functionality:** Combines a ZenUI `Select` country dial-code picker (populated from `libphonenumber-js` `getCountries()` + `Intl.DisplayNames` + `getCountryCallingCode`, sorted alphabetically) with a `type="tel"` `Input`. Formats keystrokes live using `new AsYouType(activeCountry).input(raw)`. Both country and phone value support controlled and uncontrolled modes.
- **Visual appearance:** Unified flex container (`rounded`/`pill`/`square`, heights `sm` `h-8`, `md` `h-10`, `lg` `h-12`). Variants: `default` (`border-line bg-field`), `subtle` (`border-line bg-section`), `underlined` (`border-b border-line bg-transparent rounded-none px-0`). Left trigger displays Unicode flag + monospace tabular dial code (`min-w-21`, `border-r border-line`). Dropdown (`min-width: 16rem`, `max-height: 16rem`).
- **Props** (extends `Omit<InputProps, "value" | "defaultValue" | "onChange" | "size" | "variant">`): `country?: CountryCode`, `defaultCountry?: CountryCode` (`"US"`), `onCountryChange?: (country: CountryCode) => void`, `countries?: CountryOption[]` (`ALL_COUNTRIES`), `value?: string`, `defaultValue?: string` (`""`), `onChange?: (value: string) => void`, `size?: "sm" | "md" | "lg"` (`"md"`), `shape?: "rounded" | "pill" | "square"` (`"rounded"`), `variant?: "default" | "subtle" | "underlined"` (`"default"`), `containerClassName?: string`, `placeholder?: string` (`"Phone number"`), `isError?: boolean` (`false`).

---

### SearchInput

- **Import:** `@codezeniths/zenui/search-input`
- **Named exports:** `SearchInput`, `searchDropdownVariants`, `searchInputVariants`, `searchItemVariants`, `useSearchAutocomplete`
- **Types:** `UseSearchAutocompleteOptions`, `SearchHistoryItem`, `SearchInputProps`, `SearchInputValue`, `SearchResultItem`
- **Functionality:** Full autocomplete search bar (`role="combobox"`, `aria-expanded`, `aria-autocomplete="list"`) with `Popover` dropdown (`behavior="floating"` portaled or `"inline"` flow). Global `Cmd/Ctrl + shortcutKey` (default `"k"`) focuses & opens. Measures query width to position inline ghost completion suffix + `Tab` badge (`Tab`/`ArrowRight` accepts). Keyboard: `ArrowDown`/`ArrowUp` cycle history/results, `Enter` picks active or adds to history (max 10) & fires `onSearch`, `Escape` closes. Supports recent search history, delete/clear history, quick recommendation chips, `"Did you mean"` banner, and `groupedResults`.
- **Visual appearance:** `default`/`filled`/`ghost` variants, `sm`/`md`/`lg` sizes, `rounded`/`pill`/`sharp` shapes. Shows leading `Search` icon, optional `Loader2` spinner, clear `X`, `filterTrigger` slot, and `⌘K` `Kbd` chip when empty. Floating dropdown (`min-w 21.25rem → 31.25rem md`, `max-h 21.25rem`) uses `bg-popover rounded-xl border-line`; `"Did you mean"` banner uses `bg-warning-subtle border-control text-warning-ink`.
- **Props** (extends `Omit<input, "value" | "defaultValue" | "onChange" | "size" | "results">`): `value?`, `defaultValue?` (`""`), `onChange?`, `onSearch?`, `onSelectResult?`, `onSelectSuggestion?`, `suggestions?: string[]` (`[]`), `results?: SearchResultItem[]` (`[]`), `groupedResults?: Record<string, SearchResultItem[]>`, `historyItems?: SearchHistoryItem[]`, `onDeleteHistoryItem?`, `onClearHistory?`, `didYouMean?: string`, `onApplyDidYouMean?`, `isLoading?: boolean` (`false`), `loadingText?: string` (`"Searching..."`), `isError?: boolean` (`false`), `enableGhostAutocomplete?: boolean` (`true`), `enableHistory?: boolean` (`true`), `enableShortcut?: boolean` (`true`), `shortcutKey?: string` (`"k"`), `shortcutLabel?: ReactNode` (`"⌘K"`), `dropdownAlign?: "center" | "left" | "right"` (`"center"`), `behavior?: "floating" | "inline"` (`"floating"`), `leadingIcon?`, `filterTrigger?`, `quickSuggestions?: string[]` (`["Accessibility", "Design tokens", "TypeScript"]`), `emptyMessage?`, `placeholder?` (`"Search resources, commands, tags..."`), `variant?: "default" | "filled" | "ghost"` (`"default"`), `size?: "sm" | "md" | "lg"` (`"md"`), `shape?: "rounded" | "pill" | "sharp"` (`"rounded"`), `containerClassName?`.

---

### SignaturePad

- **Import:** `@codezeniths/zenui/signature-pad`
- **Named exports:** `SignaturePad`, `signatureCanvasVariants`, `signaturePadVariants`
- **Types:** `SignatureCanvasVariantProps`, `SignaturePadProps`, `SignaturePadVariantProps`, `SignaturePoint`, `SignatureStroke`
- **Functionality:** HTML5 Canvas signature pad with fixed-timestep (`1/240s`) spring-damped pen tip simulation (`TIP_STIFFNESS = 2600`, `TIP_DAMPING = 78`), velocity- and pen-pressure-sensitive stroke width (`1.1–3.6px`), tapered stroke ends, DPR scaling (up to 3×) via `ResizeObserver`, and `MutationObserver` to re-resolve ink on theme switches. Exports standalone SVG string or `null` on settle/undo/clear. Controlled `value` set to `null`/`""` clears canvas. Keyboard: `Cmd/Ctrl+Z` undo, `Backspace`/`Delete` clear. `role="img"` with dynamic `aria-label`; footer uses `aria-live="polite"`. Respects `prefers-reduced-motion` (snaps directly to pointer, clears instantly instead of 420ms reverse-erase).
- **Visual appearance:** Card-like container (`default`/`surface`/`subtle`/`glass`/`outline`, radius `sm`/`default`/`lg`/`none`), stage heights `sm` (`h-36`), `md` (`h-52`), `lg` (`h-64`). Ink role: `ballpoint` (`text-info-ink`), `primary`, `secondary`, `neutral` (`text-foreground-emphasis`), or custom `inkColor`. Optional baseline guide with `×` and fading placeholder; optional footer (`border-t border-line px-4 py-2`) with status text and Undo/Clear buttons.
- **Props** (extends `Omit<div, "onChange" | "defaultValue">`): `value?: string | null`, `onChange?: (svg: string | null) => void`, `label?: string` (`"Signature"`), `placeholder?: string` (`"Sign here"`), `emptyStatusText?: string` (`"Draw your signature"`), `signedStatusText?: string` (`"Signed"`), `undoLabel?: string` (`"Undo"`), `clearLabel?: string` (`"Clear"`), `showGuideLine?: boolean` (`true`), `showFooter?: boolean` (`true`), `variant?: "default" | "surface" | "subtle" | "glass" | "outline"` (`"default"`), `radius?: "sm" | "default" | "lg" | "none"` (`"default"`), `size?: "sm" | "md" | "lg"` (`"md"`), `ink?: "ballpoint" | "primary" | "secondary" | "neutral"` (`"ballpoint"`), `inkColor?: string`, `disabled?: boolean` (`false`), `readOnly?: boolean` (`false`), `isError?: boolean` (`false`).

---

### Textarea

- **Import:** `@codezeniths/zenui/textarea`
- **Named exports:** `Textarea`, `FloatingLabelTextarea`, `textareaVariants`
- **Types:** `FloatingLabelTextareaProps`, `TextareaProps`, `TextareaVariantProps`
- **Functionality:** Multi-line native `<textarea>` with React 19 `ref` forwarding, error normalization (`isError`/`aria-invalid`), and optional live character counter (shown automatically when `showCount` is true OR `maxLength` is set). `FloatingLabelTextarea` wraps `Textarea` in `FloatingLabelShell`.
- **Visual appearance:** Variants: `default`, `underlined`, `filled`, `glass` (`glass-panel backdrop-blur-md`), `unstyled`. Shapes: `rounded` (`rounded-md`), `square`, `unstyled`. Sizes: `sm` (`min-h-16`), `md` (`min-h-24`), `lg` (`min-h-36`), `unstyled`. Resize: `none`/`vertical`/`horizontal`/`both`. Character counter renders right-aligned `text-caption text-foreground-muted mt-1`.

| Component               | Prop               | Type                                                             | Default      | Description                                                           |
| ----------------------- | ------------------ | ---------------------------------------------------------------- | ------------ | --------------------------------------------------------------------- |
| `Textarea`              | `variant`          | `"unstyled" \| "default" \| "underlined" \| "filled" \| "glass"` | `"default"`  | Surface style                                                         |
| `Textarea`              | `shape`            | `"unstyled" \| "rounded" \| "square"`                            | `"rounded"`  | Corner radius (`unstyled` if variant unstyled)                        |
| `Textarea`              | `size`             | `"unstyled" \| "sm" \| "md" \| "lg"`                             | `"md"`       | Minimum height                                                        |
| `Textarea`              | `resize`           | `"none" \| "vertical" \| "horizontal" \| "both"`                 | `"vertical"` | CSS resize handle                                                     |
| `Textarea`              | `isError`          | `boolean`                                                        | `false`      | Error styling & `aria-invalid`                                        |
| `Textarea`              | `showCount`        | `boolean`                                                        | `false`      | Shows character count (auto when `maxLength`)                         |
| `Textarea`              | `wrapperClassName` | `string`                                                         | `undefined`  | Wrapper class when counter is rendered                                |
| `FloatingLabelTextarea` | `label`            | `ReactNode`                                                      | _(required)_ | Floating label (+ `required`, `containerClassName`, `labelClassName`) |

---

### UploadInput

- **Import:** `@codezeniths/zenui/upload-input`
- **Named exports:** `UploadInput`, `UploadDropzone`, `UploadCompact`, `UploadAvatar`, `UploadFileList`, `UploadFileCard`, `uploadCompactVariants`, `uploadDropzoneVariants`
- **Types:** `UploadAvatarProps`, `UploadAvatarShape`, `UploadCompactProps`, `UploadDropzoneProps`, `UploadFileItem`, `UploadFileListProps`, `UploadInputProps`, `UploadVariant`
- **Functionality:** Multi-mode file uploader backed by a hidden `<input type="file" className="sr-only" tabIndex={-1} />`. 5 layouts: `dropzone` (drag-over + click/Enter/Space, `role="button"`), `compact` (inline attach button), `avatar` (clickable `size-24` avatar with hover/uploading overlay), `profile` (card pairing avatar + title/description + Upload/Change/Remove buttons), and `card-list` (shows `UploadFileList` when `files.length > 0`). Filters files exceeding `maxSizeMB`. `UploadFileCard` shows progress bar, check icon, error state, and remove button.
- **Visual appearance:** `dropzone`: `border-2 border-dashed rounded-xl p-6`, drag highlights `border-primary bg-primary-subtle`. `compact`: inline pill button (`rounded-lg border px-3 py-1.5`). `avatar`: `size-24` with `bg-primary-subtle` hover/loading overlay + `Loader2`. `profile`: `rounded-2xl border-line bg-card p-5`. `card-list`: `rounded-xl border p-3.5` cards with `h-1.5` primary progress bar.
- **Props (`UploadInput`):** `variant?: "dropzone" | "compact" | "avatar" | "profile" | "card-list"` (`"dropzone"`), `prompt?: ReactNode` (`"Drop files here or click to browse"`), `hint?: ReactNode` (`"Supports common formats up to 10MB"`), `maxSizeMB?: number`, `accept?: string`, `multiple?: boolean` (`false`), `disabled?: boolean` (`false`), `isError?: boolean` (`false`), `isUploading?: boolean` (`false`), `onFilesChange?: (files: File[]) => void`, `files?: UploadFileItem[]` (`[]`), `onFileRemove?: (fileId: string) => void`, `avatarShape?: "circle" | "square" | "rounded"` (`"circle"`), `avatarSrc?: string`, `fallbackInitials?: string`, `title?: string` (`"Profile Photo"`), `description?: string` (`"PNG, JPG, or WEBP up to 5MB"`), `onRemovePhoto?: () => void`.

---

## 4. Controls

Picking from options, dates, ranges, ratings, or color modes. **10 components · 2 effects · 2 widget files (3 exported widgets incl. `FluidLiquidToggle`).**

### Calendar

- **Import:** `@codezeniths/zenui/calendar`
- **Named exports:** `Calendar`, `CalendarDayButton`, `getCalendarClassNames`
- **Types:** `CalendarDayButtonProps`, `CalendarProps`
- **Functionality:** Wraps `react-day-picker` `DayPicker` with Lucide chevrons and custom `CalendarDayButton` rendering an activity indicator dot when `modifiers.activity` is truthy. Inherits single/range/multiple selection, keyboard navigation, disabled dates, and localization.
- **Visual appearance:** `w-fit bg-card text-card-foreground border border-line rounded-xl p-3`. Days are `h-9 w-9 rounded-md text-xs`; selected `bg-primary text-primary-foreground font-semibold`; range middle `bg-primary-subtle text-primary-ink rounded-none`; today `bg-inset border-control`; outside `opacity-50`; disabled `opacity-40`. Activity dot is `size-1 rounded-full bottom-1`.
- **Props:** `Calendar` (extends `ComponentProps<typeof DayPicker>`): `navButtonVariant?: "default" | "secondary" | "outline" | "ghost"` (`"outline"`), `showOutsideDays` (`true`). `CalendarDayButton`: `ComponentProps<typeof DayButton>`.

---

### Checkbox

- **Import:** `@codezeniths/zenui/checkbox`
- **Named exports:** `Checkbox`, `CheckboxCard`, `CheckboxIndicator`, `checkboxVariants`
- **Types:** `CheckboxCardProps`, `CheckboxProps`, `CheckboxVariant`, `CheckboxVariantProps`
- **Functionality:** Built on `@radix-ui/react-checkbox` supporting checked, unchecked, and `"indeterminate"` states (`Check` vs `Minus` icon, `strokeWidth={3}`). `CheckboxCard` pairs `Checkbox` inside a ZenUI `Card` with clickable `<Label>`, optional `badge`, body `children`, and `footer`.
- **Visual appearance:** `border bg-field` (`--control` border via `checkbox.css`, hover `--halo`, focus `outline-halo`). Shapes: `minimal` (`rounded-2xs`), `circle` (`rounded-full`). Sizes: `sm` (`size-3.5`), `md` (`size-4`), `lg` (`size-5`). 34 variants: solid + `-tint` pairs for all 17 roles (`primary` uses `"solid"`/`"tint"`). `CheckboxCard` highlights checked/indeterminate cards with 50% accent border and 6% accent tint.
- **Props:**
  - `Checkbox` (extends `CheckboxPrimitive.Root`): `shape?: "minimal" | "circle"` (`"minimal"`), `size?: "sm" | "md" | "lg"` (`"md"`), `variant?: CheckboxVariant` (`"solid"` — 34 solid/tint values), `isError?: boolean` (`false`).
  - `CheckboxCard` (extends `CheckboxProps`): `title: ReactNode` (req), `description?: ReactNode`, `badge?: ReactNode`, `children?: ReactNode`, `footer?: ReactNode`, `cardClassName?: string`.

---

### DateTimePicker

- **Import:** `@codezeniths/zenui/datetime-picker`
- **Named exports:** `DatePicker`, `DateRangePicker`, `DateTimePicker`, `TimePicker`, `WheelTimePicker`, `CompactPickerSelect`, `CompactPickerTrigger`, `CompactPickerValue`, `CompactPickerContent`, `CompactPickerItem`, `MonthYearSelect`, `MONTH_NAMES`, `datePickerTriggerVariants`, `timePickerVariants`
- **Types:** `CompactPickerContentProps`, `CompactPickerItemProps`, `CompactPickerTriggerProps`, `MonthYearSelectProps`, `DatePickerProps`, `DatePickerVariantProps`, `DateRangePickerProps`, `DateRangePreset`, `DateTimePickerProps`, `DateTimePickerVariantProps`, `TimePickerProps`, `TimePickerVariantProps`, `WheelTimePickerProps`, `WheelTimeValue`
- **Functionality:** Five coordinated date/time pickers:
  - **`DatePicker`:** `Popover` + single `Calendar` + optional `MonthYearSelect`, formatted via `date-fns`.
  - **`DateRangePicker`:** `Popover` + dual-month `Calendar` (`numberOfMonths={2}`) with optional quick preset sidebar (6 defaults: Today, Yesterday, Last 7 Days, Last 30 Days, This Month, Last Month).
  - **`DateTimePicker`:** `Popover` + `Calendar` + either `TimePicker` (selects) or `WheelTimePicker` (3D drum). Preserves time when switching dates.
  - **`TimePicker`:** Compact Radix Select row for hours, minutes (`minuteStep`), and AM/PM (`format="12"`).
  - **`WheelTimePicker`:** 3D cylindrical drum picker (`role="group"`, `role="spinbutton"` columns) with pointer drag, overscroll damping, velocity coasting, tap-to-scroll, wheel scroll debounce, haptic tick, and keyboard (`ArrowUp`/`Down` ±1, `PageUp`/`Down` ±5, `Home`/`End`). Instant jump under `useReducedMotion()`.
- **Visual appearance:** Trigger (`rounded-lg border-line bg-field`): variants `default`/`subtle`/`ghost`, heights `sm` (`h-8`), `md` (`h-10`), `lg` (`h-12`). `WheelTimePicker`: `bg-section rounded-2xl border-line p-3` with centered `h-[36px] bg-card` band, tick marks, and `perspective(1000)` 3D drum rows.

| Component         | Key Props (Type, Default)                                                                                                                                                                                                                                                                                        |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DatePicker`      | `selected?: Date`, `defaultDate?: Date`, `onSelect?`, `placeholder?` (`"Pick a date"`), `formatStr?` (`"PPP"`), `enableYearMonthSelect?` (`false`), `fromYear?`, `toYear?`, `portal?` (`true`), `size?` (`"md"`), `variant?` (`"default"`), `disabled?`, `isError?`, `open?`, `defaultOpen?`, `onOpenChange?`    |
| `DateRangePicker` | `selected?: DateRange`, `defaultRange?: DateRange`, `onSelect?`, `placeholder?` (`"Pick a date range"`), `month?`, `defaultMonth?`, `onMonthChange?`, `presets?: boolean \| DateRangePreset[]` (`true`), + shared popover/trigger props                                                                          |
| `DateTimePicker`  | `selected?: Date`, `defaultDate?: Date`, `onSelect?`, `placeholder?` (`"Pick date and time"`), `timeFormat?: "12" \| "24"` (`"12"`), `timePickerType?: "select" \| "wheel"` (`"select"`), `timePlacement?: "bottom" \| "side" \| "top"` (auto), `enableYearMonthSelect?`, `fromYear?`, `toYear?`, + shared props |
| `TimePicker`      | `value?: string`, `defaultValue?` (`"12:00 PM"`), `onChange?`, `format?: "12" \| "24"` (`"12"`), `minuteStep?: number` (`5`), `size?` (`"md"`), `variant?` (`"default"`), `disabled?`, `isError?`                                                                                                                |
| `WheelTimePicker` | `value?: WheelTimeValue`, `defaultValue?` (`{ hour: "12", minute: "00", period: "PM" }`), `onChange?`, `format?: "12" \| "24"` (`"12"`), `className?`                                                                                                                                                            |
| `MonthYearSelect` | `currentMonth: Date` (req), `onMonthChange: (d: Date) => void` (req), `fromYear?`, `toYear?`                                                                                                                                                                                                                     |

---

### Radio

- **Import:** `@codezeniths/zenui/radio`
- **Named exports:** `RadioGroup`, `RadioGroupItem`, `RadioGroupCard`, `RadioGroupPill`, `RadioGroupIndicator`, `radioItemVariants`
- **Types:** `RadioGroupCardProps`, `RadioGroupItemProps`, `RadioGroupPillProps`, `RadioGroupProps`
- **Functionality:** Built on `@radix-ui/react-radio-group` with roving tabindex and arrow-key navigation. `RadioGroupCard` pairs a radio button with heading, description, and optional badge inside a clickable `<Label>`. `RadioGroupPill` hides the radio with `sr-only` inside a focusable pill `<Label>`.
- **Visual appearance:** `RadioGroup`: `grid w-full gap-2.5`. `RadioGroupItem`: circular `border-line bg-field`, checked `border-primary` with inner `bg-primary` dot (`sm` `size-3.5`, `md` `size-4`, `lg` `size-5`). `RadioGroupCard`: `rounded-xl border-line bg-card p-4`, checked `border-primary bg-primary-subtle`. `RadioGroupPill`: `rounded-lg border px-4 py-1.5 text-caption font-medium`, checked `bg-primary text-primary-foreground border-primary`.
- **Props:** `RadioGroup` (Radix Root); `RadioGroupItem` (`size?: "sm" | "md" | "lg"` (`"md"`), `isError?: boolean` (`false`)); `RadioGroupCard` (`title: ReactNode` (req), `description?`, `badge?`, `cardClassName?`); `RadioGroupPill` (`children?`, `pillClassName?`).

---

### Rating

- **Import:** `@codezeniths/zenui/rating`
- **Named exports:** `Rating`, `RatingItem`, `RatingItems`, `RatingLabel`, `RatingValue`, `useRatingContext`, `ratingColorClasses`, `ratingItemVariants`, `ratingVariantColorClasses`, `ratingVariants`
- **Types:** `RatingColor`, `RatingItemProps`, `RatingLabelProps`, `RatingPrecision`, `RatingProps`, `RatingSize`, `RatingValueProps`, `RatingVariant`
- **Functionality:** Interactive star/icon rating (`role="radiogroup"` with `role="radio"` items and `aria-checked`). Supports full (`1`) and half (`0.5`) star precision (`clipPath: inset(0 50% 0 0)`), hover preview, click-same-value-to-clear (`0`), and keyboard navigation (`ArrowRight`/`Up` +step, `ArrowLeft`/`Down` -step, `Home` `0`, `End` `max`).
- **Visual appearance:** Flex row (`xs` `size-4` to `xl` `size-10`). Variants: `solid` (filled), `outline` (stroke only), `tinted` (`*-ink` stroke + `*-muted` fill) across all 17 color roles (`"amber"` default). `RatingValue` renders monospace numeric readout with optional `/ max`.
- **Props (`Rating`):** `value?: number`, `defaultValue?: number` (`0`), `onChange?: (v: number) => void`, `onHover?: (v: number | null) => void`, `max?: number` (`5`), `precision?: 1 | 0.5` (`1`), `size?: "xs" | "sm" | "md" | "lg" | "xl"` (`"md"`), `color?: ColorRole` (`"amber"`), `variant?: "solid" | "outline" | "tinted"` (`"solid"`), `icon?: LucideIcon | ComponentType` (`Star`), `emptyIcon?`, `readOnly?: boolean` (`false`), `disabled?: boolean` (`false`), `name?: string` (`"Rating"`).

#### Rating Widget (1)

##### HelpfulRating

- **Import:** `@codezeniths/zenui/rating/helpful-rating`
- **Exports:** `HelpfulRating`; types `HelpfulRatingFeedback` (`{ rating: number; reasons: string[]; note: string }`), `HelpfulRatingProps`.
- **Functionality:** Expressive 5-level feedback card (Awful → Love it, emits 1–5 rating on submit). Selecting a level reveals animated reason chips (`lowReasons` when `< 2`, `highReasons` when `>= 2`; switching polarity clears selected reasons), an optional `Textarea` note, and "Send feedback" button. Confirmation view offers "Change my answer" reset. Arrow-key radio navigation with roving `tabIndex`. Full `useReducedMotion()` support.
- **Visual appearance:** `border-line bg-card rounded-2xl border p-5 max-w-sm`. Top `size-20` animated SVG face morphs color (`destructive` → `orange` → `amber` → `teal` → `success`), eyes, brow tilt, mouth curve, and head gaze toward hovered/selected option. 5-column grid with shared `layoutId` pill indicator.
- **Props:** `question?: string` (`"Was this page helpful?"`), `subtext?: string`, `successTitle?: string` (`"Thanks, that helps"`), `successSubtext?: string` (`"We read every note."`), `lowReasons?: string[]`, `highReasons?: string[]`, `onSubmit?: (feedback: HelpfulRatingFeedback) => void`, `onReset?: () => void`, `className?: string`.

---

### Select

- **Import:** `@codezeniths/zenui/select`
- **Named exports:** `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectGroup`, `SelectLabel`, `SelectSeparator`, `SelectScrollUpButton`, `SelectScrollDownButton`, `selectTriggerVariants`
- **Types:** `SelectContentProps`, `SelectGroupProps`, `SelectItemProps`, `SelectLabelProps`, `SelectProps`, `SelectScrollDownButtonProps`, `SelectScrollUpButtonProps`, `SelectSeparatorProps`, `SelectTriggerProps`, `SelectTriggerVariantProps`, `SelectValueProps`
- **Functionality:** Full wrapper over `@radix-ui/react-select` providing accessible listbox keyboard navigation, typeahead, optional portaling, and optional scroll up/down buttons.
- **Visual appearance:** Trigger (`rounded`/`pill`/`square`, heights `sm` `h-8`, `md` `h-10`, `lg` `h-12`, variants `default`/`subtle`/`ghost`, error destructive border). Content (`z-select bg-popover rounded-xl border-line shadow-float min-w-32`) with thin semantic scrollbar (`select.css`). Items reserve `pl-8` for `Check` indicator and use `hover/focus:bg-highlight`.
- **Props:**
  - `SelectTrigger`: `size?: "sm" | "md" | "lg"` (`"md"`), `shape?: "rounded" | "pill" | "square"` (`"rounded"`), `variant?: "default" | "subtle" | "ghost"` (`"default"`), `isError?: boolean` (`false`).
  - `SelectContent`: `portal?: boolean` (`true`), `showScrollButtons?: boolean` (`false`), `position` (`"popper"`), `align` (`"start"`), `sideOffset` (`4`).
  - Other subcomponents: standard Radix Select primitive props.

---

### Slider

- **Import:** `@codezeniths/zenui/slider`
- **Named exports:** `Slider`, `SliderTrack`, `SliderRange`, `SliderThumb`, `sliderRangeVariants`, `sliderThumbVariants`, `sliderTrackVariants`
- **Types:** `SliderMark`, `SliderProps`
- **Functionality:** Built on `@radix-ui/react-slider` supporting single/multi-thumb arrays, horizontal/vertical orientations, keyboard arrows/PageUp/PageDown/Home/End, and optional custom step `marks`. Forwards `aria-label`/`aria-labelledby`/`aria-describedby` to each thumb.
- **Visual appearance:** Track: `h-2` (or `w-2` vertical) `rounded-full bg-inset border-line`. Range: `bg-primary rounded-full`. Thumb: `size-4.5 rounded-full border-2 border-primary bg-card` with `hover:scale-110 active:scale-95` and `focus-visible:outline-halo`. Marks render `w-px h-1 bg-control` ticks + monospace labels.
- **Props** (extends `SliderPrimitive.Root`): `marks?: Array<{ value: number; label?: string }>`, `trackClassName?: string`, `rangeClassName?: string`, `thumbClassName?: string`, `min` (`0`), `max` (`100`), `orientation` (`"horizontal"`).

#### Slider Effect (1)

##### LiquidSlider

- **Import:** `@codezeniths/zenui/slider/liquid-slider`
- **Exports:** `LiquidSlider`, `liquidSliderVariants`, `LIQUID_SLIDER_TONES`; types `LiquidSliderProps`, `LiquidSliderTone`, `LiquidSliderVariantProps`.
- **Functionality:** Cylindrical liquid-vessel vertical slider (`role="slider"`, `aria-orientation="vertical"`, `aria-valuemin/max/now/valuetext`). Runs a 1D 34-column wave equation (`1/120s` fixed timestep) with spring-damped level tracking, horizontal pointer-stirring velocity coupling, rising/popping bubbles, `visibilitychange` auto-pause, and quarter-step haptic tick (`navigator.vibrate(4)`). Dragging sets level and snaps to `step` on release. Keyboard: `ArrowUp`/`Right` +step, `ArrowDown`/`Left` -step, `PageUp`/`Down` ±10%, `Home` min, `End` max (each triggers a center ripple). Flat static level under `prefers-reduced-motion`.
- **Visual appearance:** Rounded-3xl card (`default`/`surface`/`subtle`/`glass`; `sm` `h-72 w-56`, `md` `h-90 w-70`, `lg` `h-108 w-84`) with label + large tabular readout + unit above a 3D cylindrical SVG vessel, graduation ticks (0–100%), meniscus lip stroke, and up to 14 rising bubbles.
- **Props** (extends `Omit<div, "defaultValue" | "onChange">`): `value?: number`, `defaultValue?: number` (`1250`), `onValueChange?: (v: number) => void`, `min?: number` (`0`), `max?: number` (`2000`), `step?: number` (`50`), `unit?: string` (`"ml"`), `label?: string` (`"Water today"`), `formatValue?: (v: number) => string` (`toLocaleString("en-US")`), `variant?: "default" | "surface" | "subtle" | "glass"` (`"default"`), `size?: "sm" | "md" | "lg"` (`"md"`), `tone?: ColorRole` (`"info"`), `liquidColor?: string`, `disabled?: boolean` (`false`), `readOnly?: boolean` (`false`), `isError?: boolean` (`false`).

---

### Switch

- **Import:** `@codezeniths/zenui/switch`
- **Named exports:** `Switch`, `SwitchThumb`, `switchThumbVariants`, `switchVariants`
- **Types:** `SwitchProps`, `SwitchVariantProps`
- **Functionality:** Binary toggle built on `@radix-ui/react-switch` with optional `checkedIcon`/`uncheckedIcon` slots inside the sliding thumb. Standard Radix `role="switch"` and `Space`/`Enter` keyboard handling.
- **Visual appearance:** Pill track `bg-inset border-control` transitioning to solid semantic `color` when checked (`sm` `h-4 w-7`, `md` `h-6 w-11`, `lg` `h-7 w-14`). Circular thumb `bg-card border-line` translates horizontally and swaps to `bg-<color>-foreground text-<color>` when checked. Supports all 17 `ColorRole` values.
- **Props** (extends `Omit<SwitchPrimitive.Root, "color">`): `size?: "sm" | "md" | "lg"` (`"md"`), `color?: ColorRole` (`"primary"`), `checkedIcon?: ReactNode`, `uncheckedIcon?: ReactNode`, `thumbClassName?: string`.

---

### ThemeToggler

- **Import:** `@codezeniths/zenui/theme-toggler`
- **Named exports:** `ThemeToggler`, `themeTogglerVariants`, `useThemeTransition`
- **Types:** `ThemeTogglerProps`, `ThemeTogglerVariantProps`, `TransitionCoordinates`, `UseThemeTransitionReturn`
- **Functionality:** Mode switcher button integrating with `ThemeProvider` via `useOptionalTheme()` and falling back to document-level dark-mode class mutation (`useSyncExternalStore`) when standalone. Triggers circular expanding View Transition API ripple from button center (`startViewTransition` + `clipPath`) unless unsupported or `prefers-reduced-motion: reduce`. Renders a pulse placeholder before client mount to avoid hydration mismatch.
- **Visual appearance:** `ghost` (default), `outline`, `glass` (`backdrop-blur-md`), `subtle` variants; `size`: `sm`/`md`/`lg`/`icon`; `shape`: `rounded` / `circle`. Shows `Sun` (dark mode) or `Moon` (light mode) with optional `"Light"`/`"Dark"` label when `showLabel={true}`.
- **Props** (extends `button`): `duration?: number` (`400`), `variant?: "ghost" | "outline" | "glass" | "subtle"` (`"ghost"`), `size?: "sm" | "md" | "lg" | "icon"` (`"icon"`), `shape?: "rounded" | "circle"` (`"rounded"`), `showLabel?: boolean` (`false`), `"aria-label"?: string` (`"Toggle theme"`), `onThemeToggle?: (newIsDark: boolean) => void`.

#### ThemeToggler Widgets (1 file, 2 exported widgets)

- **Import:** `@codezeniths/zenui/theme-toggler/fluid-theme-toggle`
- **Exports:** `FluidThemeToggle`, `fluidThemeToggleVariants`, `FLUID_THEME_TOGGLE_SIZE_PX`, `FluidLiquidToggle` _(re-exported from `_fluid-liquid-toggle.tsx`)_, `fluidLiquidToggleVariants`, `FLUID_LIQUID_TOGGLE_SIZE_PX`, `getLiquidWavefrontKeyframes`, `useFluidThemeTransition`.
- **Types:** `FluidThemeToggleProps`, `FluidThemeToggleSize`, `FluidThemeToggleVariantProps`, `FluidLiquidToggleProps`, `FluidLiquidToggleAccent`, `FluidLiquidToggleSize`, `FluidLiquidToggleVariant`, `FluidLiquidToggleVariantProps`.

##### FluidThemeToggle

- **Functionality:** `role="switch"` `aria-checked={isDark}` button combining an interactive WebGL SDF fluid `<canvas>` overlay (Verlet proximity tendrils reaching toward hovered cursor, spikes, droplets, snap recoil on click, WebGL context-lost handler, `ResizeObserver`, theme `MutationObserver`), celestial SVG day/night sky scenes (drifting clouds, twinkling stars, comet, cratered moon, glowing sun), and an undulating multi-point View Transition API liquid wavefront (`950ms` default). Static fallback under `prefers-reduced-motion`.
- **Visual appearance:** Em-scaled pill (`12em × 6.2em`, root `fontSize`: `xs: 6px`, `sm: 8px`, `md: 12px`, `lg: 18px`, `xl: 27px`) with amber/card day sky vs dark/primary-muted night sky and sliding `5.4em` sun/moon sphere.
- **Props:** `size?: "xs" | "sm" | "md" | "lg" | "xl"` (`"md"`), `onThemeToggle?: (isDark: boolean) => void`, `aria-label` (fallback `"Toggle theme"`).

##### FluidLiquidToggle

- **Functionality:** `role="switch"` `aria-checked={isDark}` dual-liquid SVG goo-filter & relief-lighting theme toggle. Dark mode pours ink fluid from right; light mode pours pearl fluid from left (`640ms` flood ease), with animating claws, Catmull-Rom organic tendril veins, dripping blobs, specular/diffuse SVG lighting filters, idle animation gated by `IntersectionObserver` + `document.hidden`, and optional View Transition API liquid wavefront (`750ms` default). Resolves live CSS tokens via `MutationObserver`. Ignores clicks mid-pour. Full `prefers-reduced-motion` fallback.
- **Visual appearance:** Em-scaled pill (`12em × 5.667em`, root `fontSize`: `xs: 6px`, `sm: 8px`, `md: 12px`, `lg: 18px`, `xl: 30px`). `monochrome` renders high-contrast foreground ink vs background pearl; `chromatic` tints ink top, pearl layers, specular highlights, rim gradients, and veins with the chosen `accent` color role (+ paired secondary role).
- **Props:** `variant?: "monochrome" | "chromatic"` (`"monochrome"`), `size?: "xs" | "sm" | "md" | "lg" | "xl"` (`"md"`), `accent?: ColorRole` (`"primary"` — 17 roles, used in `chromatic`), `viewTransition?: boolean` (`true`), `transitionDuration?: number` (`750`), `onThemeToggle?: (isDark: boolean) => void`, `aria-label` (fallback `"Toggle theme"`).

---

### Toggle

- **Import:** `@codezeniths/zenui/toggle`
- **Named exports:** `Toggle`, `ToggleGroup`, `ToggleGroupItem`, `toggleVariants`, `useToggleGroupContext`
- **Types:** `ToggleGroupContextValue`, `ToggleGroupItemProps`, `ToggleGroupProps`, `ToggleProps`, `ToggleShape`, `ToggleSize`, `ToggleVariant`, `ToggleVariantProps`
- **Functionality:** Two-state pressed button (`@radix-ui/react-toggle`) and single/multiple coordinated group (`@radix-ui/react-toggle-group` with context propagating `variant`, `size`, `shape`, `disabled`). Supports `pressed`/`defaultPressed`/`onPressedChange`, `type="single" | "multiple"`, roving focus, and `Space`/`Enter`.
- **Visual appearance:** 8 variants: `default`, `ghost`, `outline`, `subtle`, `solid`, `tint`, `glass`, `destructive`. Sizes: `sm` (`h-7`), `default` (`h-8`), `lg` (`h-10`), `icon-sm` (`size-7`), `icon` (`size-8`), `icon-lg` (`size-10`). Shapes: `default` (`rounded-md`), `pill` (`rounded-full`), `square` (`rounded-xs`).
- **Props:** `Toggle` (`variant?`, `size?`, `shape?`); `ToggleGroup` (Radix single/multiple + `variant?`, `size?`, `shape?`, `disabled?`); `ToggleGroupItem` (inherits from group, individually overridable).

#### Toggle Effect (1)

##### GlowToggle

- **Import:** `@codezeniths/zenui/toggle/glow-toggle`
- **Exports:** `GlowToggle`, `GLOW_TOGGLE_COLORS`, `GLOW_TOGGLE_INTENSITIES`; types `GlowToggleColor`, `GlowToggleIntensity`, `GlowToggleProps`.
- **Functionality/Appearance:** Drop-in ambient glow treatment wrapping base `Toggle` directly (preserving `ref`, `asChild`, pressed state). Activates 3-layer `color-mix(in oklab, ...)` luminous `box-shadow` halo when `isPressed && !disabled` scaled by `glowIntensity`: `subtle` (10px/18px), `normal` (14px/28px), `strong` (20px/38px). Respects `useReducedMotion()` + `motion-reduce:transition-none`.
- **Props** (extends `Omit<ToggleProps, "color">`; default `variant="outline"`): `color?: ColorRole` (`"primary"`), `glowIntensity?: "subtle" | "normal" | "strong"` (`"normal"`), `glowColor?: string` (overrides `color`).

---

## 5. Navigation

Menus, command palettes, docks, steppers, pagination, and animated tabs. **12 components · 12 effects · 7 widgets.**

### Breadcrumb

- **Import:** `@codezeniths/zenui/breadcrumb`
- **Named exports:** `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`, `breadcrumbLinkVariants`, `breadcrumbListVariants`, `breadcrumbPageVariants`, `breadcrumbSeparatorVariants`
- **Types:** Matching `*Props`.
- **Functionality/Appearance:** Semantic `<nav aria-label="breadcrumb">` > `<ol>` trail. `BreadcrumbPage` renders `<span role="link" aria-disabled="true" aria-current="page">`. Separators (`ChevronRight` default) and ellipsis (`MoreHorizontal` + sr-only `"More"`) use `aria-hidden="true"`. Links transition to `text-foreground-emphasis` with `outline-halo` focus ring.
- **Props:** `Breadcrumb` (`nav`), `BreadcrumbList` (`ol`), `BreadcrumbItem` (`li`), `BreadcrumbLink` (`asChild?: boolean` (`false`) + `a`), `BreadcrumbPage` (`Typography`), `BreadcrumbSeparator` (`li`, custom `children`), `BreadcrumbEllipsis` (`div`).

---

### CommandMenu

- **Import:** `@codezeniths/zenui/command-menu`
- **Named exports:** `CommandMenu`, `CommandMenuDialog`, `CommandMenuInput`, `CommandMenuList`, `CommandMenuEmpty`, `CommandMenuGroup`, `CommandMenuSeparator`, `CommandMenuItem`, `CommandMenuShortcut`, `commandMenuVariants`, `commandMenuItemVariants`, `commandMenuShortcutVariants`
- **Types:** Matching `*Props`.
- **Functionality/Appearance:** `cmdk` composable command menu; `CommandMenuDialog` wraps it in `Dialog` + `DialogContent` (`z-command`). Keyboard filtering, roving selection (`bg-primary-subtle text-primary-ink`), disabled items, Enter to execute, Esc to close.
- **Props:** `CommandMenuDialog` (`className?: string` + `DialogProps`); all other parts forward corresponding `cmdk` primitive props (`CommandMenuShortcut` forwards `span` props minus `color`).

#### CommandMenu Widget (1)

##### CommandPalette

- **Import:** `@codezeniths/zenui/command-menu/command-palette`
- **Exports:** `CommandPalette`; types `CommandPaletteProps`, `CommandPaletteItem`.
- **Functionality/Appearance:** Ready-made modal palette (`z-command max-w-xl rounded-2xl bg-dialog`) grouping `items` by `category` (default `"Actions"`), running `onSelect` & closing dialog on pick, with sr-only `DialogTitle`/`DialogDescription` and keyboard hints footer.
- **Props:** `open: boolean` (req), `onOpenChange: (open: boolean) => void` (req), `items?: CommandPaletteItem[]` (`[]` — `{ id, label, shortcut?, icon?, category?, disabled?, keywords?, onSelect? }`), `placeholder?: string` (`"Search commands, actions, or jump to route..."`), `emptyMessage?: string` (`"No matching actions found."`), `title?: string` (`"Command Palette"`), `description?: string` (`"Search through commands and shortcuts."`), `children?: ReactNode`, `className?: string`, `portal?: boolean` (`false`).

---

### ContextMenu

- **Import:** `@codezeniths/zenui/context-menu`
- **Named exports:** `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuSubTrigger`, `ContextMenuSubContent`, `ContextMenuGroup`, `ContextMenuPortal`, `ContextMenuSub`, `ContextMenuRadioGroup`, `contextMenuContentVariants`, `contextMenuItemVariants`
- **Types:** Matching `*Props`.
- **Functionality/Appearance:** `@radix-ui/react-context-menu` right-click / long-press / Shift+F10 menu (`z-dropdown bg-popover border-line rounded-xl shadow-float`), checkbox/radio indicators, submenus, typeahead, arrow navigation, Esc close.
- **Props:** `ContextMenuContent` (`portal?: boolean` (`true`)); `ContextMenuItem` / `ContextMenuLabel` / `ContextMenuSubTrigger` (`inset?: boolean` (`false`)); others forward Radix ContextMenu primitive props.

---

### Dock

- **Import:** `@codezeniths/zenui/dock`
- **Named exports:** `Dock`, `DockItem`, `dockRootVariants`, `dockItemVariants`
- **Types:** `DockProps`, `DockItemProps`
- **Functionality/Appearance:** Horizontal/vertical floating icon rail (`rounded-2xl bg-popover border-line shadow-float gap-2`, `h-14` horiz / `w-14` vert) with active item state (`bg-primary text-primary-foreground`).
- **Props:** `Dock` (`orientation?: "horizontal" | "vertical"` (`"horizontal"`)); `DockItem` (`active?: boolean` (`false`)).

#### Dock Widgets (3)

##### CollapsibleDock

- **Import:** `@codezeniths/zenui/dock/collapsible-dock`
- **Exports:** `CollapsibleDock`; types `CollapsibleDockProps`, `CollapsibleDockItem`, `CollapsibleDockExpandSide`.
- **Functionality/Appearance:** Circular `size-11` toggle button (`aria-expanded`, `aria-controls`) expanding a staggered list of `size-10` circular icon links with tooltips. Escape closes and restores focus. Honors `useReducedMotion()`.
- **Props:** `items: CollapsibleDockItem[]` (req — `{ title, icon, href }`), `orientation?: "horizontal" | "vertical"` (`"vertical"`), `expandSide?: "top" | "bottom" | "left" | "right"` (auto: `"top"` vert / `"right"` horiz), `speed?: "fast" | "balanced" | "slow"` (`"balanced"`), `open?: boolean`, `defaultOpen?: boolean` (`false`), `onOpenChange?: (open: boolean) => void`, `triggerLabel?: string` (`"Toggle Navigation Dock"`), `className?: string`, `triggerClassName?: string`.

##### FloatingDock

- **Import:** `@codezeniths/zenui/dock/floating-dock`
- **Exports:** `FloatingDock`, `DOCK_SPEED_SPRINGS`, `floatingDockDesktopVariants`; types `FloatingDockProps`, `FloatingDockItem`, `DockOrientation`, `DockTooltipSide`, `DockAlignment`, `DockSpeed`.
- **Functionality/Appearance:** macOS-style proximity-magnification dock (`40 → 72px` items within `±150px` of cursor) with hover/focus tooltips. Disables magnification under `useReducedMotion()`.
- **Props:** `items: FloatingDockItem[]` (req), `orientation?: "horizontal" | "vertical"` (`"horizontal"`), `tooltipSide?: "top" | "bottom" | "left" | "right"` (auto), `align?: "start" | "center" | "end"` (auto: `"end"` horiz / `"start"` vert), `speed?: "fast" | "balanced" | "slow"` (`"balanced"`), `desktopClassName?: string`, `className?: string`.

##### ToolDock

- **Import:** `@codezeniths/zenui/dock/tool-dock`
- **Exports:** `ToolDock`, `Toolbar` (alias), `DEFAULT_DOCK_TOOLS`; types `ToolDockProps`, `DockToolbarProps`, `DockEdge`, `DockTool`.
- **Functionality/Appearance:** Draggable 4-edge canvas toolbar (`role="toolbar"`) with throw-velocity projection snapping to nearest edge and orientation reflow. Supports sub-tool flyout menus (`role="menu"`, long-press 350ms or cross-axis arrow), single-key shortcuts (`scoped`/`global`/`off`), roving focus, grip Enter/Space edge cycle, shared `layoutId` active plate, and warm tooltip group. Honors `useReducedMotion()`. Renders `h-90 rounded-2xl border-line bg-card` canvas with SVG dot grid.
- **Props:** `tools?: DockTool[]` (`DEFAULT_DOCK_TOOLS`), `value?: string`, `defaultValue?: string`, `onValueChange?: (toolId: string) => void`, `edge?: DockEdge`, `defaultEdge?: DockEdge` (`"bottom"`), `onEdgeChange?: (edge: DockEdge) => void`, `shortcuts?: "scoped" | "global" | "off"` (`"scoped"`), `ariaLabel?: string` (`"Tools"`), `className?: string`, `dockClassName?: string`, `children?: ReactNode`.

---

### DropdownMenu

- **Import:** `@codezeniths/zenui/dropdown-menu`
- **Named exports:** `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioItem`, `DropdownMenuLabel`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuGroup`, `DropdownMenuPortal`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`, `DropdownMenuRadioGroup`, `dropdownMenuContentVariants`, `dropdownMenuItemVariants`
- **Types:** Matching `*Props`.
- **Functionality/Appearance:** `@radix-ui/react-dropdown-menu` wrapper (`z-dropdown bg-popover border-line rounded-xl shadow-float`, typeahead, arrows, checkbox/radio indicators, submenus). `DropdownMenuSubTrigger`/`SubContent` are direct Radix re-exports.
- **Props:** `DropdownMenuContent` (`portal?: boolean` (`true`), `sideOffset` (`4`)); `DropdownMenuItem` / `DropdownMenuLabel` (`inset?: boolean` (`false`)); others forward Radix DropdownMenu props.

#### DropdownMenu Widget (1)

##### AccountMenu

- **Import:** `@codezeniths/zenui/dropdown-menu/account-menu`
- **Exports:** `AccountMenu`; types `AccountMenuProps`, `AccountItem`.
- **Functionality/Appearance:** Workspace/account switcher (`DropdownMenu` + `Avatar` + `Button`) showing active account trigger (`square md` avatar, name, mono email, `ChevronsUpDown`), selectable account list with checkmark, manage action, and destructive sign-out item.
- **Props:** `accounts: AccountItem[]` (req — `{ id, name, email, role?, avatarUrl? }`), `currentAccountId?: string`, `onSelectAccount?: (account) => void`, `onManageAccount?: () => void`, `onSignOut?: () => void`, `menuLabel?: string` (`"Switch Workspace"`), `manageLabel?: string` (`"Workspace Settings"`), `signOutLabel?: string` (`"Sign Out"`), `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: (open: boolean) => void`, `portal?: boolean` (`true`), `className?: string`.

---

### MarkingMenu

- **Import:** `@codezeniths/zenui/marking-menu`
- **Named exports:** `MarkingMenu`, `DEFAULT_MARKING_ITEMS`, `markingMenuSurfaceVariants`, `markingMenuTriggerVariants`, `markingMenuDiscVariants`, `markingMenuHubVariants`
- **Types:** `MarkingMenuItem`, `MarkingMenuProps`
- **Functionality/Appearance:** Radial gesture menu surface (max 8 slices). Press-and-hold (`180ms`) opens radial wheel (`"press"`); fast drag `> 36px` executes blind `"flick"` with live SVG trail (`260ms`) and confirmation flash; right-click opens `"sticky"` wheel. Top-right `"Menu"` button supports keyboard arrows, digits `1–8`, Enter/Space, Esc/Tab. Renders `224×224px` disc (`bg-popover shadow-float`) with spring-rotating SVG sector wedge and `60×60px` center hub. _(No `useReducedMotion` check.)_
- **Props:** `items?: MarkingMenuItem[]` (`DEFAULT_MARKING_ITEMS`, 8 items), `onSelect?: (item) => void`, `children?: ReactNode`, `className?: string`, `defaultItemIndex?: number` (`0`).

---

### Menubar

- **Import:** `@codezeniths/zenui/menubar`
- **Named exports:** `Menubar`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarItem`, `MenubarCheckboxItem`, `MenubarRadioItem`, `MenubarLabel`, `MenubarSeparator`, `MenubarShortcut`, `MenubarSubTrigger`, `MenubarSubContent`, `MenubarGroup`, `MenubarPortal`, `MenubarSub`, `MenubarRadioGroup`, `menubarRootVariants`, `menubarTriggerVariants`, `menubarContentVariants`, `menubarItemVariants`
- **Types:** Matching `*Props`.
- **Functionality/Appearance:** `@radix-ui/react-menubar` desktop-style menu bar (`h-9 rounded-lg border-line bg-card p-1`). Horizontal trigger switching, arrow navigation, submenus, checkbox/radio items, Esc close.
- **Props:** `MenubarContent` (`portal?: boolean` (`true`), `align` (`"start"`), `alignOffset` (`-4`), `sideOffset` (`8`)); `MenubarItem`/`MenubarLabel`/`MenubarSubTrigger` (`inset?: boolean` (`false`)); others forward Radix Menubar props.

---

### Nav

- **Import:** `@codezeniths/zenui/nav`
- **Named exports:** `Nav`, `NavBrand`, `NavContent`, `NavItem`, `NavActions`, `navVariants`, `navBrandVariants`, `navContentVariants`, `navItemVariants`, `navActionsVariants`
- **Types:** Matching `*Props` and `*VariantProps`.
- **Functionality/Appearance:** Semantic header (`<header>`, `<nav aria-label="Primary">`). `NavItem` renders `Slot` (`asChild`), `<a>` (`href`), or `<Button variant="unstyled">`, setting `data-active` and `aria-current="page"`. Variants: `default`, `floating`, `bordered`, `minimal`; sizes `sm` (`h-12`), `default` (`h-16`), `lg` (`h-20`). `NavItem` variants: `default`, `pill`, `subtle`.
- **Props:** `Nav` (`asChild?`, `variant?` (`"default"`), `size?` (`"default"`), `sticky?: boolean` (`false`)); `NavBrand` / `NavContent` / `NavActions` (`asChild?`); `NavItem` (`asChild?`, `variant?` (`"default"`), `active?: boolean` (`false`), `href?: string`).

#### Nav Widgets (2)

##### MorphicNav

- **Import:** `@codezeniths/zenui/nav/morphic-nav`
- **Exports:** `MorphicNav`; types `MorphicNavProps`, `MorphicNavItem`.
- **Functionality/Appearance:** Floating pill nav (`bg-popover border-line shadow-float rounded-full`) with spring `layoutId` active pill (`bg-primary text-primary-foreground`). Optional `compact` mode folds into active pill + pulsing dot after `80px` scroll. ArrowLeft/Right/Home/End keyboard focus. Full `useReducedMotion()` support.
- **Props:** `items?: Record<string, MorphicNavItem> | MorphicNavItem[]` (5 defaults), `defaultPath?: string`, `value?: string`, `onValueChange?: (path: string) => void`, `onSelect?: (path: string) => void`, `compact?: boolean` (`true`), `className?: string`, `ariaLabel?: string` (`"Morphic Navigation"`).

##### SplitNav

- **Import:** `@codezeniths/zenui/nav/split-nav`
- **Exports:** `SplitNav`; types `SplitNavProps`, `SplitNavItem`.
- **Functionality/Appearance:** Segmented bar (`bg-inset border-line shadow-float rounded-2xl`) where active links physically split apart (`8px`) from neighbors (`2px` on hover). Supports pointer drag-scrubbing with flick projection, smooth hash scrolling, optional `compact` fold after `80px` scroll, and Arrow/Home/End keyboard focus. Full `useReducedMotion()` support.
- **Props:** `items?: Record<string, SplitNavItem> | SplitNavItem[]` (5 defaults), `defaultPath?: string`, `value?: string`, `onValueChange?: (path: string) => void`, `onSelect?: (path: string) => void`, `compact?: boolean` (`false`), `className?: string`, `ariaLabel?: string` (`"Split Navigation"`).

---

### NavigationMenu

- **Import:** `@codezeniths/zenui/navigation-menu`
- **Named exports:** `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger`, `NavigationMenuContent`, `NavigationMenuLink`, `NavigationMenuViewport`, `NavigationMenuIndicator`, `navigationMenuTriggerVariants`, `navigationMenuViewportVariants`, `navigationMenuLinkVariants`
- **Types:** Matching `*Props`, `NavigationMenuLinkVariant`.
- **Functionality/Appearance:** `@radix-ui/react-navigation-menu` mega-menu nav with animated viewport sizing, rotating trigger chevron, directional motion, diamond indicator, and roving keyboard navigation.
- **Props:** `NavigationMenuLink` (`variant?: "trigger" | "card" | "unstyled"`, auto `"unstyled"` if `asChild`); `NavigationMenuViewport` (`align?: "center" | "start" | "end"` (`"center"`), `containerClassName?: string`); others forward Radix NavigationMenu props.

---

### Pagination

- **Import:** `@codezeniths/zenui/pagination`
- **Named exports:** `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`, `paginationLinkVariants`
- **Types:** Matching `*Props`.
- **Functionality/Appearance:** Semantic `<nav role="navigation" aria-label="pagination">` > `<ul>`. Active link sets `aria-current="page"` (`bg-primary text-primary-foreground`); disabled sets `aria-disabled="true"` and `tabIndex={-1}`. Prev/Next hide text below `sm`; ellipsis includes sr-only `"More pages"`.
- **Props:** `PaginationLink` (`isActive?: boolean` (`false`), `disabled?: boolean` (`false`), `size?: "default" | "sm" | "md" | "lg" | "icon"` (`"default"`), `asChild?: boolean` (`false`) + `a` props); `PaginationPrevious`/`Next` extend `PaginationLinkProps`.

---

### Stepper

- **Import:** `@codezeniths/zenui/stepper`
- **Named exports:** `StepperProvider`, `StepperNavigation`, `StepperIndicator`, `StepperConnector`, `StepperPanel`, `StepperControls`, `StepperTitle`, `StepperDescription`, `StepperProgress`, `useStepperContext`, `stepIndicatorVariants`, `stepConnectorVariants`
- **Types:** `StepperProviderProps`, `StepperNavigationProps`, `StepIndicatorProps`, `StepConnectorProps`, `StepPanelProps`, `StepControlsProps`, `StepTitleProps`, `StepDescriptionProps`, `StepProgressProps`, `StepDefinition`, `StepperContextValue`, `StepperMethods`, `StepperOrientation`, `StepperVariant`, `StepperSize`, `StepperStepStatus`.
- **Functionality/Appearance:** Context-driven multi-step wizard supporting async `onStepClick`/`onNext`/`onPrev` guards (returning `false` cancels), `skippable` steps, render-prop children, `aria-current="step"`, and `role="progressbar"`. 7 variants: `default`, `inline`, `segmented`, `cards`, `pills`, `timeline`, `dots`.
- **Props:**
  - `StepperProvider`: `steps?: StepDefinition[]` (`[]`), `initialStep?: string`, `orientation?: "horizontal" | "vertical"` (`"horizontal"`), `variant?: "default" | "inline" | "segmented" | "cards" | "dots" | "pills" | "timeline"` (`"default"`), `size?: "sm" | "md" | "lg"` (`"md"`), `onStepClick?`, `onStepChange?`, `children: ReactNode | (({ methods }) => ReactNode)`.
  - `StepperNavigation` (`onStepClick?`); `StepperIndicator` (`status?`, `variant?`, `size?`, `index?`, `icon?`); `StepperConnector` (`orientation?`, `filled?`); `StepperPanel` (`forStep?`, render prop); `StepperControls` (`nextLabel`, `prevLabel`, `finishLabel`, `skipLabel`, `*ButtonProps`, `onNext`, `onPrev`, `onFinish`, `onSkip`).

#### Stepper Effect (1)

##### GlowStepper

- **Import:** `@codezeniths/zenui/stepper/glow-stepper`
- **Exports:** `GlowStepper`, `GLOW_STEPPER_COLORS`; types `GlowStepperProps`, `GlowStepperColor`.
- **Functionality/Appearance:** Drop-in `StepperProvider` wrapper remapping `--primary*` and `--halo` to `color` (unless `glowColor` overrides), inside a `rounded-xl p-4` container with `color-mix` glow border, inset aura, and blurred top-edge pill. Disables pulse/transitions under `useReducedMotion()`.
- **Props** (extends `StepperProviderProps`): `color?: ColorRole` (`"primary"`), `glowColor?: string`, `ref?: Ref<HTMLDivElement>`, `style?: CSSProperties`.

---

### Tabs

- **Import:** `@codezeniths/zenui/tabs`
- **Named exports:** `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `tabsListVariants`, `tabsTriggerVariants`
- **Types:** `TabsProps`, `TabsListProps`, `TabsTriggerProps`, `TabsContentProps`, `TabsVariant`, `TabsSize`, `TabsContextValue`, `TabsListVariantProps`, `TabsTriggerVariantProps`.
- **Functionality/Appearance:** `@radix-ui/react-tabs` wrapper with context propagating `variant` (`line`, `pills`, `vertical`) and `size` (`sm`, `md`, `lg`). Auto-sets `orientation="vertical"` when `variant="vertical"`. Full arrow/Home/End keyboard navigation.
- **Props:** `Tabs` (`variant?: "line" | "pills" | "vertical"` (`"line"`), `size?: "sm" | "md" | "lg"` (`"md"`) + Radix Root); `TabsList`/`TabsTrigger` (inherit `variant`/`size` from context); `TabsContent` (Radix Content).

#### Tabs Effects (11)

> All 11 extend `BaseTabEffectProps` (`items?: TabEffectItem[]`, `children?: ReactNode`, `tone?: ColorRole`, `displayMode?: "both" | "icon" | "text"` (`"both"`), `listClassName?: string`, `ref?: Ref<HTMLDivElement>`, plus `Omit<TabsProps, "children" | "variant">`), build on Radix `Tabs`, and honor `useReducedMotion()`.

| Effect (`@codezeniths/zenui/tabs/<slug>`) | Export              | Default `tone` | Description & Visuals                                                                                  | Own Props (`type`, default)                                                                   |
| ----------------------------------------- | ------------------- | -------------- | ------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `expanding-tabs`                          | `ExpandingTabs`     | `"primary"`    | Inactive icons collapse; active tab glides spring pill & expands horizontally to reveal label.         | `pillStyle?: "tint" \| "solid" \| "surface"` (`"tint"`)                                       |
| `floating-notch-tabs`                     | `FloatingNotchTabs` | `"primary"`    | Elevated `size-10` icon orb springs above bar; concave SVG notch or cutout ring cradles active icon.   | `notchStyle?: "notch" \| "bubble"` (`"notch"`)                                                |
| `gluey-tabs`                              | `GlueyTabs`         | `"primary"`    | Fast-lead / sticky-trail springs stretch a live SVG hourglass capsule between stops.                   | `viscosity?: "light" \| "medium" \| "heavy"` (`"medium"`)                                     |
| `gooey-tabs`                              | `GooeyTabs`         | `"primary"`    | Scoped SVG metaball filter merges two spring blobs behind sharp trigger text.                          | `blurAmount?: number` (`7` px)                                                                |
| `liquid-glass-tabs`                       | `LiquidGlassTabs`   | `"primary"`    | Frosted glass or neon lens glides across rail with pointer scrubbing; honors reduced transparency.     | `lensVariant?: "refract" \| "neon-lens"` (`"refract"`), `interactiveScrub?: boolean` (`true`) |
| `neon-wave-tabs`                          | `NeonWaveTabs`      | `"primary"`    | Top SVG contour arches into a glowing wave crest over the active tab with clipped radial aura.         | `waveHeight?: number` (`14` px)                                                               |
| `ripple-hop-tabs`                         | `RippleHopTabs`     | `"emerald"`    | Sliding pill where active icon hops parabolically while emitting two staggered expanding ripple rings. | `hopHeight?: number` (`12` px)                                                                |
| `spotlight-tabs`                          | `SpotlightTabs`     | `"primary"`    | Top-edge LED bar slides across rail casting a trapezoidal SVG spotlight beam over the active trigger.  | `showBeam?: boolean` (`true`), `limelightClassName?: string`                                  |
| `sticker-tabs`                            | `StickerTabs`       | `"amber"`      | Adhesive tile with dog-ear corner fold peels off and presses down onto the active trigger.             | `peelAngle?: number` (`-6` deg)                                                               |
| `swipe-tabs`                              | `SwipeTabs`         | `"primary"`    | Shared-layout spring pill gliding between horizontal or vertical tabs.                                 | `variant?: "line" \| "pills" \| "vertical"` (`"pills"`)                                       |
| `track-tabs`                              | `TrackTabs`         | `"secondary"`  | Continuous transit rail with station dots, animated progress fill, and gliding capsule/ring vehicle.   | `nodeStyle?: "capsule" \| "ring"` (`"capsule"`)                                               |

---

## 6. Overlay

Floating layers, dialogs, drawers, sheets, popovers, hovercards, and tooltips. **7 components · 0 effects · 0 widgets.**

### AlertDialog

- **Import:** `@codezeniths/zenui/alert-dialog`
- **Named exports:** `AlertDialog`, `AlertDialogTrigger`, `AlertDialogPortal`, `AlertDialogOverlay`, `AlertDialogContent`, `AlertDialogHeader`, `AlertDialogFooter`, `AlertDialogMedia`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogAction`, `AlertDialogCancel`, `alertDialogVariants`, `alertDialogOverlayVariants`, `alertDialogMediaVariants`
- **Types:** Matching `*Props`, `AlertDialogSize`, `AlertDialogVariant`.
- **Functionality/Appearance:** `@radix-ui/react-alert-dialog` modal confirmation (no outside-click dismiss; Esc/Cancel/Action). `AlertDialogContent` (`z-alert bg-dialog shadow-dialog rounded-xl p-6`, scrim `z-alert-scrim bg-scrim backdrop-blur-xs`) propagates `variant` context to auto-style `AlertDialogMedia` (`size-12` tinted icon well), `AlertDialogAction`, and `AlertDialogCancel`.
- **Props:** `AlertDialogContent` (`size?: "default" | "sm" | "lg"` (`"default"`), `variant?: "default" | "success" | "warning" | "info" | "destructive"` (`"default"`), `portal?: boolean` (`true`)); `AlertDialogMedia` (`variant?` from context); `AlertDialogAction`/`Cancel` (`ButtonProps`); others forward Radix AlertDialog props.

---

### Dialog

- **Import:** `@codezeniths/zenui/dialog`
- **Named exports:** `Dialog`, `DialogTrigger`, `DialogPortal`, `DialogOverlay`, `DialogClose`, `DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `dialogVariants`, `dialogOverlayVariants`
- **Types:** Matching `*Props`, `DialogSize`, `DialogVariant`, `DialogScrollMode`.
- **Functionality/Appearance:** `@radix-ui/react-dialog` modal dialog (`z-dialog rounded-xl p-6 shadow-dialog`, scrim `z-scrim bg-scrim backdrop-blur-xs`). Focus trap, Esc & backdrop close, optional corner `X` close and footer close buttons. `tinted` variant mixes 10% `--primary` into `--dialog` (`dialog.css`).
- **Props:** `DialogContent` (`size?: "sm" | "md" | "lg" | "xl" | "full"` (`"md"`), `variant?: "default" | "tinted"` (`"default"`), `scrollMode?: "standard" | "scrollable"` (`"standard"`), `showCloseButton?: boolean` (`true`), `portal?: boolean` (`true`)); `DialogFooter` (`showCloseButton?: boolean` (`false`)); others forward Radix Dialog props.

---

### Drawer

- **Import:** `@codezeniths/zenui/drawer`
- **Named exports:** `Drawer`, `DrawerTrigger`, `DrawerPortal`, `DrawerClose`, `DrawerOverlay`, `DrawerHandle`, `DrawerContent`, `DrawerPeek`, `DrawerExpanded`, `DrawerHeader`, `DrawerBody`, `DrawerFooter`, `DrawerTitle`, `DrawerDescription`, `useDrawerExpand`, `drawerContentVariants`, `drawerOverlayVariants`, `drawerHandleVariants`
- **Types:** Matching `*Props`, `DrawerDirection`, `DrawerVariant`, `DrawerExpandContextValue`.
- **Functionality/Appearance:** `vaul` draggable edge drawer (`z-dialog bg-dialog rounded-t/b/l/r-2xl`) with swipe gestures, background scaling, and SSR guard. Optional `expandable` mode enables two-stage snap points (default `["340px", 1]`) with tap-to-expand hint button, `DrawerPeek`/`DrawerExpanded` slots, and `useDrawerExpand()`.
- **Props:** `Drawer` (`shouldScaleBackground` (`true`), `expandable?: boolean` (`false`), `defaultSnapPoint?: number | string` (`"340px"`), `snapPoints`, `activeSnapPoint`, `setActiveSnapPoint`); `DrawerContent` (`direction?: "bottom" | "top" | "left" | "right"` (`"bottom"`), `variant?: "default" | "tinted"` (`"default"`), `showHandle?: boolean` (`true`), `showExpandHint?: boolean` (`true`), `portal?: boolean` (`true`)); others forward `vaul` / `div` props.

---

### HoverCard

- **Import:** `@codezeniths/zenui/hovercard`
- **Named exports:** `HoverCard`, `HoverCardTrigger`, `HoverCardPortal`, `HoverCardArrow`, `HoverCardContent`, `hoverCardVariants`
- **Types:** Matching `*Props`, `HoverCardVariant`.
- **Functionality/Appearance:** Non-modal `@radix-ui/react-hover-card` preview (`z-hovercard w-72 rounded-lg p-4 bg-popover shadow-float`, plus `tinted` primary mix via `hovercard.css`).
- **Props:** `HoverCard` (`openDelay` (`150`), `closeDelay` (`150`)); `HoverCardContent` (`variant?: "default" | "tinted"` (`"default"`), `portal?: boolean` (`true`), `align` (`"center"`), `sideOffset` (`6`)); others forward Radix HoverCard props.

---

### Popover

- **Import:** `@codezeniths/zenui/popover`
- **Named exports:** `Popover`, `PopoverTrigger`, `PopoverAnchor`, `PopoverPortal`, `PopoverClose`, `PopoverArrow`, `PopoverContent`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription`, `popoverVariants`
- **Types:** Matching `*Props`, `PopoverVariant`.
- **Functionality/Appearance:** Click-triggered `@radix-ui/react-popover` panel (`z-popover w-80 rounded-lg p-4 bg-popover shadow-float`, plus `tinted` primary mix via `popover.css`) with anchor support, outside-click & Esc close, and header/title/description slots.
- **Props:** `PopoverContent` (`variant?: "default" | "tinted"` (`"default"`), `portal?: boolean` (`true`), `align` (`"center"`), `sideOffset` (`6`)); `PopoverHeader`/`Title`/`Description` (`div`/`h4`/`p`); others forward Radix Popover props.

---

### Sheet

- **Import:** `@codezeniths/zenui/sheet`
- **Named exports:** `Sheet`, `SheetTrigger`, `SheetClose`, `SheetPortal`, `SheetOverlay`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, `SheetTitle`, `SheetDescription`, `sheetVariants`, `sheetOverlayVariants`
- **Types:** Matching `*Props`, `SheetSide`, `SheetSize`, `SheetVariant`.
- **Functionality/Appearance:** Edge-anchored slide-over dialog built on `@radix-ui/react-dialog` (`z-dialog bg-dialog`, scrim `z-scrim bg-scrim backdrop-blur-xs`). `SheetHeader` (`border-b p-6 pr-12`), scrollable `SheetBody` (`flex-1 overflow-y-auto p-6`), `SheetFooter` (`border-t bg-dialog-inset`).
- **Props:** `SheetContent` (`side?: "top" | "bottom" | "left" | "right"` (`"right"`), `size?: "sm" | "md" | "lg" | "xl" | "full"` (`"md"`), `variant?: "default" | "tinted"` (`"default"`), `showCloseButton?: boolean` (`true`), `portal?: boolean` (`true`)); others forward Radix Dialog / `div` props.

---

### Tooltip

- **Import:** `@codezeniths/zenui/tooltip`
- **Named exports:** `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipPortal`, `TooltipArrow`, `TooltipContent`, `tooltipVariants`, `tooltipArrowVariants`
- **Types:** `TooltipAppearance`, `TooltipArrowProps`, `TooltipArrowVariant`, `TooltipContentProps`, `TooltipVariant`.
- **Functionality/Appearance:** `@radix-ui/react-tooltip` hint (`z-tooltip rounded-sm px-2.5 py-1 text-caption`) with optional inline `<kbd>` badge, 19 variants (`default`, `surface`, + 17 `ColorRole`), two appearances (`surface`, `tint`), and 4 custom SVG arrow shapes (`triangle`, `polygon`, `curved`, `minimal`). Auto-renders arrow unless `showArrow={false}` or an explicit `TooltipArrow` child is provided.
- **Props:** `TooltipProvider` (`delayDuration` (`200`), `skipDelayDuration` (`300`)); `TooltipContent` (`sideOffset` (`6`), `variant?: "default" | "surface" | ColorRole` (`"default"`), `appearance?: "surface" | "tint"` (`"surface"`), `kbd?: string`, `showArrow?: boolean` (`true`), `arrowVariant?: "triangle" | "polygon" | "curved" | "minimal"` (`"triangle"`), `arrowProps?`, `portal?: boolean` (`true`)); `TooltipArrow` (inherits `variant`/`appearance`, `arrowVariant`, `width`/`height`).

---

## 7. Feedback

Status banners, progress indicators, loaders, spinners, skeletons, and notifications. **10 components · 11 effects · 5 widgets.**

> Shared gradient union used by `NavigationProgressBar` & `ScrollProgress`:
> `ProgressTrackGradientVariant = "primary" | "subtle" | "twilight" | "horizon" | "breeze" | "vernal" | "orchard" | "ember" | "prism" | "spectrum"`.

### Alert

- **Import:** `@codezeniths/zenui/alert`
- **Named exports:** `Alert`, `AlertAction`, `AlertClose`, `AlertDescription`, `AlertDetails`, `AlertProgress`, `AlertTitle`, `getDefaultAlertIcon`, `useAlertContext`, `alertActionVariants`, `alertVariants`, `getAlertCloseStyles`, `getAlertColorToken`
- **Types:** `AlertActionProps`, `AlertCloseProps`, `AlertColor`, `AlertContextValue`, `AlertDescriptionProps`, `AlertDetailsProps`, `AlertLayout`, `AlertOwnProps`, `AlertProgressProps`, `AlertProps`, `AlertSize`, `AlertTitleProps`, `AlertVariant`, `AlertVariantProps`
- **Functionality/Appearance:** Contextual banner (`role="alert"`) in 6 surface variants (`tint`, `subtle`, `luminous`, `solid`, `outline`, `left-accent`), 18 colors (`"neutral" | ColorRole`), 3 sizes (`sm`/`md`/`lg`), and `stacked`/`inline` layouts. Supports hover-pausable auto-dismiss countdown (`duration`/`onDismiss`/`pauseOnHover`), deterministic progress bar (`progress`), frosted close button (`AlertClose`), Radix `Slot` (`asChild`), and expandable technical details (`AlertDetails` wrapping `Collapsible`).
- **Props:**
  - `Alert`: `color?: "neutral" | ColorRole` (`"neutral"`), `variant?: "tint" | "subtle" | "luminous" | "solid" | "outline" | "left-accent"` (`"tint"`), `size?: "sm" | "md" | "lg"` (`"md"`), `layout?: "stacked" | "inline"` (`"stacked"`), `dismissible?: boolean` (`false`), `onDismiss?: () => void`, `duration?: number`, `progress?: number`, `pauseOnHover?: boolean` (`true`), `icon?: ReactNode` (`true`), `asChild?: boolean` (`false`).
  - `AlertTitle`/`Description` (`asChild?`), `AlertAction`/`Close` (`asChild?`, `color?`), `AlertDetails` (`summary?: ReactNode` (`"Show technical details"`) + `CollapsibleProps`), `AlertProgress` (`color?`, `value?`, `duration?`, `isPaused?: boolean`).

---

### CircularProgress

- **Import:** `@codezeniths/zenui/circular-progress`
- **Named exports:** `CircularProgress`, `circularProgressVariants`
- **Types:** `CircularProgressColor`, `CircularProgressProps`, `CircularProgressSize`, `CircularProgressVariant`, `CircularProgressVariantProps`
- **Functionality/Appearance:** SVG radial gauge (`role="progressbar"`, `viewBox="0 0 100 100"`) supporting `solid`, `tinted` (inner fill disk), and SVG `gradient` variants, 18 colors, 7 sizes (`xs` `size-6` → `3xl` `size-40`), centered tabular-nums readout on `md`+, and `indeterminate` spin (`motion-reduce:animate-none`).
- **Props** (extends `Omit<ComponentProps<"div">, "color">`): `variant?: "solid" | "tinted" | "gradient"` (`"solid"`), `color?: ColorRole | "neutral"` (`"primary"`), `size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl"` (`"md"`), `value?: number` (`0`), `min?: number` (`0`), `max?: number` (`100`), `showValue?: boolean` (`true`), `valueFormat?: (v: number) => ReactNode`, `strokeWidth?: number`, `gaugePrimaryColor?: string`, `gaugeSecondaryColor?: string`, `indeterminate?: boolean` (`false`).

---

### Loader

- **Import:** `@codezeniths/zenui/loader`
- **Named exports:** `Loader`, `loaderSizeConfig`, `loaderVariants`
- **Types:** `LoaderColor`, `LoaderProps`, `LoaderSize`, `LoaderSizeConfig`, `LoaderVariantProps`
- **Functionality/Appearance:** Centered 4-ring concentric dashed SVG spinner (`role="status"`, `aria-live="polite"`) with title and subtitle. Swaps spin for pulse under `prefers-reduced-motion`.
- **Props** (extends `Omit<ComponentProps<"div">, "title" | "color">`): `title?: string` (`"Configuring environment..."`), `subtitle?: string` (`"Please wait while we prepare everything for you"`), `size?: "sm" | "md" | "lg"` (`"md"`), `color?: ColorRole | "neutral"` (`"primary"`), `speed?: number`.

#### Loader Effects (3)

##### GyroLoader

- **Import:** `@codezeniths/zenui/loader/gyro-loader`
- **Exports:** `GyroLoader`, `default`; type `GyroLoaderProps`.
- **Functionality/Appearance:** 4 radially-masked conic gradient spinning rings (`role="status"`) with title/subtitle below. Swaps spin for pulse under reduced motion.
- **Props:** `title?: string` (`"Configuring environment..."`), `subtitle?: string`, `size?: "sm" | "md" | "lg"` (`"md"`), `color?: ColorRole | "neutral"` (`"primary"`), `speed?: number`, `label?: string` (`"Loading"`).

##### TileShiftLoader

- **Import:** `@codezeniths/zenui/loader/tile-shift-loader`
- **Exports:** `TileShiftLoader`, `default`, `TILE_SHIFT_FINISHES`; types `TileShiftFinish`, `TileShiftLoaderProps`.
- **Functionality/Appearance:** Pure-CSS keyframed 5-tile sliding loader (`role="status"`) in `matte`, `frosted`, or `glow` finish. `prefers-reduced-motion` handled in CSS.
- **Props:** `size?: "sm" | "md" | "lg" | number` (`"md"`), `finish?: "matte" | "frosted" | "glow"` (`"matte"`), `duration?: number` (`2.4` s), `color?: ColorRole | "neutral"` (`"primary"`), `label?: string` (`"Loading"`).

##### WorkflowLoader

- **Import:** `@codezeniths/zenui/loader/workflow-loader`
- **Exports:** `WorkflowLoader`, `default`, `WORKFLOW_LOADER_VARIANTS`; types `WorkflowLoaderIcon`, `WorkflowLoaderMode`, `WorkflowLoaderProps`, `WorkflowLoaderVariant`.
- **Functionality/Appearance:** Role-based workflow loader (`role="status"`) with compact `inline` spinner or `overlay` `size-24` stage featuring bespoke orbital motifs per role, center icon well, title, cycling mono `steps`, and optional caution `hint`. Freezes to step 0 under `useReducedMotion()`.
- **Props:** `variant?: ColorRole | "neutral"` (`"success"`), `mode?: "inline" | "overlay"` (`"overlay"`), `title?: string`, `hint?: string`, `steps?: readonly string[]`, `stepInterval?: number` (`1200` ms), `icon?: WorkflowLoaderIcon` (20 Lucide names), `showSteps?: boolean` (`true`), `color?: ColorRole | "neutral"` (defaults to `variant`), `label?: string`.

---

### NavigationProgressBar

- **Import:** `@codezeniths/zenui/navigation-progress-bar`
- **Named exports:** `NavigationProgressBar`, `completeNavigationProgress`, `resetNavigationProgress`, `setNavigationProgress`, `startNavigationProgress`, `navigationProgressBarInnerVariants`, `navigationProgressBarVariants`
- **Types:** `NavigationListener`, `NavigationProgressBarHeight`, `NavigationProgressBarProps`, `NavigationProgressBarVariant`, `NavigationProgressBarVariantProps`
- **Functionality/Appearance:** Fixed top-edge SPA route bar (`z-top-loader`, `aria-hidden="true"`) listening to named `channel`s controlled by imperative helpers. Intercepts same-origin link clicks, `popstate`, `pushState`, and `replaceState`; eases toward `92%` via rAF (jumps to `72%` under `prefers-reduced-motion`).
- **Props:** `height?: "thin" | "default" | "thick"` (`"default"`), `variant?: ProgressTrackGradientVariant` (`"primary"`), `glow?: boolean` (`false`), `channel?: string` (`"global"`), `forceVisible?: boolean` (`false`), `initialProgress?: number` (`0`), `barClassName?: string`.

---

### Progress

- **Import:** `@codezeniths/zenui/progress`
- **Named exports:** `Progress`, `progressIndicatorVariants`, `progressRootVariants`
- **Types:** `ProgressColor`, `ProgressProps`, `ProgressSize`, `ProgressTrackVariant`, `ProgressVariant`, `ProgressRootVariantProps`, `ProgressIndicatorVariantProps`
- **Functionality/Appearance:** Horizontal bar built on `@radix-ui/react-progress` with `solid`, `tinted`, or SVG `gradient` fill, 3 track styles (`default`/`well`/`subtle`), 18 colors, 5 sizes (`xs` `h-1` → `xl` `h-4`), optional label and tabular-nums readout, and automatic `indeterminate` mode when `value` is omitted (`motion-reduce:animate-none`).
- **Props:** `variant?: "solid" | "tinted" | "gradient"` (`"solid"`), `color?: ColorRole | "neutral"` (`"primary"`), `size?: "xs" | "sm" | "md" | "lg" | "xl"` (`"md"`), `trackVariant?: "default" | "well" | "subtle"` (`"default"`), `value?: number`, `min?: number` (`0`), `max?: number` (`100`), `indeterminate?: boolean` (`false`), `showValue?: boolean` (`false`), `label?: ReactNode`, `valueFormat?: (v: number) => ReactNode`, `indicatorClassName?: string`.

---

### ProgressLoader

- **Import:** `@codezeniths/zenui/progress-loader`
- **Named exports:** `ProgressBar`, `DEFAULT_TOTAL_BLOCKS`, `PROGRESS_LOADER_COLOR_ROLES`, `TINT_COLOR_MAP`, `progressBarVariants`
- **Types:** `MultiStepLayoutMode`, `ProgressBarAppearance`, `ProgressBarProps`, `ProgressBarSize`, `ProgressBarVariant`, `ProgressBarVariantProps`, `ProgressBlockSpacing`, `ProgressCounterMode`, `ProgressGaugeSize`, `ProgressIndicatorKind`, `ProgressLoaderStatus`, `ProgressLoaderTint`, `ProgressLoaderTintConfig`, `ProgressOverlayMode`, `ProgressStep`, `StepStatus`
- **Functionality/Appearance:** Spring-animated (`damping: 18, stiffness: 45`) progress indicator (`role="progressbar"`) in `linear` (`clipPath`) or `blocks` (auto-measured `ResizeObserver` vertical rounded bars with unified feathered SVG wave mask), `solid`/`tinted`/`gradient` appearance, shimmer sweep `< 100%`. Jumps spring & disables shimmer under `prefers-reduced-motion`.
- **Props (`ProgressBar`):** `value?: number` (`0`), `variant?: "linear" | "blocks"` (`"linear"`), `appearance?: "solid" | "tinted" | "gradient"` (`"solid"`), `size?: "xs" | "sm" | "md" | "lg" | "xl"` (`"md"`), `tint?: ColorRole | "neutral" | "default"` (`"primary"`), `totalBlocks?: number`, `blockSpacing?: "tight" | "default" | "loose"` (`"default"`), `blockWidth?: number` (`4`), `blockHeight?: number`, `gap?: number`, `showValue?: boolean` (`false`), `renderValue?: (v: number) => ReactNode`, `indeterminate?: boolean` (`false`), `animationDuration?: number` _(declared in type, unused in `ProgressBar` body)_.

#### ProgressLoader Effect (1)

##### BlurProgressCount

- **Import:** `@codezeniths/zenui/progress-loader/blur-progress-count`
- **Exports:** `BlurProgressCount`; type `BlurProgressCountProps`.
- **Functionality/Appearance:** Velocity-coupled optical-blur numeric readout (`Typography as="span" variant="data"`, blur up to `1.6px` from `useVelocity`) with `sr-only` live text unless `decorative`. Snaps without blur under reduced motion or `blur={false}`.
- **Props:** `value: number` (req), `motionValue?: MotionValue<number>`, `unit?: string` (`"%"`), `formatValue?: (v: number) => string`, `blur?: boolean` (`true`), `tint?: ProgressLoaderTint`, `inheritColor?: boolean` (`false`), `decorative?: boolean` (`false`), `unitClassName?: string`.

#### ProgressLoader Widgets (3)

##### CircularProgressLoader

- **Import:** `@codezeniths/zenui/progress-loader/circular-progress-loader`
- **Exports:** `CircularProgressLoader`, `CIRCULAR_PROGRESS_COLOR_ROLES`; types `CircularProgressLoaderProps`, `CircularProgressLoaderSize`, `CircularProgressLoaderTint`, `CircularProgressLoaderVariant`.
- **Functionality/Appearance:** Critically-damped spring radial gauge syncing SVG arc, luminous under-glow, polar-locked tip dot, and centered `BlurProgressCount`. Supports `default`, frosted `glass`, and pulsing `glow` variants. Respects `prefers-reduced-motion`.
- **Props:** `value?: number` (`0`), `size?: "sm" | "md" | "lg" | "xl"` (`"md"`), `tint?: ProgressLoaderTint` (`"primary"`), `variant?: "default" | "glass" | "glow"` (`"default"`), `strokeWidth?: number`, `showValue?: boolean` (`true`), `unit?: string` (`"%"`), `label?: string`, `formatValue?`, `showTipGlow?: boolean` (`true`), `indeterminate?: boolean` (`false`), `children?: ReactNode`.

##### LiquidWaveProgressLoader

- **Import:** `@codezeniths/zenui/progress-loader/liquid-wave-progress-loader`
- **Exports:** `LiquidWaveProgressLoader`; types `LiquidWaveProgressLoaderProps`, `LiquidWaveProgressLoaderShape`, `LiquidWaveProgressLoaderVariant`.
- **Functionality/Appearance:** rAF-simulated dual cubic Bezier fluid vessel (`circle` or `rounded`) with rising bubbles and SVG wave-clipped dual-ink text. `liquid-glass` adds vector Fresnel bevel and rim highlights. Pauses when hidden; flattens waves under `prefers-reduced-motion`.
- **Props:** `value?: number` (`0`), `size?: "sm" | "md" | "lg" | "xl"` (`"md"`), `tint?: ProgressLoaderTint` (`"primary"`), `variant?: "liquid-glass" | "default"` (`"liquid-glass"`), `shape?: "circle" | "rounded"` (`"circle"`), `waveColor?: string`, `showValue?: boolean` (`true`), `unit?: string` (`"%"`), `label?: string`, `formatValue?`, `showBubbles?: boolean` (`true`), `children?: ReactNode`.

##### MultiStepLoader

- **Import:** `@codezeniths/zenui/progress-loader/multi-step-loader`
- **Exports:** `MultiStepLoader`, `StepRow`, `getStepStatus`, `useStepProgress`; types `MultiStepLoaderProps`, `UseStepProgressOptions`.
- **Functionality/Appearance:** Multi-phase workflow loader with 4 layouts (`list`, `drawer` with collapsible history, `stack` progressive reveal, `ascending` elevated active deck), 4 indicators (`linear`, `blocks`, `circular`, `liquid-wave`) + custom `renderIndicator`, optional `BlurProgressCount`, and `container`/`fullscreen` overlay (`Escape` calls `onClose`). Respects `prefers-reduced-motion`.
- **Props:** `steps: ProgressStep[]` (req), `currentStepIndex: number` (req), `status?: "loading" | "success" | "error"` (`"loading"`), `progressPercentage?: number`, `stepProgress?: number`, `mode?: "list" | "drawer" | "stack" | "ascending"` (`"list"`), `indicator?: "linear" | "blocks" | "circular" | "liquid-wave"` (`"linear"`), `renderIndicator?`, `variant?: "linear" | "blocks"` (`"linear"`), `appearance?: "solid" | "tinted" | "gradient"` (`"solid"`), `tint?: ProgressLoaderTint` (`"primary"`), `totalBlocks?`, `blockSpacing?`, `circularVariant?` (`"glow"`), `liquidVariant?` (`"liquid-glass"`), `liquidShape?` (`"circle"`), `counter?: "static" | "blur"` (`"static"`), `overlay?: false | "container" | "fullscreen"` (`false`), `onClose?`, `stageClassName?`, `errorMessage?`, `overlayContentClassName?`.

---

### ScrollProgress

- **Import:** `@codezeniths/zenui/scroll-progress`
- **Named exports:** `ScrollProgress`, `scrollProgressVariants`
- **Types:** `ScrollProgressOrientation`, `ScrollProgressPosition`, `ScrollProgressProps`, `ScrollProgressSize`, `ScrollProgressVariant`
- **Functionality/Appearance:** Motion `useScroll` progress bar (`role="progressbar"`, `z-top-loader`) tracking viewport, `container`, or `target` along `x`/`y` with optional spring smoothing, 4 edge positions (`top`/`bottom`/`left`/`right`), 4 thicknesses (`hairline` `1px` → `thick` `6px`), 10 solid/gradient variants, and optional `glow`.
- **Props:** `container?: RefObject<HTMLElement | null>`, `target?: RefObject<HTMLElement | null>`, `spring?: boolean | SpringOptions` (`true`), `position?: "top" | "bottom" | "left" | "right"` (`"top"`), `size?: "hairline" | "thin" | "default" | "thick"` (`"default"`), `variant?: ProgressTrackGradientVariant` (`"primary"`), `glow?: boolean` (`false`), `progress?: number`, `axis?: "x" | "y"` (`"y"`), `isAbsolute?: boolean` (`false`).

---

### Skeleton

- **Import:** `@codezeniths/zenui/skeleton`
- **Named exports:** `Skeleton`, `SkeletonAvatar`, `SkeletonBadge`, `SkeletonBone`, `SkeletonButton`, `SkeletonCard`, `SkeletonProvider`, `SkeletonRoot`, `SkeletonRow`, `SkeletonShimmer`, `SkeletonText`, `useSkeletonContext`
- **Types:** `SkeletonAnimation`, `SkeletonAvatarProps`, `SkeletonBadgeProps`, `SkeletonButtonProps`, `SkeletonCardProps`, `SkeletonCardVariant`, `SkeletonContextValue`, `SkeletonProps`, `SkeletonRootProps`, `SkeletonRowProps`, `SkeletonShape`, `SkeletonShimmerProps`, `SkeletonTextProps`, `SkeletonTint`, `SkeletonVariant`
- **Functionality/Appearance:** Decorative loading placeholders (`aria-hidden="true"`). `SkeletonRoot`/`Provider` propagates `tint`, `animation`, `baseDelay`, `speed`, `shimmer`, and `shimmerTint` and renders one unified container-wide shimmer beam. Wrapping children in `Skeleton` auto-sizes to children while `loading={true}`.
- **Props** (`SkeletonTint = "default" | "muted" | "strong" | "tinted" | ColorRole`; `SkeletonAnimation = "breathe" | "pulse" | "shimmer" | "none"`; `SkeletonVariant = "solid" | "tinted" | "outline"`):
  - `Skeleton`/`SkeletonBone`: `tint?`, `variant?` (`"solid"`), `animation?`, `shape?: "rect" | "rounded" | "pill" | "circle"` (`"rounded"`), `width?`, `height?`, `delay?`, `speed?`, `loading?: boolean` (`true`).
  - `SkeletonRoot`: `tint?`, `animation?`, `baseDelay?`, `speed?`, `shimmer?: boolean` (`false`), `shimmerTint?`.
  - Presets: `SkeletonShimmer` (`tint?`, `duration?=2.1`, `delay?=0`), `SkeletonText` (`lines?=3`, `lastLineWidth?="65%"`), `SkeletonAvatar` (`size?="md"`, `shape?="circle"`), `SkeletonBadge` (`size?="xs"`, `variant?="tinted"`, `width?=64`), `SkeletonButton` (`size?="md"`, `width?`), `SkeletonRow` (`showAvatar?=true`, `lines?=2`), `SkeletonCard` (`variant?="default"`, `lines?=2`, `showMedia?=true`, `shimmer?`, `shimmerTint?`).

---

### Spinner

- **Import:** `@codezeniths/zenui/spinner`
- **Named exports:** `Spinner`, `SpinnerBars`, `SpinnerCircle`, `SpinnerDotShimmer`, `SpinnerDotWave`, `SpinnerDots`, `SpinnerLoader`, `SpinnerPinwheel`, `SpinnerPulse`, `barVariants`, `colorVariants`, `dotVariants`, `iconSizeMap`, `iconSpinnerVariants`, `pxSizeMap`, `resolveSpeedDuration`
- **Types:** `BarsSpinnerProps`, `BaseSpinnerProps`, `DotShimmerSpinnerProps`, `DotWaveSpinnerProps`, `PulseSpinnerProps`, `SpinnerBarsProps`, `SpinnerCircleProps`, `SpinnerColor`, `SpinnerDotShimmerProps`, `SpinnerDotWaveProps`, `SpinnerDotsProps`, `SpinnerLoaderProps`, `SpinnerPinwheelProps`, `SpinnerProps`, `SpinnerPulseProps`, `SpinnerSize`, `SpinnerSpeed`, `SpinnerVariant`, `VariantSpinnerProps`
- **Functionality/Appearance:** Inline `role="status"` loading indicators: Lucide icons (`loader`, `loaderCircle`, `loaderPinwheel`), dot animations (`dotWave`, `dotShimmer`), concentric ring `pulse`, and equalizer `bars`. `SpinnerDots` and `SpinnerDotWave` are aliases for `"dotWave"`.
- **Props:** `variant?: "loader" | "loaderCircle" | "loaderPinwheel" | "dotShimmer" | "dotWave" | "pulse" | "bars"` (`"loaderCircle"`), `size?: "xs" | "sm" | "default" | "md" | "lg" | "xl" | "2xl"` (`"default"`), `color?: "current" | "muted" | ColorRole` (`"current"`), `speed?: "slow" | "normal" | "fast" | number` (`"normal"`), `label?: string` (`"Loading"`), `count?: number` (dots `3`, bars `4`), `rings?: number` (`pulse` `3`), `innerClassName?: string`.

#### Spinner Effects (7) & Widget (1)

> Shared color union: `SpinnerEffectColor = "current" | "muted" | "neutral" | ColorRole`. All render `role="status"` + `sr-only` label and honor `useReducedMotion()`.

| Kind   | Slug (`@codezeniths/zenui/spinner/<slug>`) | Export                              | Description & Visuals                                                                                                                                         | Own Props (`type`, default)                                                                                                                                                                                         |
| ------ | ------------------------------------------ | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Effect | `concentric-spinner`                       | `ConcentricSpinner`                 | 3 counter-rotating concentric circular border arcs (outer `1x`, middle `0.68x` rev, inner `0.38x`).                                                           | `size?=48`, `strokeWidth?=2.5`, `color?="primary"`, `outerColor?`, `middleColor?`, `innerColor?`, `speed?=2`, `label?="Loading"`                                                                                    |
| Effect | `dots-ring-spinner`                        | `DotsRingSpinner`                   | Polar ring of dots pulsing in sequential scale/opacity wave.                                                                                                  | `size?=48`, `dotSize?=6`, `dotCount?=8`, `color?="current"`, `duration?=1.4`, `label?="Loading"`                                                                                                                    |
| Effect | `liquid-wave-spinner`                      | `LiquidWaveSpinner` (+ `TextMorph`) | Memoized circular SVG vessel with dual rising waves + blur-morphing cycling phrases.                                                                          | `size?: "sm" \| "md" \| "lg"` (`"md"`), `color?="primary"`, `waveColor?`, `words?`, `interval?=2200`, `hideText?=false`, `label?="Loading"`                                                                         |
| Effect | `motion-loader`                            | `MotionLoader`                      | 17 procedural modes (`spinner`, `dots`, `bars`, `dot-matrix`, `dither`, 5 `ascii*`, `morph`, `comet`, `scramble`, `metaballs`, `newton`, `helix`, `percent`). | `variant?="spinner"`, `size?=32`, `speed?=1`, `color?="current"`, `scrambleText?="LOADING"`, `label?="Loading"`                                                                                                     |
| Effect | `orbital-spinner`                          | `OrbitalSpinner`                    | 3 counter-rotating single-edge planetary arc rings with optional directional message.                                                                         | `size?=56`, `strokeWidth?=2`, `color?="primary"`, `outerColor?`, `middleColor?`, `innerColor?`, `message?`, `messagePlacement?="bottom"`, `speed?=1.2`, `label?="Loading"`                                          |
| Effect | `pulse-arc-spinner`                        | `PulseArcSpinner`                   | Counter-rotating dual arcs with bespoke preset geometry/icon per role (`inline` or `overlay` stage).                                                          | `color?: ColorRole \| "neutral"` (`"primary"`), `accentColor?`, `mode?: "inline" \| "overlay"` (`"inline"`), `icon?`, `size?=20`, `speed?`, `heading?`, `steps?`, `stepInterval?=1400`, `showSteps?=true`, `label?` |
| Effect | `spark-spinner`                            | `SparkSpinner`                      | Pure-CSS rotating 8-petal alternating starwave; pauses automatically under reduced motion.                                                                    | `size?=24`, `color?="current"`, `duration?=1400` ms, `playState?: "running" \| "paused"` (`"running"`), `label?="Loading"`                                                                                          |
| Widget | `status-spinner`                           | `StatusSpinner`                     | Async state morphing SVG indicator transitioning spin arc → check / X / ! with optional countdown ring.                                                       | `status?: "loading" \| "success" \| "error" \| "warning"` (`"loading"`), `variant?: "morph" \| "pathDraw" \| "elasticPop" \| "flipStamp"` (`"morph"`), `size?=18`, `color?`, `label?`, `countdownProgress?`         |

---

### Toast

- **Import:** `@codezeniths/zenui/toast`
- **Named exports:** `Toaster`, `toast`, `useToast`, `buildToastOptions`, `createToastStyle`, `syncToasterDefaults`, `getColorCloseStyles`, `getColorIcon`, `getColorProgressColor`, `TOAST_COLOR_TOKENS`, `toastVariants`
- **Types:** `CustomToastOptions`, `ToastColor`, `ToastColorTokens`, `ToastFunction`, `ToastPosition`, `ToastPromiseData`, `ToastVariant`, `ToastVariantProps`, `ToasterProps`
- **Functionality/Appearance:** Wraps `sonner` with semantic styling (`z-toast`), default `4000ms` duration, 5 variants (`subtle`, `tint`, `glass`, `left-accent`, `solid`), 18 colors (`"neutral" | ColorRole`), frosted close chip (`top-left`/`top-right`), and imperative `toast` helpers (`.default`, `.success`, `.error`, `.warning`, `.info`, `.promise`, `.dismiss`, `.loading`, `.custom`, `.subtle`, `.tint`, `.glass`, `.solid`, `.leftAccent`).
- **Props (`ToasterProps`):** `theme?: "light" | "dark" | "system"` (`"system"`), `variant?: "subtle" | "tint" | "glass" | "left-accent" | "solid"` (`"tint"`), `position?: "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"` (`"top-right"`), `closeButtonPosition?: "top-left" | "top-right"` (`"top-right"`), `className?: string`. (`CustomToastOptions` adds `variant?`, `color?` to Sonner `ExternalToast`.)

#### Toast Widget (1)

##### MorphToast

- **Import:** `@codezeniths/zenui/toast/morph-toast`
- **Exports:** `MorphToast`, `MORPH_AUTO_COLLAPSE_OFFSET`, `MORPH_AUTO_EXPAND_DELAY`, `MORPH_BLUR_RATIO`, `MORPH_DEFAULT_ROUNDNESS`, `MORPH_DEFAULT_TOAST_DURATION`, `MORPH_DURATION_MS`, `MORPH_DURATION_S`, `MORPH_HEADER_EXIT_MS`, `MORPH_HEIGHT`, `MORPH_MIN_EXPAND_RATIO`, `MORPH_PILL_PADDING`, `MORPH_REGION_SIGMA`, `MORPH_SWAP_COLLAPSE_MS`, `MORPH_TOAST_COLOR_ROLES`, `MORPH_TOAST_COLORS`, `MORPH_WIDTH`, `getMorphAccentEdge`, `getMorphExpandEdge`, `getMorphPillAlign` _(note: `MORPH_SPRING` is internal and not exported)_; types `MorphToastAction`, `MorphToastAutopilot`, `MorphToastColor`, `MorphToastProps`, `MorphToastState`, `MorphToastVariant`.
- **Functionality/Appearance:** Physics-driven morphing toast (`350px` wide, `40px` pill expanding via SVG gooey metaball filter + Motion springs on `autopilot`/hover/click, wrapped in `<MotionConfig reducedMotion="user">`). `aria-live="assertive"` for `destructive` else `"polite"`. Supports `subtle`, `tint`, `glass`, `solid`, and `direction-accent` (glowing curved corner edge). Auto-detects parent Sonner position.
- **Props:** `id: string | number` (req), `title?: ReactNode`, `description?: ReactNode`, `variant?: "subtle" | "tint" | "glass" | "solid" | "direction-accent"` (`"tint"`), `color?: "neutral" | ColorRole`, `state?: "success" | "loading" | "error" | "warning" | "info" | "action"`, `position?: ToastPosition`, `duration?: number | null` (`6000`), `icon?: ReactNode | null`, `roundness?: number` (`16`), `autopilot?: boolean | { expand?: number; collapse?: number }` (`true`), `action?: { label: string; onClick: () => void }`, `closeButton?: boolean` (`true`), `refreshKey?: string`, `exiting?: boolean` (`false`), `onDismiss?: () => void`, `className?: string`.

---

## 8. Layout

Page structure, responsive grids, split panes, custom scrollbars, and atmospheric backgrounds. **6 components · 19 effects · 0 widgets.**

### AspectRatio

- **Import:** `@codezeniths/zenui/aspect-ratio`
- **Named exports:** `AspectRatio`, `ASPECT_RATIO_PRESETS`, `getAspectRatioPreset`
- **Types:** `AspectRatioPreset`, `AspectRatioProps`
- **Functionality/Appearance:** `@radix-ui/react-aspect-ratio` box locking intrinsic width-to-height ratio.
- **Props:** `preset?: "video" | "square" | "portrait" | "ultrawide" | "story"` (`16/9`, `1`, `3/4`, `21/9`, `9/16`; overrides `ratio`), `ratio?: number` (`16 / 9`).

---

### Background

- **Import:** `@codezeniths/zenui/background`
- **Named exports:** `Background`
- **Types:** `BackgroundProps`, `BackgroundVariant`
- **Functionality/Appearance:** Polymorphic isolated container (`relative isolate size-full overflow-hidden`) coordinating 14 surface/foreground token pairs (`background`, `inset`, `section`, `section-inset`, `sidebar`, `sidebar-inset`, `card`, `card-inset`, `dialog`, `dialog-inset`, `popover`, `popover-inset`, `glass`, `transparent`) plus optional perimeter vignette overlay.
- **Props** (extends `ComponentProps<"div">`): `variant?: BackgroundVariant` (`"background"`), `vignette?: boolean` (`false`), `asChild?: boolean` (`false`).

#### Background Effects (19)

> Shared unions: `PatternFade = "none" | "radial" | "top" | "bottom" | "edges" | "center" | "horizontal" | "vertical"`; `GridPatternVariant = "default" | "subtle" | "muted" | ColorRole`. Pure decorative backgrounds set `aria-hidden="true"`.

| Effect (`@codezeniths/zenui/background/<slug>`) | Export                   | Description & Motion / A11y                                                                                          | Key Own Props (`type`, default)                                                                                                                                                                           |
| ----------------------------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `animated-grid-pattern`                         | `AnimatedGridPattern`    | Full-bleed SVG grid with `ResizeObserver` living cells pulsing/relocating via seeded PRNG. Static under RM.          | `width?=40`, `height?=40`, `strokeDasharray?="0"`, `numSquares?=18`, `minDistance?=3`, `maxOpacity?=0.45`, `duration?=4`, `repeatDelay?=0.6`, `variant?="default"`, `fade?="none"`, `seed?=1`             |
| `background-beams`                              | `BackgroundBeams`        | 89 curved SVG spline tracks with animated SMIL gradient beams. Static under RM.                                      | `variant?: "default" \| ColorRole` (`"default"`), `trailLength?=0.05` (`0.03–0.25`), `speed?=1`, `pathOpacity?=0.2`, `colorFrom?`, `colorVia?`, `colorTo?`                                                |
| `background-paths`                              | `BackgroundPaths`        | 2D canvas 3-layer ribbon curves parted by pointer; `visibilitychange`/`IntersectionObserver` gated. Static under RM. | `children?` (default copy; `null` = bare), `variant?: "default" \| "subtle" \| "muted" \| ColorRole`, `count?=42`, `spread?=1`, `angle?=-8`, `speed?=1`, `interactive?=true`                              |
| `background-ripple-effect`                      | `BackgroundRippleEffect` | Radially masked grid launching CSS Euclidean shockwave ripples on cell click. Disabled under RM.                     | `rows?`, `cols?`, `cellSize?=56`, `speed?=1`, `pulseOnChange?=false`, `borderColor?`, `fillColor?`, `variant?: "default" \| "subtle" \| ColorRole`                                                        |
| `canvas-reveal-effect`                          | `CanvasRevealEffect`     | Three.js / R3F GLSL3 WebGL dot-matrix radial reveal shader; theme-synced. Frozen at `t=12` under RM.                 | `variant?: "default" \| ColorRole`, `animationSpeed?=0.6`, `opacities?`, `colors?: number[][]`, `dotSize?=3`, `totalSize?=5`, `showGradient?=true`, `replayKey?=0`                                        |
| `dot-field`                                     | `DotField`               | Interactive halftone dot spring lattice membrane (swipe wake + click shockwave). Static under RM.                    | `children?` (default copy; `null` = bare), `variant?: "default" \| "subtle" \| "muted" \| ColorRole`, `spacing?=16`, `interactive?=true`, `seed?=7`                                                       |
| `dot-pattern`                                   | `DotPattern`             | Repeating SVG dot grid with optional `glow` scattering up to 260 pulsing `motion.circle`s. Static under RM.          | `width?=24`, `height?=24`, `cx?=1`, `cy?=1`, `cr?=1.25`, `variant?: "default" \| "subtle" \| "muted" \| ColorRole`, `fade?="none"`, `glow?=false`                                                         |
| `grid-pattern`                                  | `GridPattern`            | Static geometric SVG line grid with optional dashed strokes and highlighted `[col, row]` squares.                    | `width?=40`, `height?=40`, `squares?: [number, number][]`, `strokeDasharray?="0"`, `dashed?=false`, `variant?="default"`, `fade?="none"`                                                                  |
| `ink-background`                                | `InkBackground`          | WebGL2 fluid-ink simulation bleeding headline text on pointer move (`sr-only` text; static fallback).                | `text?="Write freely."`, `variant?: "default" \| ColorRole`, `accent?`, `children?`, `interactive?=true`                                                                                                  |
| `interactive-grid`                              | `InteractiveGridPattern` | Interactive SVG cell grid highlighting hovered cells with fast-in / slow-fade transition.                            | `width?=40`, `height?=40`, `squares?: [number, number]`, `variant?="default"`, `fade?="none"`, `lineClassName?`, `squaresClassName?`                                                                      |
| `light-rays`                                    | `LightRays`              | Volumetric blurred downward light beams swaying softly in both modes. Static under RM.                               | `variant?: "default" \| "subtle" \| ColorRole`, `count?=7`, `color?`, `blur?=36`, `speed?=12`, `length?="100%"`                                                                                           |
| `mask-container`                                | `MaskContainer`          | Pointer-tracking circular SVG mask revealing semantic-colored `revealText` layer. Snaps under RM.                    | `children?`, `revealText?`, `variant?: "default" \| ColorRole`, `size?=0`, `revealSize?=480`, `maskImage?`, `revealClassName?`                                                                            |
| `noise-texture`                                 | `NoiseTexture`           | Static procedural SVG film grain (`feTurbulence fractalNoise`).                                                      | `frequency?=0.65`, `octaves?=4`, `slope?=0.22`, `noiseOpacity?=0.52`, `fade?="none"`                                                                                                                      |
| `retro-grid`                                    | `RetroGrid`              | Scrolling WebGL 3D synthwave perspective grid (token CSS 3D fallback) + horizon glow. Frozen at `t=0` under RM.      | `angle?=65` (`1–89`), `anglePreset?: "shallow" \| "standard" \| "steep" \| "extreme"`, `cellSize?=60`, `speed?=1`, `opacity?=0.65`, `variant?`, `horizonGlow?=true`                                       |
| `ripple`                                        | `Ripple`                 | Concentric expanding CSS border rings with vertical fade mask. RM handled in `background.css`.                       | `mainCircleSize?=210`, `mainCircleOpacity?=0.34`, `numCircles?=8`, `variant?: "subtle" \| "foreground" \| ColorRole` (`"primary"`)                                                                        |
| `shape-hero`                                    | `ShapeHero`              | Full hero `<section>` with grabbable/throwable 2D rigid-body physics capsules. Pre-settled under RM.                 | `eyebrow?`, `title?`, `description?`, `actions?`, `as?: "h1" \| "h2" \| "h3" \| "p"` (`"h1"`), `variant?`, `shapes?`, `fill?=0.3`                                                                         |
| `spotlight`                                     | `Spotlight`              | Mirrored left/right clusters of 3 angled radial light cones swaying via Motion. Static under RM.                     | `variant?: "default" \| "subtle" \| ColorRole`, `gradientFirst?`, `gradientSecond?`, `gradientThird?`, `translateY?=-350`, `width?=560`, `height?=1380`, `smallWidth?=240`, `duration?=8`, `xOffset?=100` |
| `striped-pattern`                               | `StripedPattern`         | Static SVG diagonal hatched stripe repeat pattern (`left`/`right`).                                                  | `direction?: "left" \| "right"` (`"left"`), `width?=10`, `height?=10`, `strokeWidth?=0.75`, `variant?: "default" \| "subtle" \| "muted" \| ColorRole`, `fade?="none"`                                     |
| `topo-background`                               | `TopoBackground`         | 2D canvas marching-squares topographic contours; hover raises Gaussian hill, click ripples. Static under RM.         | `children?` (default copy; `null` = bare), `variant?: "default" \| "subtle" \| "muted" \| ColorRole`, `interval?=0.07`, `speed?=1`, `interactive?=true`, `seed?=26`, `labels?=true`                       |

---

### Container

- **Import:** `@codezeniths/zenui/container`
- **Named exports:** `Container`, `containerVariants`
- **Types:** `ContainerAlign`, `ContainerBaseProps`, `ContainerBorder`, `ContainerGutter`, `ContainerOwnProps`, `ContainerPaddingY`, `ContainerProps`, `ContainerRadius`, `ContainerSize`, `ContainerTag`, `ContainerVariant`, `ContainerVariantProps`
- **Functionality/Appearance:** Polymorphic width/gutter/surface container (`@container/container`, Radix `Slot` via `asChild`) with 21 surface/semantic variants (`default`, `transparent`, `background`, `inset`, `section`, `section-inset`, `sidebar`, `sidebar-inset`, `card`, `card-inset`, `dialog`, `dialog-inset`, `popover`, `popover-inset`, `glass`, `primary`, `secondary`, `success`, `warning`, `destructive`, `info`).
- **Props:** `as?: "div" | "section" | "main" | "nav" | "aside" | "article" | "header" | "footer" | "form" | "span" | "figure"` (`"div"`), `asChild?: boolean` (`false`), `size?: "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "default" | "2xl" | "3xl" | "prose" | "full" | "screen"` (`"default"`), `gutter?: "none" | "tight" | "default" | "relaxed" | "loose"` (`"default"`), `paddingY?: "none" | "compact" | "default" | "section" | "spacious"` (`"none"`), `align?: "center" | "start" | "end" | "stretch"` (`"center"`), `variant?: ContainerVariant` (`"default"`), `border?: "none" | "all" | "top" | "bottom" | "y" | "x" | "subtle" | "strong"` (`"none"`), `radius?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "full"` (`"none"`), `containerQuery?: boolean` (`true`).

---

### Grid

- **Import:** `@codezeniths/zenui/grid`
- **Named exports:** `Grid`, `GridItem`, `GridBento`, `BentoCard`, `gridItemVariants`, `gridVariants`
- **Types:** `BentoCardProps`, `BentoVariant`, `GridBentoProps`, `GridCols`, `GridGap`, `GridItemProps`, `GridProps`
- **Functionality/Appearance:** Responsive CSS Grid primitives (`Grid`, intrinsic `autoFit` tracks, 3-column default `GridBento`) and `BentoCard` (`bg-card border-line hover:border-control rounded-xl p-6`).
- **Props:**
  - `Grid` / `GridBento`: `cols?: 1 | 2 | 3 | 4 | 5 | 6 | 12 | "none"` (`Grid`: `1`; `GridBento`: `3`), `gap?: "none" | "xs" | "sm" | "md" | "lg" | "xl"` (`"md"`), `flow?: "row" | "col" | "dense" | "rowDense" | "colDense"`, `align?: "start" | "center" | "end" | "stretch"`, `autoFit?: boolean`, `minItemWidth?: string` (`"260px"`).
  - `GridItem`: `colSpan?: 1–12 | "full"`, `rowSpan?: 1–6 | "full"`, `bento?: "default" | "wide" | "tall" | "featured"`.
  - `BentoCard`: `bento?` (`"default"`), `title?: ReactNode`, `description?: ReactNode`, `graphic?: ReactNode`, `action?: ReactNode`.

---

### Resizable

- **Import:** `@codezeniths/zenui/resizable`
- **Named exports:** `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`, `resizableHandleVariants`
- **Types:** `ResizableHandleProps`, `ResizablePanelGroupProps`, `ResizablePanelProps`
- **Functionality/Appearance:** Split-pane layout wrapping `react-resizable-panels` (`Group`, `Panel`, `Separator`). `ResizableHandle` renders a `1px` `bg-line` divider with expanded hit target shifting to `bg-primary` on hover, optional tactile pill grip (`withHandle`), keyboard resize, and `focus-visible:outline-halo`.
- **Props:** `ResizablePanelGroup` (`orientation?: "horizontal" | "vertical"` (`"horizontal"`), `direction?` alias); `ResizablePanel` (`PanelProps`); `ResizableHandle` (`withHandle?: boolean` (`false`)).

---

### Scrollable

- **Import:** `@codezeniths/zenui/scrollable`
- **Named exports:** `ScrollArea`, `ScrollAreaCorner`, `ScrollAreaThumb`, `ScrollAreaViewport`, `ScrollBar`, `scrollBarVariants`
- **Types:** `ScrollAreaCornerProps`, `ScrollAreaProps`, `ScrollAreaThumbProps`, `ScrollAreaViewportProps`, `ScrollBarProps`
- **Functionality/Appearance:** Custom-scrollbar viewport wrapping `@radix-ui/react-scroll-area` (`10px` track, rounded-full `bg-line hover:bg-control` thumb). `ScrollArea` auto-composes `Viewport`, vertical `ScrollBar`, and `Corner`.
- **Props:** `ScrollArea` (`scrollbarClassName?: string`, `onScroll?: UIEventHandler<HTMLDivElement>`); `ScrollBar` (`orientation?: "vertical" | "horizontal"` (`"vertical"`)); others forward corresponding Radix primitive props.

---

## Source Notes & Known Quirks

Documented directly from source verification so consumers aren't surprised:

- **`text-hover-effect`:** `textTransform` is accepted in `TextHoverEffectProps` but unused in render.
- **`video-text`:** `dominantBaseline` defaults to `"central"` in implementation (its JSDoc comment mentions `"middle"`).
- **`card-spotlight`:** `animationSpeed` defaults to `2.5` in implementation (its JSDoc comment mentions `4`).
- **`scale-carousel`:** `minScale` defaults to `0.84` on the React wrapper (the underlying Embla plugin defaults to `0.75`).
- **`progress-loader`:** `animationDuration` is declared on `ProgressBarProps` but unused inside `ProgressBar`.
- **`otp-input`:** `otpSlotVariants` defines `sm`/`md`/`lg`, though `OtpSlot` calls `otpSlotVariants()` without exposing a `size` prop.
- **`marking-menu`:** Does not currently check `prefers-reduced-motion`.
- **`morph-toast`:** `MORPH_SPRING` is internal to `morph-toast.tsx` and not exported.
- **`fluid-theme-toggle`:** Hosts and re-exports the separate `FluidLiquidToggle` widget from `_fluid-liquid-toggle.tsx`.
