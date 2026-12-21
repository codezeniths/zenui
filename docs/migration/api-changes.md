# ZenUI Migration API Changes

Tracking intentional breaking changes and cleanups made when porting components from `reference/web` into `@codezeniths/zenui`.

---

## Wave 1 (Completed)

### `core/typography`

- Removed legacy `Object.assign` composite attachment (`Typography.H1`, `Typography.Code`, etc.); all semantic components (`Typography`, `H1`, `H2`, `H3`, `H4`, `P`, `Blockquote`, `Lead`, `Large`, `Small`, `Muted`, `InlineCode`, `Kbd`, `Strong`, `Em`, `Mark`, etc.) are exported explicitly by name from `@codezeniths/zenui/typography` and `@codezeniths/zenui`.
- Removed `stories/` and `effects/` re-exports from `index.ts`.
- Expanded color variant matrix to explicitly support ZenUI `-ink`, `-ink-muted`, `-ink-subtle`, `-foreground`, solid, and neutral tokens without opacity modifiers.
- Scrubbed `Nightglass` / `@nexync` references.

### `inputs/label`

- Removed `./label-stage` and wildcard `export *` from `index.ts`; explicitly exported `Label`, `labelVariants`, and public types.
- Fixed shared helper documentation and scrubbed `Nightglass` / `@nexync` references.

---

## Wave 2 (Completed)

### `core/button`

- Removed `danger` color/variant alias; standardized strictly on `destructive` and added `destructive-tint` alongside status tints (`success-tint`, `warning-tint`, `info-tint`, `primary-tint`, `secondary-tint`).
- Removed legacy `Object.assign` (`Button.Group`) in favor of explicit named exports (`Button`, `ButtonGroup`, `ButtonSpinner`).
- Replaced arbitrary opacity modifiers on tint/glass edges with paired ZenUI semantic tokens (`bg-*-subtle`, `border-control`, `hover:bg-*-muted`).
- Added missing `data-slot="button"`, `data-slot="button-group"`, and `data-slot="button-spinner"`; replaced `<div>` icon wrappers inside `<button>` with `<span aria-hidden="true">`.
- Removed `./effects` and `./actions` coupling from `index.ts` (effects and `widgets/` ship in Phase 3).

### `core/avatar`

- Replaced `AvatarRoot` + `Object.assign` default export with explicit named exports (`Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarStatus`, `AvatarGroup`).
- Replaced `rounded-[inherit]` and `text-[10px]` with static `GROUP_SHAPE_RING_MAP` and `text-kbd`, and paired `bg-section` with `text-section-foreground` / `text-section-foreground-muted`.

### `core/icon`

- Replaced `Object.assign(IconRoot, { Tag: TagIcon })` with explicit named `Icon` export and removed project-specific `TagIcon` / `TAG_ICON_MAP` / `getTagIconComponent`.

### `core/accordion`

- Added `"use client"`, flattened exports without `Object.assign`, replaced `<div>` inside `AccordionTrigger` button with `Typography` + `<span aria-hidden="true">`, and registered `accordion.css` in `src/styles/components.css`.

### `feedback/progress` & `feedback/circular-progress`

- Renamed color prop from `role` -> `color` so progressbar components do not shadow WAI-ARIA `role="progressbar"`.
- Removed `secondary` bar fill/stroke role where `--secondary` blends with `--inset` track; replaced `text-[8px]`/`text-[10px]` with `text-fineprint`/`text-xs` and arbitrary `transition-[stroke-dashoffset]` with `transition-all`.
- Registered `progress.css` indeterminate keyframe animation in `src/styles/components.css` and auto-wired `aria-labelledby` when `Progress` receives a visual `label`.

---

## Wave 3 (Completed)

### `core/badge`

- Replaced `Object.assign(BadgeRoot, ...)` with explicit named exports (`Badge`, `BadgeDot`, `TopicBadge`, `BADGE_COLORS`, `BADGE_DOT_COLORS`).
- Replaced raw `<span>`/`<div>` wrappers with `Typography as="span" variant="unstyled" color="inherit"` and `<span aria-hidden="true">`.
- Removed semantic opacity borders (`border-*/30`, `border-*/35`, `bg-card/80`, `hover:bg-black/15`) and arbitrary sizes (`text-[10px]`, `text-[11px]`, `stroke-[2.5]`).

