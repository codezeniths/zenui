# ZenUI Showcase — Visual System

**Brand:** Temporary identity powered by `showcase/src/brand/` (Vererafy logo & dynamic theme favicon, swapped cleanly from one folder).
**Mock Organization:** Northwind Labs · **Project:** `atlas-prod` · **Default Region:** Mumbai (`ap-south-1`).
**Source of truth:** `@codezeniths/zenui` tokens (`src/styles/colors.css`, `src/styles/typography.css`, `src/styles/z-index.css`, `src/theme/themes.ts`). Zero hardcoded colors, fonts, or shadows.

---

## 1. Character & Restraint

- **Calm, precise, confident.** Generous negative space does the work that decoration would.
- **Product, not catalogue.** No UI copy ever names a component, effect, widget, or library primitive (never write "Liquid Glass Card" or "Border Beam").
- **Consistent developer voice.** Short, concrete copy. Real-looking IDs, regions, latencies, SQL, HCL, and YAML — zero lorem ipsum, zero real customer brand logos.
- **One hero moment per screen.** At most one effect per family per page, and never two continuously moving elements side by side.

---

## 2. Layout & Width Ladder

Every page composes ZenUI `Container` and `Grid` primitives with explicit semantic widths:

| Context                                           | Container Width                                                                                                                                                                                                                                                                           | Layout Structure                                                                                                                                         |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Marketing pages (`/`, product, platform, company) | Centered `size="xl"` (`max-w-xl`? **Note:** check real width — ZenUI `Container` `size="xl"` is `max-w-xl`, i.e. `36rem`! Use `size="full"` + `max-w-6xl` / `max-w-7xl` inside `Container` where multi-column grids need desktop breathing room, or `size="2xl"`/`3xl` for narrow bands.) | Full-bleed section surface alternating `background` → `section`, content centered inside gutters (`px-4 sm:px-6 lg:px-8`).                               |
| Docs article (`/docs/postgres-quickstart`)        | `size="prose"` (`65ch`)                                                                                                                                                                                                                                                                   | `SplitNav` header · collapsible side tree · `prose` article column · sticky right-hand table of contents.                                                |
| Changelog (`/changelog`)                          | Single narrow column (`size="2xl"` / `max-w-2xl`)                                                                                                                                                                                                                                         | Dated release timeline with `ScrollProgress` bar at viewport top.                                                                                        |
| Auth (`/sign-in`, `/sign-up`)                     | Centered card (`440px–480px`)                                                                                                                                                                                                                                                             | Zero navigation chrome. Logo top, single elevated card, theme/mode controls in top-right corner.                                                         |
| Console (`/app/*`, `/onboarding`)                 | Full width (`size="full"`) beside collapsible sidebar                                                                                                                                                                                                                                     | Fixed/sticky left `bg-sidebar` rail (`Sheet` on `< md`), top bar with `Breadcrumb`, project switcher, `CommandPalette` (`portal={true}`), `AccountMenu`. |

> **Note on ZenUI `Container` widths:** Per `src/components/layout/container/container.variants.ts`, `Container` defines `2xs`–`3xl`, `prose`, `full`, and `screen` (no `4xl`–`7xl` variant). For wide marketing grids (e.g. `1200px` max width), compose `<Container size="full" gutter="default">` with an inner `mx-auto max-w-6xl` or `max-w-7xl` wrapper so multi-column bento grids and split heroes never get squeezed to `max-w-xl` (`576px`).

---

## 3. Spacing Scale (4px Base)

Single 4px Tailwind scale throughout (`1` = `4px`, `2` = `8px`, `3` = `12px`, `4` = `16px`, `6` = `24px`, `8` = `32px`, `12` = `48px`, `16` = `64px`, `24` = `96px`).

| Zone                 | Vertical Section Rhythm                                          | Panel Padding  | Grid Gap        |
| -------------------- | ---------------------------------------------------------------- | -------------- | --------------- |
| Marketing sections   | `py-16 sm:py-24` (breathes)                                      | `p-6 sm:p-8`   | `gap-6`         |
| Marketing hero       | `py-20 sm:py-28`, fades into `bg-background` before next section | —              | `gap-6`–`gap-8` |
| Docs                 | `py-10 sm:py-12`                                                 | `p-5` callouts | `gap-6`         |
| Console              | Compact (`space-y-6`)                                            | `p-4 sm:p-5`   | `gap-4`         |
| Tables & dense lists | `py-2.5`–`py-3` rows                                             | `px-4`         | —               |

