# ZenUI Showcase — Design Notes

Source-verified catalog of all **78 effects** and **30 widgets** (29 widget files; `FluidLiquidToggle` is re-exported from `theme-toggler/fluid-theme-toggle`) in `@codezeniths/zenui`, plus notes from the Nexync preview & Vererafy logo audit and key integration findings.

Loudness ratings:

- **Quiet** — ambient, restrained, safe next to dense reading or console UI.
- **Medium** — noticeable focal point; give it breathing room and pair with quiet neighbours.
- **Loud** — hero moment; max one per screen, never beside another continuously moving element.

---

## Nexync Preview & Vererafy Logo Audit

Reference path found at `C:\dev\Practice\bun-monorepo\nexync\tests\theme\preview` (note: one directory deeper under `theme/` than `tests/preview`).

### What works well (loose reference only)

- Live token-scoped 17-theme gallery (`data-theme` + `.dark` on preview cards) makes palette differences immediately legible.
- Dynamic SVG favicon synced on every theme and mode change (`syncThemeFavicon`).
- Multi-scenario switching (`normal`, `loading`, `empty`, `error`) keeps data panels honest across states.
- Clear elevation ladder (`background` → `section` → `card` → `inset`) and clean hairline borders.

### What does not work / should not be copied

- Preview shell chrome is cluttered with dev-tool switches (frame width, scenario, pinned overlays, route tabs) that feel like a theme inspector rather than a real infrastructure product.
- Hardcoded inline `text-[13px]` / `text-[11px]` sizes and raw CSS shadows (`--shadow-xs/sm/md/lg`) instead of ZenUI typography utilities and `shadow-float` / `shadow-dialog`.
- `ThemePicker` shows theme IDs and tiny 3-square swatches rather than each theme's logo, and uses raw `<button>` markup instead of ZenUI overlays/controls.
- `LandingPage` uses a hardcoded `"vererafy 4.18"` banner and fake customer names directly in layout code.
- `contrast.ts` pulls in `culori` solely to resolve CSS variables to hex for the favicon.

### Vererafy logo & favicon configuration

- `VererafyLogo` accepts `variant` (`"horizontal" | "horizontal-gradient" | "stacked" | "stacked-gradient" | "icon" | "wordmark"`) and `mono?: boolean`.
- Uses `useId()` to scope SVG `<linearGradient>`, `<radialGradient>`, and `<mask>` IDs so multiple logos on one page never collide (critical for the 17-theme picker).
- Styled strictly via 9 CSS custom properties in `logo-tokens.css`: `--logo-r0`, `--logo-g0`, `--logo-g1`, `--logo-g2`, `--logo-g3`, `--logo-g4`, `--logo-r1`, `--logo-r2`, `--logo-wordmark`.
- Selectors match `[data-theme="<id>"]` and `[data-theme="<id>"]:is(.dark, .dark *)` — identical to ZenUI's selector pattern and covering all **17** ZenUI `THEME_IDS` (`onyx` through `mint-circuit`).
- `syncThemeFavicon(themeId, mode)` resolves `--layer-0`, `--line` (both present in ZenUI `src/styles/colors.css`), and the 8 `--logo-*` gradient tokens to concrete hex strings, builds a self-contained SVG data URI (with `@media (prefers-color-scheme: dark)` when `mode === "both"`), and writes it to `<link id="app-favicon" rel="icon">`.

### Files needed to copy into `showcase/src/brand/` (and `public/`)