### `others/background`

- Decoupled `./effects/noise-texture` (`noise` prop removed from base; moves to Phase 3 `effects/`) and dropped arbitrary `[mask-image:...]` gradient utilities.
- Replaced unknown `--canvas` with `--background` via `.background-vignette` inset shadow and `z-1` with `z-base`.

### `core/collapsible`

- Added `"use client"`, flattened exports (`Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`), and registered `collapsible.css`.

### `overlay/alert`

- Added `"use client"`, renamed `role` prop -> **`color`** (matching `Progress`/`CircularProgress`/`Badge` so WAI-ARIA `role="alert"` is not shadowed), dropped `nightglass` variant alias (kept `glass`), and replaced `Alert.*` attachments with explicit named exports.
- Replaced raw `<details>`/`<summary>` + `"▶"` in `AlertDetails` with composed `Collapsible` + Lucide `ChevronRight`, and replaced raw `<button>` in `AlertClose` with `Button variant="unstyled" size="unstyled"`.
- Eliminated `as any` CSS var casts, `z-10`, opacity modifiers, and arbitrary `grid-cols-[auto_1fr]`; registered `alert.css`.

### `overlay/tooltip`, `overlay/sheet`, `overlay/drawer`

- Added `"use client"`, flattened exports, removed `TooltipArrow.displayName` attachment and `as any` SSR shim in `Drawer`, and dropped `nightglass` variant aliases from `Sheet` & `Drawer` (kept `glass`).
- Replaced opacity border/stroke/inset utilities, `max-w-[100vw]`, `text-[10px]`, and `stroke-[1.5]`/`stroke-[1.2]`; moved `max-height: 85vh` to `drawer.css`.

### `navigation/nav`, `navigation/navigation-menu`, `feedback/navigation-progress-bar`

- Decoupled `SplitNav` / `MorphicNav` from `Nav` base; flattened exports across all three components.
- Moved Radix viewport sizing & diamond offset to `navigation-menu.css` and dropped `z-1` / arbitrary `calc()` brackets.
- Added `"use client"` to `NavigationProgressBar`, renamed `aurora`/`brand-gradient` with `secondary` stop to `primary` / `accent` / `teal` backed by `navigation-progress-bar.css` without `linear-gradient()` literals.

## Wave 4 (19 families)

### `inputs/input`, `inputs/textarea`, `inputs/checkbox`, `inputs/switch`, `inputs/radio`, `inputs/select`, `inputs/slider`, `inputs/toggle`, `inputs/otp-input`, `inputs/signature-pad`

- Flattened all exports (dropped compound `Comp.Sub = ...` attachments); fixed `has-data-checked:` -> `has-[[data-state=checked]]:` on `CheckboxCard` / `RadioGroupCard` / `RadioGroupPill`.
- Removed unchecked `text-primary` / `text-primary-foreground` from `bg-field` bases on `radioItemVariants` and `checkboxVariants`.
- Registered `select.css` in `src/styles/components.css`; omitted `containerClassName` from `OTPInput` base prop type for `exactOptionalPropertyTypes`.
- Forwarded `aria-label`, `aria-labelledby`, and `aria-describedby` from `Slider` directly onto `SliderPrimitive.Thumb` so `role="slider"` always carries an accessible name.
- Fixed `SignaturePad` React 19 refs (`useEffect` for `latest.current` and `tickRef`), moved `onKeyDown` onto focusable `<canvas>`, and moved state descriptions into `aria-label` (avoiding invalid ARIA attributes on `role="img"`).

### `core/separator`, `layout/scrollable`, `layout/aspect-ratio`, `layout/grid`, `layout/resizable`

- Removed `gradient` variant from `Separator` (kept `default | subtle | strong | dashed`); registered `grid.css` in `src/styles/components.css`.