---

## 4. Typography & Theme Fonts

- **Only** `font-sans`, `font-serif`, and `font-mono` (loaded via `@codezeniths/zenui/styles/fonts.css`). All 17 themes in `THEMES` supply their own font pairings.
- Use `<Typography>` (`as` + `variant`) and semantic tiers (`display`, `h1`–`h6`, `lead`, `paragraph`, `prose`, `subtext`, `label`, `caption`, `fineprint`, `code`, `kbd`, `data`).
- **One `display` headline (`<h1>`) per page.** Maintain logical heading hierarchy (`h1` → `h2` → `h3`) independent of visual size.
- **Mono (`font-mono` / `variant="data"` / `variant="code"`)** for: resource IDs (`orders-db`, `atlas-prod`), regions (`ap-south-1`), timestamps, latencies, IPs, ports, SQL/YAML/HCL/CLI snippets, keyboard hints, and invoice numbers.
- **Tabular numerals (`tabular-nums`)** on every metric card, table numeric column, uptime bar, and animated counter.

---

## 5. Surface Hierarchy & Stacking

Strictly follow `agents/surfaces.md` and `src/styles/colors.css` — never stack identical fills or borrow dialog colors for cards:

| Layer | Role                      | Surface         | Content                   | Recess             |
| ----- | ------------------------- | --------------- | ------------------------- | ------------------ |
| 0     | Page canvas               | `bg-background` | `text-foreground`         | `bg-inset`         |
| 1     | Band / strip              | `bg-section`    | `text-section-foreground` | `bg-section-inset` |
| 1     | Console rail              | `bg-sidebar`    | `text-sidebar-foreground` | `bg-sidebar-inset` |
| 2     | Panel / tile              | `bg-card`       | `text-card-foreground`    | `bg-card-inset`    |
| 3     | Modal / sheet / drawer    | `bg-dialog`     | `text-dialog-foreground`  | `bg-dialog-inset`  |
| 4     | Menu / dropdown / popover | `bg-popover`    | `text-popover-foreground` | `bg-popover-inset` |
| Input | Form controls             | `bg-field`      | `text-field-foreground`   | —                  |
| Hint  | Tooltips                  | `bg-tooltip`    | `text-tooltip-foreground` | —                  |

- **Borders:** `border-line` for structural hairlines and dividers; `border-control` for interactive control edges.
- **Hover & Selection:** `hover:bg-highlight` for neutral hovers; `bg-primary-subtle text-primary-ink` for active selection.
- **Backdrops & Elevation:** `bg-scrim` for modal overlays; `shadow-float` for floating nav/docks/popovers; `shadow-dialog` for dialogs. Glass is opt-in only (used on `/ai` `LiquidGlassCard` and `LiquidGlassTabs`).
- **Z-index:** Strictly follow `src/styles/z-index.css` tokens (`z-base`, `z-raised`, `z-header`, `z-dropdown`, `z-popover`, `z-scrim`, `z-dialog`, `z-nested-popover`, `z-command`, `z-alert`, `z-tooltip`, `z-toast`). Never use `z-max`.

---

## 6. Color Roles & Service Accents

Only the 17 real roles in `src/lib/cn.ts` (`COLOR_FAMILIES`) are permitted:
`primary`, `secondary`, `success`, `warning`, `info`, `destructive`, `rose`, `orange`, `amber`, `gold`, `olive`, `emerald`, `teal`, `cyan`, `indigo`, `violet`, `fuchsia`.

- **Main action:** `primary` (`bg-primary text-primary-foreground hover:bg-primary-emphasis`).
- **Status ONLY for status:** `success` (healthy / active / passed), `warning` (degraded / drift / approaching quota), `destructive` (down / failed / delete), `info` (syncing / provisioning / neutral notice). Always pair color with an icon or text label (never color alone).
- **Never** use `text-white`, raw hex/oklch values, default Tailwind palettes (`blue-*`, `purple-*`, `sky-*`, `slate-*`), or dark-mode overrides.

### Service Accent Mapping

> **Token gap flagged from `docs/showcase_plan.md`:** ZenUI has **no `blue`, `purple`, or `sky`** token roles. Below maps the 4 platform-engineering services to distinct existing `COLOR_FAMILIES` roles (pending Gate 2 confirmation):