1. `C:\dev\Practice\bun-monorepo\nexync\tests\theme\preview\src\preview\ui\vererafy-logo.tsx` — logo component, `SYMBOL_PATHS`, `SYMBOL_GRADIENT`.
2. `C:\dev\Practice\bun-monorepo\nexync\tests\theme\logo-tokens.css` — note this sits **outside** `preview/` in the parent `tests/theme/` folder (served via a Vite plugin in the original app). All 34 blocks (17 themes × light/dark) match ZenUI.
3. `C:\dev\Practice\bun-monorepo\nexync\tests\theme\preview\src\preview\shell\theme-favicon.ts` — dynamic favicon builder. **Adapt** to drop the `culori` dependency by resolving CSS variables with `getComputedStyle` + a 1×1 `<canvas>` (same technique used inside ZenUI's `canvas-reveal-effect.tsx`), and type `mode` as `"light" | "dark" | "system"`.
4. `C:\dev\Practice\bun-monorepo\nexync\tests\theme\preview\public\favicon.svg` — static initial fallback before hydration/paint.
5. _(Not needed)_ `src/assets/logo/*.svg` (static non-tokenized exports) and `src/preview/audit/contrast.ts` (requires `culori`).

---

## Integration Notes & Library Findings (Read-Only)

Per ground rules, no ZenUI library files will be edited. Noteworthy constraints found while reading source and stories:

- **`MorphicNav` + `NavigationMenu`:** `MorphicNav` accepts only `{ name, href?, icon? }[]` and renders `<button>` elements directly with no `children` or dropdown slot. Radix `NavigationMenu` **cannot** sit inside `MorphicNav`'s pill bar; it must sit as a sibling inside the marketing header wrapper (or replace one link slot visually alongside the pill).
- **`VideoText`:** Requires a real video file. Stories point to external Wikimedia/MagicUI `.webm` URLs. For reliability, offline builds, and licensing, we should confirm whether to generate/ship a tiny self-made local `.webm`/`.mp4` or flag an external URL before building `/launch`.
- **`MarkingMenu`:** Does not currently check `prefers-reduced-motion` (known library quirk in `docs/components.md`).
- **Minor prop/JSDoc mismatches (do not rely on JSDoc defaults):**
  - `text-hover-effect`: `textTransform` prop is accepted but unused in render.
  - `video-text`: `dominantBaseline` defaults to `"central"` (JSDoc says `"middle"`).
  - `card-spotlight`: `animationSpeed` defaults to `2.5` (JSDoc says `4`).
  - `scale-carousel`: `minScale` defaults to `0.84` (plugin default `0.75`).
  - `progress-loader` (`ProgressBar`): `animationDuration` is declared but unused.
  - `otp-input`: `OtpSlot` does not expose a `size` prop even though `otpSlotVariants` defines `sm`/`md`/`lg`.
  - `morph-toast`: `MORPH_SPRING` is internal and not exported.
- **Heavy / WebGL / Canvas cleanup:** All WebGL effects (`CanvasRevealEffect`, `LiquidGlassCard`, `InkBackground`, `RetroGrid`, `FluidThemeToggle`) should be lazy-loaded and verified to dispose contexts/observers cleanly on route transitions.

---

## Effects & Widgets Catalog

### 1. Primitives — Button (7 effects, 9 widgets)

#### Button Effects

| Name                     | Import                                               | Look                                                                                   | Suited size & content                                               | Loudness | Cost / Limit / RM                                                        |
| ------------------------ | ---------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------ |
| `GradientButton`         | `@codezeniths/zenui/button/gradient-button`          | Concentric 1px gradient ring around dark/inset pill with corner sheen & inset glow.    | `md`/`lg` primary or secondary marketing CTA.                       | Medium   | Pure CSS. Hover opacity transition only.                                 |
| `HoverBorderGradient`    | `@codezeniths/zenui/button/hover-border-gradient`    | Pill with a blurred radial spotlight orbiting its hairline perimeter.                  | `md`/`lg` pricing or highlighted plan CTA.                          | Medium   | Interval-driven JS loop; pauses on hover, `asChild`, and RM.             |
| `InteractiveHoverButton` | `@codezeniths/zenui/button/interactive-hover-button` | Resting dot + label floods via circular `clip-path` and slides label + arrow on hover. | `md` CTA on product pages (1–3 words).                              | Medium   | Pure CSS. Disabled when loading/disabled; transitions off under RM.      |
| `PulsatingButton`        | `@codezeniths/zenui/button/pulsating-button`         | Solid button emitting an expanding aura or ripple ring behind it.                      | `md`/`lg` live-event or urgent single CTA (e.g., `/launch` stream). | Loud     | Pure CSS keyframes. Overlay hidden under RM. Keep to 1 per page.         |
| `RippleButton`           | `@codezeniths/zenui/button/ripple-button`            | Expands a radial wave from the pointer coordinates on click.                           | `md` wizard/onboarding confirm actions.                             | Quiet    | Lightweight DOM wave + timeout cleanup. Skips spawning under RM.         |
| `ShimmerButton`          | `@codezeniths/zenui/button/shimmer-button`           | Orbiting conic beam tucked inside a `0.05em` perimeter mask.                           | `lg` hero primary CTA on home page.                                 | Medium   | Pure CSS conic spin. Pauses automatically under RM.                      |
| `ShinyButton`            | `@codezeniths/zenui/button/shiny-button`             | Diagonal specular glint sweeping across text and `1px` border.                         | `md` docs/announcement CTA.                                         | Medium   | Framer Motion spring loop (`repeatDelay: 1.2s`). Sheen removed under RM. |

#### Button Widgets

| Name              | Import                                         | Look                                                                                       | Suited size & content                                                     | Loudness | Cost / Limit / RM                                                           |
| ----------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------- | -------- | --------------------------------------------------------------------------- |
| `AddToCartButton` | `@codezeniths/zenui/button/add-to-cart-button` | Primary pill morphing into an inline `- / qty / +` stepper.                                | `md` billing add-ons (seat/node/replica counts).                          | Quiet    | Motion `AnimatePresence`. Honors RM.                                        |
| `BellButton`      | `@codezeniths/zenui/button/bell-button`        | Rounded pill with pendulum bell icon and rolling odometer subscriber count.                | `default`/`compact`/`icon` status-page subscribe toggle.                  | Medium   | rAF double-pendulum + WAAPI flares. Honors RM.                              |
| `HoldButton`      | `@codezeniths/zenui/button/hold-button`        | Tinted button that fills left-to-right while held (`1500ms`), flipping to check state.     | `md` destructive production actions (delete project).                     | Medium   | Pointer/key hold (`Space`/`Enter`). Timer fallback & instant fill under RM. |
| `MorphPopover`    | `@codezeniths/zenui/button/morph-popover`      | Trigger pill morphs via `layoutId` into a feedback textarea dialog with `⌘↵` hint.         | `h-9` pill anchored to changelog/footer/header.                           | Quiet    | Framer `LayoutGroup`. Handles Escape, outside click, async errors, RM.      |
| `SaveButton`      | `@codezeniths/zenui/button/save-button`        | Bookmark pill with animated SVG ribbon and collection-picker strip.                        | `h-9` docs article save/bookmark control.                                 | Quiet    | SVG clip animation + popover auto-dismiss. Honors RM.                       |
| `SlideToConfirm`  | `@codezeniths/zenui/button/slide-to-confirm`   | Pill drag track (`h-[52px] max-w-sm`) with sliding circular thumb and fill bar.            | Destructive/production-critical commit (promote deploy, Terraform apply). | Medium   | Gesture physics + keyboard Enter confirm. Honors RM.                        |
| `StatusButton`    | `@codezeniths/zenui/button/status-button`      | Wraps `Button` with morphing `StatusSpinner` (`idle/loading/success/error/warning`).       | `md` connection tests & async save actions.                               | Quiet    | Locks while loading/success; auto-resets error/warning. Honors RM.          |
| `TearButton`      | `@codezeniths/zenui/button/tear-button`        | Perforated ticket stub (`h-[58px]`, `~312px` wide) you drag down or press Enter to tear.   | Launch coupon / early-access voucher reveal.                              | Loud     | Pointer drag polygon clipping. Rotation skipped under RM.                   |
| `UndoButton`      | `@codezeniths/zenui/button/undo-button`        | Outline button turning into a pill with draining ring and Undo button during grace window. | `md` reversible team/project actions (revoke invite).                     | Quiet    | 100ms interval + rAF ring. Honors RM.                                       |

---

### 2. Primitives — Typography (5 effects, 5 widgets)

#### Typography Effects

| Name                   | Import                                                 | Look                                                                         | Suited size & content                                                        | Loudness | Cost / Limit / RM                                  |
| ---------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------- | -------------------------------------------------- |
| `AnimatedGradientText` | `@codezeniths/zenui/typography/animated-gradient-text` | Sweeping multicolor gradient clipped to text.                                | Short display phrase (2–4 words) inside hero `H1`.                           | Medium   | Pure CSS. Stops under RM.                          |
| `AnimatedShinyText`    | `@codezeniths/zenui/typography/animated-shiny-text`    | Subtle `110deg` specular glint sweeping across muted/primary text.           | Compact pill/announcement line (e.g., new docs guide).                       | Quiet    | Pure CSS. Stops under RM.                          |
| `AuroraText`           | `@codezeniths/zenui/typography/aurora-text`            | Soft `135deg` oscillating multi-stop gradient text with `sr-only` copy.      | Display headline keyword (e.g., `/ai` hero).                                 | Medium   | Pure CSS. Stops under RM.                          |
| `DiaTextReveal`        | `@codezeniths/zenui/typography/dia-text-reveal`        | Multicolor sweep reveals opaque ink behind it; can cycle word arrays.        | Section or hero line on `/about` (`once: true`).                             | Medium   | Framer Motion + `useInView`. Static text under RM. |
| `TextAnimate`          | `@codezeniths/zenui/typography/text-animate`           | Staggered entrance by text/word/character/line (`fadeIn`, `blurInUp`, etc.). | Hero subhead or section lead (`once: true` so it doesn't replay constantly). | Quiet    | Framer Motion `AnimatePresence`. Static under RM.  |

#### Typography Widgets

| Name                      | Import                                            | Look                                                                                                   | Suited size & content                                       | Loudness | Cost / Limit / RM                                                                                           |
| ------------------------- | ------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| `MarkerText`              | `@codezeniths/zenui/typography/marker-text`       | Hand-drawn masked SVG strokes (`highlight`, `underline`, `circle`, `box`, `strike`) drawn in sequence. | Narrow changelog/editorial column calling out 1–3 phrases.  | Quiet    | `IntersectionObserver` + resize re-measure. Instant under RM.                                               |
| `SpoilerText` (`Spoiler`) | `@codezeniths/zenui/typography/spoiler-text`      | Inline text concealed by drifting canvas particle specks until click/Enter/Space.                      | Secret values, kubeconfigs, connection strings, tokens.     | Quiet    | HTML5 2D canvas (up to 2400 specks). Use `Spoiler` primitive, not `SpoilerText` chat demo. Static under RM. |
| `TextHoverEffect`         | `@codezeniths/zenui/typography/text-hover-effect` | Large outlined SVG display lettering (`viewBox 300×100`) with cursor spotlight gradient stroke.        | 404 wordmark (`404`) or sparse giant banner (1 short word). | Medium   | SVG stroke draw + cursor mask. Instant under RM. `textTransform` prop unused.                               |
| `TypingAnimation`         | `@codezeniths/zenui/typography/typing-animation`  | Typewriter effect with blinking cursor (`line`, `block`, `underscore`).                                | Monospace CLI/psql/kubectl/terraform snippet prompts.       | Quiet    | Timer loop + `useInView`. Renders first word immediately without cursor under RM.                           |
| `VideoText`               | `@codezeniths/zenui/typography/video-text`        | Video masked inside bold SVG display letters (`h-72`–`h-96`, 1 short word).                            | `/launch` film-style headline moment.                       | Loud     | `<video>` streaming/decoding; needs licensed or self-made clip. Pauses under RM.                            |

---

### 3. Panels — Card (11 effects, 1 widget)

#### Card Effects

| Name                                                      | Import                                          | Look                                                                                  | Suited size & content                                                                | Loudness | Cost / Limit / RM                                                                                                  |
| --------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------ |
| `AmbientGlow` / `AmbientGlowCard`                         | `@codezeniths/zenui/card/ambient-glow`          | Blurred colored orbs/cones behind card, boosting softly on hover.                     | Medium/large feature or timeline card on `/about`.                                   | Quiet    | CSS blur-3xl orbs. Transitions off under RM.                                                                       |
| `BorderBeam` / `BorderBeamCard`                           | `@codezeniths/zenui/card/border-beam`           | Traveling luminous rim beam circling the card perimeter.                              | One featured terminal, cluster map, or hero card.                                    | Medium   | Framer `offsetPath`. Frozen at `initialOffset` under RM.                                                           |
| `CardSpotlight`                                           | `@codezeniths/zenui/card/card-spotlight`        | Pointer-tracked dot/grid canvas reveal + pulsing radial halo inside card.             | Service capability / feature cards (`md`, max 1 grid).                               | Medium   | HTML5 2D canvas per card; keep count small (≤ 4). Static under RM. `animationSpeed` defaults `2.5`.                |
| `CometCard`                                               | `@codezeniths/zenui/card/comet-card`            | Dramatic `perspective: 1200px` 3D lift + translation + specular glare.                | Single showcase/launch highlight card (plenty of outer margin).                      | Loud     | Framer spring 3D transform. Disabled under RM.                                                                     |
| `GradientHoverBorder` / `GradientHoverCard`               | `@codezeniths/zenui/card/gradient-hover-border` | Hairline perimeter gradient beam tracking pointer smoothly.                           | Customer story grid cards (`sm`–`lg` cards).                                         | Quiet    | Spring-damped mask overlay. Snaps under RM.                                                                        |
| `GradientWash` / `GradientWashCard`                       | `@codezeniths/zenui/card/gradient-wash`         | Subtle OKLab translucent directional color wash (`always`/`hover`/`hover-boost`).     | Highlighted metric panel or hero visual anchor (`/kafka`, `/network`).               | Quiet    | Pure CSS `color-mix`. Transitions off under RM.                                                                    |
| `Interactive3DCard`                                       | `@codezeniths/zenui/card/interactive-3d-card`   | Crisp `perspective: 1000px` tilt with subtle circular glare.                          | Single container preview or template card on `/containers`.                          | Medium   | Framer spring 3D tilt. Disabled under RM.                                                                          |
| `LiquidGlassCard`                                         | `@codezeniths/zenui/card/liquid-glass`          | WebGL optical glass with Snell bevel refraction, chromatic dispersion & click ripple. | Single featured AI inference card over a subtle pattern backdrop (`/ai`).            | Loud     | **WebGL shader** + `ResizeObserver` + `MutationObserver`. Lazy-load; CSS frosted fallback exists. Static under RM. |
| `MagicCard`                                               | `@codezeniths/zenui/card/magic-card`            | Cursor-following spotlight + border glow (`gradient` or `orb` mode).                  | Service bento grid (pairs well when cards sit flush in one grid).                    | Quiet    | Pointer listener + radial mask. Snaps under RM.                                                                    |
| `PerspectiveCard` (`CardContainer`/`CardBody`/`CardItem`) | `@codezeniths/zenui/card/perspective-card`      | Multi-layer `preserve-3d` depth card where child slots float along Z (`25–60px`).     | Single file-browser/asset card on `/storage` (needs breathing room).                 | Medium   | Direct-DOM mousemove transforms. Disabled under RM.                                                                |
| `ShineBorder` / `ShineBorderCard`                         | `@codezeniths/zenui/card/shine-border`          | Slow elliptical gradient sheen gliding around card border (`14s`).                    | One featured panel (e.g., DLQ/retry card on `/rabbitmq` or pipeline on `/delivery`). | Quiet    | Pure CSS mask animation. Suppressed under RM.                                                                      |

#### Card Widget

| Name       | Import                              | Look                                                                          | Suited size & content                                          | Loudness | Cost / Limit / RM                                                        |
| ---------- | ----------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------- | -------- | ------------------------------------------------------------------------ |
| `CardFlip` | `@codezeniths/zenui/card/card-flip` | 3D drag/flick/click two-sided card (`h-96 w-72`) with layered edge thickness. | Pricing plan card flip (summary front / quota breakdown back). | Medium   | Gesture inertia physics; ignores drags on buttons/links. Snaps under RM. |

---

### 4. Panels — Carousel (11 effects)

All carousel effects wrap Embla v8 and automatically fall back to plain `effect="none"` with `duration: 0` under `useReducedMotion()`. Use at most **one** carousel effect per page and avoid placing beside a moving background.

| Name                    | Import                                                | Look                                                                      | Suited size & content                                             | Loudness | Cost / Limit / RM                                                          |
| ----------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------- | -------- | -------------------------------------------------------------------------- |
| `MarqueeCarousel`       | `@codezeniths/zenui/carousel/marquee-carousel`        | Smooth continuous horizontal/vertical stream with momentum hover-brake.   | Ecosystem/service logo strip (`h-20`–`h-24`, short cards).        | Quiet    | Auto-scroll plugin; pauses on hover/focus. Static under RM.                |
| `ScaleCarousel`         | `@codezeniths/zenui/carousel/scale-carousel`          | Center slide scales up while neighbors shrink & fade (`0.84` / `0.6`).    | Postgres use-case cards (3–5 slides).                             | Quiet    | Embla scale plugin. `minScale` defaults `0.84`.                            |
| `OpacityCarousel`       | `@codezeniths/zenui/carousel/opacity-carousel`        | Peripheral slides fade softly (`minOpacity: 0.2`) around focal center.    | Redis pattern/data-structure cards.                               | Quiet    | Embla opacity plugin.                                                      |
| `ParallaxCarousel`      | `@codezeniths/zenui/carousel/parallax-carousel`       | Multi-layer panning (`[data-parallax-layer]`) inside `dragFree` viewport. | Kafka architecture/pattern slides with layered headers/diagrams.  | Medium   | Scroll-linked transforms.                                                  |
| `CardsCarousel`         | `@codezeniths/zenui/carousel/cards-carousel`          | Stacked deck (`maxVisible: 4`) peeling past slides away.                  | RabbitMQ retry/dead-letter story walkthrough (4–5 compact cards). | Medium   | `loop: false`.                                                             |
| `CoverflowCarousel`     | `@codezeniths/zenui/carousel/coverflow-carousel`      | 3D angled side slides receding in depth (`rotate: 50`, `depth: 100`).     | Storage asset/media previews (`16:9` or `4:3`).                   | Medium   | 3D CSS perspective; give wide container.                                   |
| `FadeCarousel`          | `@codezeniths/zenui/carousel/fade-carousel`           | Calm stack-pinned opacity cross-fade.                                     | Functions code/example slides.                                    | Quiet    | Embla fade plugin; very low noise.                                         |
| `Interactive3DCarousel` | `@codezeniths/zenui/carousel/interactive-3d-carousel` | Adaptive 3D depth deck with non-linear peek displacement.                 | Container template showcase.                                      | Medium   | 3D transforms; needs generous horizontal padding.                          |
| `CubeCarousel`          | `@codezeniths/zenui/carousel/cube-carousel`           | 3D rotating cube faces with floor shadow & side shading.                  | Launch daily announcements (4–6 square/4:3 faces).                | Loud     | Heavy 3D box; keep slide count short and content bold.                     |
| `FlipCarousel`          | `@codezeniths/zenui/carousel/flip-carousel`           | 180° card flip transition with arc lift & glare sheen.                    | Customer case-study quotes/stories.                               | Medium   | 3D backface culling + glare.                                               |
| `WheelCarousel`         | `@codezeniths/zenui/carousel/wheel-carousel`          | 3D cylindrical drum (`radius: 280px`) with vertical mouse tilt & culling. | About page timeline milestones.                                   | Loud     | Needs tall stage and short card height; disable/test carefully at `375px`. |

---

### 5. Controls — Rating, Slider, ThemeToggler, Toggle (2 effects, 3 widgets)

| Name                | Kind   | Import                                                              | Look                                                                                       | Suited size & content                                         | Loudness | Cost / Limit / RM                                                                  |
| ------------------- | ------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------- |
| `HelpfulRating`     | Widget | `@codezeniths/zenui/rating/helpful-rating`                          | 5-face animated SVG mood card expanding reason chips + note textarea.                      | End of docs quickstart (`max-w-sm`).                          | Quiet    | Shared `layoutId` + SVG morph. Honors RM.                                          |
| `LiquidSlider`      | Effect | `@codezeniths/zenui/slider/liquid-slider`                           | 3D cylindrical liquid vessel vertical slider (`h-72`–`h-108`) with wave physics & bubbles. | Pricing usage estimator (interactive single focal control).   | Medium   | 34-column wave sim (1/120s rAF), pauses when hidden. Flat level under RM.          |
| `FluidThemeToggle`  | Widget | `@codezeniths/zenui/theme-toggler/fluid-theme-toggle`               | Pill sky/night toggle with WebGL SDF fluid tendrils + View Transition wavefront.           | Marketing header (`xs`/`sm`) or settings appearance preview.  | Medium   | **WebGL SDF canvas** + View Transition API. Context-lost handled; static under RM. |
| `FluidLiquidToggle` | Widget | `@codezeniths/zenui/theme-toggler/fluid-theme-toggle` _(re-export)_ | Dual-liquid SVG goo-filter & relief-lighting toggle (`monochrome`/`chromatic`).            | `/app/settings` appearance panel (`md`/`lg`).                 | Medium   | Heavy SVG filters; gated by `IntersectionObserver` + `document.hidden`. Honors RM. |
| `GlowToggle`        | Effect | `@codezeniths/zenui/toggle/glow-toggle`                             | Base `Toggle` with 3-layer luminous `color-mix` halo when pressed.                         | Console observability "Live tail" toggle (`subtle`/`normal`). | Quiet    | Pure CSS box-shadow transition. Honors RM.                                         |

---

### 6. Navigation — CommandMenu, Dock, DropdownMenu, Nav, Stepper, Tabs (12 effects, 7 widgets)

#### Navigation Widgets

| Name              | Import                                            | Look                                                                                    | Suited size & content                                        | Loudness | Cost / Limit / RM                                                                                        |
| ----------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------- | -------------------------------------------------------------------------------------------------------- |
| `CommandPalette`  | `@codezeniths/zenui/command-menu/command-palette` | Modal command launcher (`max-w-xl`) grouped by category with hints footer.              | Console global `⌘K` navigation & quick actions.              | Quiet    | `cmdk` + `Dialog`. Note `portal` defaults `false` — pass `portal={true}` so it escapes sidebar/overflow! |
| `CollapsibleDock` | `@codezeniths/zenui/dock/collapsible-dock`        | Circular `size-11` button expanding staggered icon links + tooltips.                    | Console observability quick panel jump.                      | Quiet    | Framer stagger; Escape closes & restores focus. Honors RM.                                               |
| `FloatingDock`    | `@codezeniths/zenui/dock/floating-dock`           | macOS proximity-magnification icon rail (`40 → 72px`).                                  | Marketing/home quick-jump rail (bottom centered, 5–7 items). | Medium   | Spring magnification disabled under RM.                                                                  |
| `ToolDock`        | `@codezeniths/zenui/dock/tool-dock`               | Draggable 4-edge canvas toolbar (`role="toolbar"`) with flyout menus & shortcuts.       | `/app/queues` message inspector/flow canvas.                 | Medium   | Renders its own `h-90` dotted canvas stage; verify height on mobile. Honors RM.                          |
| `AccountMenu`     | `@codezeniths/zenui/dropdown-menu/account-menu`   | Workspace/account switcher showing square avatar, name, mono email, checkmark list.     | Console top bar or sidebar footer.                           | Quiet    | Radix `DropdownMenu` wrapper.                                                                            |
| `MorphicNav`      | `@codezeniths/zenui/nav/morphic-nav`              | Floating pill nav with spring `layoutId` active pill; folds after `80px` scroll.        | Marketing header primary links (4–6 short items).            | Quiet    | **No dropdown/children slot** — pair `NavigationMenu` as a sibling, not inside. Honors RM.               |
| `SplitNav`        | `@codezeniths/zenui/nav/split-nav`                | Segmented bar where active tab physically splits `8px` from neighbors; drag-scrubbable. | Docs header / section switcher (3–6 links).                  | Quiet    | Pointer drag + keyboard nav. Honors RM.                                                                  |

#### Stepper Effect (1)

| Name          | Import                                    | Look                                                                   | Suited size & content        | Loudness | Cost / Limit / RM                               |
| ------------- | ----------------------------------------- | ---------------------------------------------------------------------- | ---------------------------- | -------- | ----------------------------------------------- |
| `GlowStepper` | `@codezeniths/zenui/stepper/glow-stepper` | `StepperProvider` framed in a soft role-tinted glow border & top pill. | `/onboarding` 4-step wizard. | Quiet    | CSS `color-mix` glow; transitions off under RM. |

#### Tabs Effects (11)

All wrap Radix `Tabs` with `items?: TabEffectItem[]`, `tone?: ColorRole`, full keyboard arrow navigation, and `useReducedMotion()` support. Match `tone` to the service accent.

| Name                | Import                                        | Look                                                                        | Suited content & page                                           | Loudness | Cost / Limit / RM                                                   |
| ------------------- | --------------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------- | -------- | ------------------------------------------------------------------- |
| `ExpandingTabs`     | `@codezeniths/zenui/tabs/expanding-tabs`      | Inactive tabs show icons only; active expands horizontally to reveal label. | `/containers` service/deploy modes (`indigo`).                  | Quiet    | Spring width glide. Honors RM.                                      |
| `FloatingNotchTabs` | `@codezeniths/zenui/tabs/floating-notch-tabs` | Elevated `size-10` orb floats above bar in a concave SVG notch.             | `/app/databases/orders-db` Overview / Data / Settings (`info`). | Medium   | SVG notch path. Keep to 3–4 short tabs. Honors RM.                  |
| `GlueyTabs`         | `@codezeniths/zenui/tabs/gluey-tabs`          | Elastic hourglass SVG capsule stretches between tabs.                       | `/app/deployments` environment tabs (`teal`).                   | Quiet    | Dual spring SVG path. Honors RM.                                    |
| `GooeyTabs`         | `@codezeniths/zenui/tabs/gooey-tabs`          | Scoped SVG metaball filter merges blobs behind crisp trigger text.          | `/kafka` producer / consumer / streams (`violet`).              | Medium   | SVG blur/contrast filter; keep tab labels high-contrast. Honors RM. |
| `LiquidGlassTabs`   | `@codezeniths/zenui/tabs/liquid-glass-tabs`   | Frosted optical lens scrubs across rail (`refract` or `neon-lens`).         | `/ai` Playground / Vector Search / Models (`fuchsia`).          | Medium   | Honors `prefers-reduced-transparency` + RM.                         |
| `NeonWaveTabs`      | `@codezeniths/zenui/tabs/neon-wave-tabs`      | Top SVG contour arches into glowing wave crest over active tab.             | `/functions` runtime/trigger examples (`cyan`).                 | Medium   | SVG wave crest. Honors RM.                                          |
| `RippleHopTabs`     | `@codezeniths/zenui/tabs/ripple-hop-tabs`     | Sliding pill with hopping icon emitting 2 staggered ripple rings.           | `/app/observability` Metrics / Logs / Traces (`emerald`).       | Quiet    | Keep calm on dense console screen. Honors RM.                       |
| `SpotlightTabs`     | `@codezeniths/zenui/tabs/spotlight-tabs`      | Top LED bar slides casting trapezoidal SVG beam over active tab.            | `/redis` data structure tabs (`rose`).                          | Medium   | SVG spotlight cone. Honors RM.                                      |
| `StickerTabs`       | `@codezeniths/zenui/tabs/sticker-tabs`        | Adhesive tile with dog-ear corner fold peels onto active tab.               | `/pricing` billing tier / comparison tabs (`amber`/`primary`).  | Medium   | Playful; avoid in console. Honors RM.                               |
| `SwipeTabs`         | `@codezeniths/zenui/tabs/swipe-tabs`          | Clean shared-layout spring pill (`line`/`pills`/`vertical`).                | `/rabbitmq` exchange types (`orange`).                          | Quiet    | Lowest visual noise; ideal for dense specs. Honors RM.              |
| `TrackTabs`         | `@codezeniths/zenui/tabs/track-tabs`          | Transit rail with station dots, progress fill, and capsule/ring vehicle.    | `/postgres` language snippets (`info`).                         | Quiet    | Clean linear feel. Honors RM.                                       |

---

### 7. Feedback — Loader, ProgressLoader, Spinner, Toast (11 effects, 5 widgets)

#### Loader Effects (3)

| Name              | Import                                        | Look                                                                           | Suited size & content                                        | Loudness | Cost / Limit / RM                                 |
| ----------------- | --------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------ | -------- | ------------------------------------------------- |
| `GyroLoader`      | `@codezeniths/zenui/loader/gyro-loader`       | 4 radially-masked conic gradient spinning rings with title & subtitle.         | Console Overview first-load skeleton/transition.             | Medium   | CSS conic spin; swaps to gentle pulse under RM.   |
| `TileShiftLoader` | `@codezeniths/zenui/loader/tile-shift-loader` | Pure-CSS 5-tile sliding matrix (`matte`/`frosted`/`glow`).                     | `/app/observability` chart/query panel loading state.        | Quiet    | Pure CSS keyframes. RM handled in CSS.            |
| `WorkflowLoader`  | `@codezeniths/zenui/loader/workflow-loader`   | `inline` spinner or `overlay` `size-24` orbital stage with cycling mono steps. | `/delivery` hero pipeline & `/app/deployments` stage status. | Medium   | Role-themed orbital SVG; freezes step 0 under RM. |

#### ProgressLoader Effect (1) & Widgets (3)

| Name                       | Kind   | Import                                                           | Look                                                                                   | Suited size & content                                        | Loudness | Cost / Limit / RM                                 |
| -------------------------- | ------ | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------- | ------------------------------------------------- |
| `BlurProgressCount`        | Effect | `@codezeniths/zenui/progress-loader/blur-progress-count`         | Velocity-coupled optical blur numeric readout.                                         | `/sign-up` workspace setup percentage.                       | Quiet    | `useVelocity` blur up to `1.6px`. Snaps under RM. |
| `CircularProgressLoader`   | Widget | `@codezeniths/zenui/progress-loader/circular-progress-loader`    | Spring radial gauge with under-glow, tip dot & `BlurProgressCount`.                    | `/app/billing` quota/usage rings (`default`/`glass`/`glow`). | Quiet    | SVG spring; honors RM.                            |
| `LiquidWaveProgressLoader` | Widget | `@codezeniths/zenui/progress-loader/liquid-wave-progress-loader` | Fluid dual-Bezier vessel (`circle`/`rounded`) with rising bubbles & wave-clipped text. | `/app/databases/orders-db` storage gauge.                    | Medium   | rAF waves; pauses when hidden. Flattens under RM. |
| `MultiStepLoader`          | Widget | `@codezeniths/zenui/progress-loader/multi-step-loader`           | Multi-phase workflow loader (`list`/`drawer`/`stack`/`ascending`) + overlay mode.      | `/app/new` resource provisioning sequence.                   | Medium   | Supports Escape to close overlay. Honors RM.      |

#### Spinner Effects (7) & Widget (1)

| Name                | Kind   | Import                                           | Look                                                                            | Suited size & content                                              | Loudness | Cost / Limit / RM                                       |
| ------------------- | ------ | ------------------------------------------------ | ------------------------------------------------------------------------------- | ------------------------------------------------------------------ | -------- | ------------------------------------------------------- |
| `ConcentricSpinner` | Effect | `@codezeniths/zenui/spinner/concentric-spinner`  | 3 counter-rotating border arcs (`size: 48` default).                            | `/sign-in` OAuth redirect state.                                   | Quiet    | Border spin; honors RM.                                 |
| `DotsRingSpinner`   | Effect | `@codezeniths/zenui/spinner/dots-ring-spinner`   | Polar ring of 8 pulsing dots.                                                   | `/status` live health-check indicator.                             | Quiet    | Scale/opacity wave; honors RM.                          |
| `LiquidWaveSpinner` | Effect | `@codezeniths/zenui/spinner/liquid-wave-spinner` | Circular SVG vessel with waves & cycling `TextMorph` phrases.                   | `/app/settings` avatar upload state.                               | Quiet    | Memoized SVG; honors RM.                                |
| `MotionLoader`      | Effect | `@codezeniths/zenui/spinner/motion-loader`       | 17 procedural modes (`dot-matrix`, `dither`, `ascii*`, `helix`, `comet`, etc.). | `/app/observability` log-stream connecting / polling indicator.    | Quiet    | Procedural rAF; keep `size` small (`16–32`). Honors RM. |
| `OrbitalSpinner`    | Effect | `@codezeniths/zenui/spinner/orbital-spinner`     | 3 counter-rotating single-edge planetary arc rings with message.                | `/app/clusters` node-joining indicator.                            | Quiet    | Honors RM.                                              |
| `PulseArcSpinner`   | Effect | `@codezeniths/zenui/spinner/pulse-arc-spinner`   | Counter-rotating dual arcs (`inline` or `overlay` with role icon).              | `/app/queues` consumer rebalance / refresh.                        | Quiet    | Honors RM.                                              |
| `SparkSpinner`      | Effect | `@codezeniths/zenui/spinner/spark-spinner`       | 8-petal alternating rotating starwave.                                          | `/ai` inference streaming indicator (`inline`, `size: 20–24`).     | Quiet    | Pure CSS; pauses under RM.                              |
| `StatusSpinner`     | Widget | `@codezeniths/zenui/spinner/status-spinner`      | Morphs spin arc → check / X / `!` with optional countdown ring.                 | `/app/registry` image scan status & `/app/deployments` row status. | Quiet    | SVG morph; honors RM.                                   |

#### Toast Widget (1)

| Name         | Import                                 | Look                                                                                  | Suited size & content                                  | Loudness | Cost / Limit / RM                                                           |
| ------------ | -------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------ | -------- | --------------------------------------------------------------------------- |
| `MorphToast` | `@codezeniths/zenui/toast/morph-toast` | Gooey metaball pill (`350px × 40px`) expanding with springs on autopilot/hover/click. | `/app/deployments` promotion & rollback notifications. | Medium   | Wrapped in `MotionConfig reducedMotion="user"`. `MORPH_SPRING` is internal. |

---

### 8. Layout — Background (19 effects)

All backgrounds are **marketing/auth/404 hero only** — fade cleanly into `var(--background)` before the next section, and **never** use in the console.

| Name                     | Import                                                   | Look                                                                          | Suited hero & fade                                                                            | Loudness | Cost / Limit / RM                                                                                                 |
| ------------------------ | -------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------- |
| `AnimatedGridPattern`    | `@codezeniths/zenui/background/animated-grid-pattern`    | SVG line grid with living cells softly pulsing & relocating.                  | `/rabbitmq` hero (`fade="radial"` or `"bottom"`).                                             | Quiet    | `ResizeObserver` SVG. Static under RM.                                                                            |
| `BackgroundBeams`        | `@codezeniths/zenui/background/background-beams`         | 89 layered curved SVG splines with traveling SMIL beams.                      | `/` Home & `/network` hero (`pathOpacity` ~0.18–0.24).                                        | Medium   | Pure SVG/SMIL. Static under RM.                                                                                   |
| `BackgroundPaths`        | `@codezeniths/zenui/background/background-paths`         | 2D canvas 3-layer ribbon curves gently parted by pointer.                     | `/kafka` & `/delivery` hero (`children={null}` for bare backdrop).                            | Medium   | 2D canvas, `IntersectionObserver` + `visibilitychange` gated. Static under RM.                                    |
| `BackgroundRippleEffect` | `@codezeniths/zenui/background/background-ripple-effect` | Radially masked grid launching Euclidean shockwaves on cell click.            | `/redis` hero (`rose`).                                                                       | Medium   | CSS grid shockwaves. Disabled under RM.                                                                           |
| `CanvasRevealEffect`     | `@codezeniths/zenui/background/canvas-reveal-effect`     | GLSL3 dot-matrix radial reveal shader synced to theme token.                  | `/ai` hero (`fuchsia`, `showGradient={true}`).                                                | Loud     | **Three.js + R3F WebGL**. Heavy bundle — MUST lazy-load and verify cleanup on unmount! Frozen at `t=12` under RM. |
| `DotField`               | `@codezeniths/zenui/background/dot-field`                | Interactive halftone dot spring-lattice membrane (swipe wake + click wave).   | `/storage` hero (`amber`, `children={null}`).                                                 | Medium   | 2D canvas spring mesh. Static under RM.                                                                           |
| `DotPattern`             | `@codezeniths/zenui/background/dot-pattern`              | Repeating crisp SVG dot matrix with optional pulsing `glow` dots.             | `/postgres` split hero (`info`, `fade="radial"`).                                             | Quiet    | Lightweight SVG (≤ 260 motion circles if `glow`). Static under RM.                                                |
| `GridPattern`            | `@codezeniths/zenui/background/grid-pattern`             | Static geometric SVG grid with optional highlighted cells.                    | `/kubernetes` & `/docs` hero (`fade="bottom"`).                                               | Quiet    | Zero runtime JS animation; cheapest backdrop.                                                                     |
| `InkBackground`          | `@codezeniths/zenui/background/ink-background`           | WebGL2 fluid-ink simulation bleeding headline text on pointer move.           | `*` 404 page (`text="404"` or short phrase).                                                  | Loud     | **WebGL2 fluid shader** (`SIM 128`, `DYE 512`). Lazy-load! Static fallback under RM.                              |
| `InteractiveGridPattern` | `@codezeniths/zenui/background/interactive-grid`         | Interactive SVG grid lighting hovered cells with slow fade-out.               | `/containers` hero (`indigo`, `fade="radial"`).                                               | Quiet    | Pure SVG hover CSS transitions.                                                                                   |
| `LightRays`              | `@codezeniths/zenui/background/light-rays`               | Volumetric blurred downward rays swaying softly.                              | `/functions` hero (`cyan`, `count={5–7}`).                                                    | Medium   | CSS blur layers. Static under RM.                                                                                 |
| `MaskContainer`          | `@codezeniths/zenui/background/mask-container`           | Pointer-tracking circular mask revealing an alternate colored headline layer. | `/customers` hero (keep copy crisp & short; ensure keyboard/non-pointer default reads well).  | Loud     | Motion SVG mask; snaps under RM.                                                                                  |
| `NoiseTexture`           | `@codezeniths/zenui/background/noise-texture`            | Subtle procedural SVG fractal film grain (`feTurbulence`).                    | `/sign-in` backdrop (low `noiseOpacity`).                                                     | Quiet    | Static SVG filter; zero animation.                                                                                |
| `RetroGrid`              | `@codezeniths/zenui/background/retro-grid`               | Scrolling WebGL 3D synthwave perspective grid + horizon glow.                 | `/launch` event hero.                                                                         | Loud     | **WebGL** (CSS 3D fallback). Lazy-load & verify disposal. Frozen at `t=0` under RM.                               |
| `Ripple`                 | `@codezeniths/zenui/background/ripple`                   | Concentric expanding CSS border rings with vertical fade mask.                | `/status` hero (calm `mainCircleOpacity` ~0.2–0.3).                                           | Quiet    | Pure CSS rings. RM handled in `background.css`.                                                                   |
| `ShapeHero`              | `@codezeniths/zenui/background/shape-hero`               | Full `<section>` hero with grabbable 2D rigid-body physics capsules.          | `/about` hero (`fill` ~0.25–0.3).                                                             | Loud     | 2D physics loop; verify mobile scroll isn't hijacked at `375px`. Pre-settled under RM.                            |
| `Spotlight`              | `@codezeniths/zenui/background/spotlight`                | Mirrored angled radial light cones swaying gently from top corners.           | `/pricing` hero (`variant="primary"` or `"subtle"`).                                          | Medium   | Motion sway. Static under RM.                                                                                     |
| `StripedPattern`         | `@codezeniths/zenui/background/striped-pattern`          | Static diagonal hatched SVG stripe repeat.                                    | `/terraform` split hero & `/changelog` header (`fade="bottom"`).                              | Quiet    | Zero JS animation; crisp technical feel.                                                                          |
| `TopoBackground`         | `@codezeniths/zenui/background/topo-background`          | 2D canvas marching-squares topographic contour map.                           | `/sign-up` backdrop (`children={null}`, `labels={false}`, `interactive={false}`, very faint). | Quiet    | 2D canvas; disable interaction/labels behind auth form. Static under RM.                                          |