### `others/calendar`, `overlay/hovercard`

- Removed `Calendar.DayButton` attachment, wired `navButtonVariant` (`default | secondary | outline | ghost`), replaced `z-10` -> `z-raised`, `text-[11px]` -> `text-xs`, and prefixed `zen-day-*` selectors.
- Added `"use client"` and flattened `HoverCard` exports with `shadow-float`.

### `feedback/toast`

- Decoupled all `morph` effect coupling from base `Toaster` / `use-toast.ts` (deferred to Phase 3).
- Renamed `nightglass` -> `glass` (D1), `accent-left` -> `left-accent` (`toast.leftAccent`), and `role` -> `color`; removed `nightglass` aliases and `any` casts in `use-toast.ts`.
- Prefixed all custom toast class hooks with `zen-toast*`, replaced raw `linear-gradient()` / `rgba()` / `z-55` / `--radius-*` in `toast.css` with semantic tokens and local custom properties, and registered `toast.css` in `src/styles/components.css`.

### `feedback/progress-loader`

- Stripped `./effects` and `motion/react` coupling from Phase 1 base (D6); replaced `useReducedMotion` with `useSyncExternalStore`, derived shimmer state during render, and composed `Collapsible`, `Button`, and `Typography`.
- Replaced `bg-skeleton` -> `bg-highlight`, `via-white/35` / `bg-linear-to-r` / arbitrary glows with `progress-loader.css` (`zen-progress-shimmer`, `zen-progress-pulse`), renamed `fill` -> `fillClass`, switched `neutral` fill to `bg-section text-section-foreground`, and registered `progress-loader.css` in `src/styles/components.css`.
- Forwarded `aria-label` / `aria-labelledby` / `aria-describedby` onto the `role="progressbar"` node in `ProgressBar` and passed `aria-label={headerTitle}` from `MultiStepLoader`.

## Wave 5 (10 families)

### `core/card`, `overlay/dialog`, `overlay/alert-dialog`, `overlay/popover`, `inputs/field`

- Flattened all exports across Wave 5 (removed compound `Comp.Sub = ...` assignments); added `"use client"` to interactive overlay and input primitives.
- Stripped effect rules (`shine-border`, `gradient-hover-border`, `card-perspective-*`) from `card.css` (deferred to Phase 3); moved card spacing, header grid adaptation, footer radius, and media clipping into `card.css` and registered `card.css` in `src/styles/components.css`.
- Composed `Typography` inside `CardTitle`, `CardDescription`, `PopoverTitle`, `PopoverDescription`, `DialogClose`, `FieldDescription`, `FieldError`, and `FieldRequiredIndicator`; replaced raw `<ul>`/`<li>` in `FieldError` with a `div` stack.
- Moved `Dialog` viewport sizing and `scrollMode` rules (`max-height: 85vh`) into `dialog.css` and registered `dialog.css` in `src/styles/components.css`; added `shadow-dialog` / `shadow-float` and replaced opacity borders with `border-control` / `border-primary`.

### `inputs/input-group`, `inputs/phone-input`, `inputs/upload-input`, `feedback/rating`, `others/table`

- Replaced `Select.*` compound references in `PhoneInput` with flat exports; moved dropdown sizing into `phone-input.css` and registered `phone-input.css` in `src/styles/components.css`.
- Made `UploadDropzone` and `UploadAvatar` keyboard-accessible (`role="button"`, `tabIndex={0}`, `Enter`/`Space`), wired `maxSizeMB` filtering, replaced raw hover gradient with `bg-scrim backdrop-blur-xs`, replaced opacity-tinted utilities with semantic tokens, and changed placeholder initials from `"NX"` to `"AV"`.
- Replaced `<Icon />` / `<EmptyIcon />` JSX with `createElement` in `RatingItem` (for `react-hooks/static-components`) and updated `aria-label` to use dynamic `max`.
- Removed opacity surface modifiers (`bg-inset/40`, `bg-section/60`, `bg-inset/60`) from `Table` in favor of solid tokens (`bg-inset`, `bg-section`, `bg-highlight`).