| Service     | Accent Role                                     | Notes                                                                                    |
| ----------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Postgres    | `info`                                          | Matches brief.                                                                           |
| Redis       | `rose`                                          | Matches brief.                                                                           |
| Kafka       | `violet`                                        | Matches brief.                                                                           |
| RabbitMQ    | `orange`                                        | Matches brief.                                                                           |
| Storage     | `amber`                                         | Matches brief.                                                                           |
| Functions   | `cyan`                                          | Matches brief.                                                                           |
| Containers  | `indigo`                                        | Matches brief.                                                                           |
| Vector & AI | `fuchsia`                                       | Matches brief.                                                                           |
| Kubernetes  | `emerald` _(proposed; replaces missing `blue`)_ | Unused categorical role; visually distinct from `info` & `indigo`.                       |
| Terraform   | `gold` _(proposed; replaces missing `purple`)_  | Unused categorical role; visually distinct from `violet` & `amber`.                      |
| Delivery    | `teal`                                          | Matches brief.                                                                           |
| Network     | `olive` _(proposed; replaces missing `sky`)_    | Unused categorical role — or alternatively share `cyan`/`info` if you prefer cool tones. |

---

## 7. Motion & Backgrounds

- **Hero moment budget:** One hero/loud focal effect per viewport. At most one effect per component family per page (e.g. one `Tabs` effect, one `Card` effect, one `Carousel` effect, one `Background` effect).
- **No adjacent motion:** Never place two continuously animating elements side by side (e.g. a moving background next to a `MarqueeCarousel` or `WaveSpinner`).
- **Backgrounds:** Hero sections only (marketing, auth, 404). Every hero background fades smoothly into `bg-background` before the next section begins. **Zero backgrounds in `/app/*` or `/onboarding`.**
- **Auth restraint:** `/sign-in` uses quiet static `NoiseTexture`; `/sign-up` uses non-interactive, label-free faint `TopoBackground`.
- **Console motion:** Expresses state or deliberate action only (spinners for live loading/sync, `SlideToConfirm` for production apply/promote, `HoldButton` for delete, `StatusButton` for connection tests).
- **Reduced motion:** Every animated component/effect checks `prefers-reduced-motion` (known exception: `MarkingMenu` — always provide equivalent right-click/keyboard/button access in the data browser).
- **Heavy WebGL effects:** Lazy-load with `React.lazy` + `Suspense` and clean fallback surfaces: `CanvasRevealEffect`, `LiquidGlassCard`, `InkBackground`, `RetroGrid`, `FluidThemeToggle`.

---

## 8. Data Panel States

Every console data panel, table, and live product preview supports four explicit states via a consistent scenario state or mock loader:

1. **Loading:** Structural `Skeleton` matching row/card height (never a blank white box or layout jump). Special loaders (`GyroLoader`, `TileShiftLoader`, `MultiStepLoader`, etc.) reserved only where specified.
2. **Empty:** Calm icon + one-line explanation + single primary CTA (e.g. "No pipelines yet · Create pipeline").
3. **Error:** `Alert` with `destructive` role, concrete error code/message, and a working Retry action.
4. **Filled:** Real seeded `Northwind Labs` / `atlas-prod` data with consistent numbers across every page (tabular numerals, status badge + icon, inline tooltips for truncated IDs).

---

## 9. Theming & Brand Synchronization

- Theme state managed by `@codezeniths/zenui/theme` (`ThemeProvider` + `ThemeScript` from `@codezeniths/zenui/theme/script` using `THEMES` from `@codezeniths/zenui/theme/themes`).
- Applied on `<html>` (`data-theme="<id>"` and `.dark` class) so Radix portals (`Dialog`, `Popover`, `Sheet`, `Drawer`, `CommandPalette`, `Tooltip`, `ContextMenu`) inherit the exact active theme and mode.
- Zero flash on load via `ThemeScript` before React hydration.
- `showcase/src/brand/` holds `VererafyLogo`, `logo-tokens.css` (all 17 themes × light/dark), dependency-free `theme-favicon.ts`, and platform name constant in one place. Theme picker renders each theme's live-scoped logo inside `[data-theme="<id>"]`.
- Every route and lazy chunk is verified in **light and dark** mode on at least **3 themes** during Gate 4 and all **17 themes** on the slice pages during Gate 5.