## Wave 6 (21 Families)

- `feedback/spinner`: Registered `spinner.css` with `.zen-spinner-*` classes; uses `createElement` for `Icon` and `z-raised`.
- `feedback/loader`: Pure SVG concentric arcs with zero CSS gradients or masks.
- `feedback/carousel`: Decoupled `effect` prop coupling (D6); uses `Button variant="unstyled" size="unstyled"` and registered `carousel.css`.
- `feedback/skeleton`: Pure CSS-only base with zero `motion/react` dependency (D6); registered `skeleton.css`.
- `feedback/scroll-progress`: Uses `z-top-loader`; removed `brand-gradient`/`aurora`/`rainbow` and arbitrary glows (D2). Variants: `primary | accent | teal | subtle | success | warning | destructive | info`.
- `layout/container`: Registered `container.css` for `--container-gutter` / `--container-py`.
- `navigation/breadcrumb`, `navigation/context-menu`, `navigation/dropdown-menu`, `navigation/menubar`, `navigation/command-menu`, `navigation/pagination`: Flattened all exports; tokenized surface/content pairings and shadows.
- `navigation/dock`: Decoupled `FloatingDock` / `ToolDock` for Phase 3 (D4); base exports pure `Dock` and `DockItem`.
- `navigation/stack-panel`, `navigation/tabs`: Flattened exports; `StackPanelRow` uses `Button variant="unstyled" size="unstyled"`; `Tabs` uses `border-control`.
- `navigation/marking-menu`: Updated ref/callback handling for React 19; uses `createElement` and Tailwind scale utilities.
- `navigation/stepper`: Pure CSS-only base with zero `motion/react` or `effect` coupling (D6); keyboard-accessible `Button` steps; variants `default | inline | segmented | cards | dots`.
- `inputs/datetime-picker`: Flattened exports (removed `DatePicker.Range`, `TimePicker.Wheel`, `TimePicker.TimeWheel`, `DateTimePicker.Date`, etc.). Replaced `--scrollbar-thumb` with `--line` (D7), moved widths into `datetime-picker.css`, replaced `linear-gradient` wheel mask with distance-based opacity falloff, and moved React 19 ref updates into `useEffect`. Added default `aria-label` on calendar popovers.
- `inputs/location-input`: Moved dropdown/scroll sizing into `location-input.css`, derived controlled value without synchronous `setState` in `useEffect`, replaced `<div>` options with keyboard-accessible `Button variant="unstyled" size="unstyled" role="option"`, standardized `z-popover` and `text-xs`, and added `aria-label` on popover/listbox.
- `inputs/search-input`: Fixed `Badge role="warning"` -> `color="warning"`, moved floating/scroll widths into `search-input.css`, removed `setState` in `useEffect`, replaced clickable `<div>` options and typo banner with keyboard-accessible `Button variant="unstyled" size="unstyled"`, wrapped options in `role="listbox"`, fixed grouped active-state flag, and replaced `z-10`/`z-20`/`z-50` and opacity modifiers with semantic tokens.
- `others/theme-toggler`: Decoupled completely from `@nexync/design-theme` (D8); added `useOptionalTheme()` to `src/theme/theme-provider.tsx` with graceful standalone `localDark` fallback toggling `.dark` and `colorScheme`. Switched `mounted` and `prefersReducedMotion` to `useSyncExternalStore`. Removed duplicate `sr-only` text matching `aria-label`.

## Wave 7 (1 Family)

- `inputs/form`: Flattened all exports (removed `Object.assign` compound `Form.*` and `defineForm`'s `ScopedCompound`; removed `export * from "./types"`). Replaced `FormAlert`'s `role="destructive"` with `color="destructive"` matching ZenUI's `Alert` API and rendered `AlertTitle`/`AlertDescription`. Replaced `any` in `FormField` with typed `ControllerProps`, updated all 14 bound controls to import via `@/components/<domain>/<family>`, and replaced `text-[11px]` with `text-xs`.
