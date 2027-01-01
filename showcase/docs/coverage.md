# ZenUI Showcase — Component, Effect & Widget Coverage Map

**Gate 2 Deliverable** — Complete, source-verified mapping of every **@codezeniths/zenui** export across all **39 routes**.

| Inventory       |               Count |                                                                                         Coverage |
| --------------- | ------------------: | -----------------------------------------------------------------------------------------------: |
| Base components |              **69** |                                                                                   69 / 69 mapped |
| Effects         |              **78** |                                                                                   78 / 78 mapped |
| Widgets         | **30** _(29 files)_ |                                                                                   30 / 30 mapped |
| Routes          |              **39** | 9 product · 4 platform marketing · 5 platform console · 9 company/docs/404 · 2 auth · 10 console |

> **Reuse rule:** Every effect keeps **one primary home**. It reappears only where it expresses the exact same meaning (`Spoiler` for secrets, `SlideToConfirm` for irreversible production applies/promotes, `WorkflowLoader` for pipeline runs, `StatusSpinner` for scan/deploy row status) or, for hero backgrounds, on a distant route with a distinct composition.

---

## 1. Placement Flags & Proposed Alternatives (Source-Verified)

| #   | Item                                            | Issue Found in Source                                                                                                                    | Proposed Solution                                                                                                                                                                                     |
| --- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `blue`, `purple`, `sky` service accents         | `COLOR_FAMILIES` in `src/lib/cn.ts` has 17 roles; **`blue`, `purple`, and `sky` do not exist**.                                          | Map Kubernetes → `emerald`, Terraform → `gold`, Network → `olive` (or share `cyan`/`info` if cool tones are preferred). Keep Delivery → `teal`. Confirm at Gate 2.                                    |
| 2   | `MorphicNav` + `NavigationMenu`                 | `morphic-nav.tsx` accepts only `{ name, href?, icon? }[]` and renders `<button>` items directly — no `children`/dropdown slot.           | Place Radix `NavigationMenu` (Products mega menu: Data, Compute, Delivery, Network) as a **sibling** alongside `MorphicNav` inside the marketing header wrapper.                                      |
| 3   | `CommandPalette`                                | `portal` prop defaults to `false`.                                                                                                       | Pass `portal={true}` in the console shell so it renders above the sidebar and scroll containers.                                                                                                      |
| 4   | `MarkingMenu`                                   | Does not check `prefers-reduced-motion`.                                                                                                 | Place inside `/app/databases/orders-db` data browser as requested, and always provide standard right-click `ContextMenu` / keyboard buttons alongside it.                                             |
| 5   | `VideoText`                                     | Stories link external Wikimedia/MagicUI `.webm` URLs.                                                                                    | Prefer a small self-made local `.webm`/`.mp4` clip on `/launch` (offline-safe, zero third-party license risk). Confirm before Phase 7.5.                                                              |
| 6   | `Container` `size="xl"`                         | `container.variants.ts` maps `size="xl"` to `max-w-xl` (`36rem` / `576px`), not Tailwind's wide marketing container (`max-w-6xl`/`7xl`). | Use `<Container size="full" gutter="default">` with an inner `mx-auto max-w-6xl` (or `max-w-7xl`) for wide marketing grids; reserve `size="prose"` for docs and `size="2xl"` for narrow `/changelog`. |
| 7   | `SpoilerText` vs `Spoiler`                      | `spoiler-text.tsx` exports both a chat demo (`SpoilerText`) and the inline primitive (`Spoiler`).                                        | Use inline `Spoiler` for connection strings, API keys, secrets, and kubeconfigs.                                                                                                                      |
| 8   | `ToolDock`                                      | Renders its own `h-90` dotted canvas stage internally.                                                                                   | Use `ToolDock` directly as the `/app/queues` message inspector/flow canvas stage rather than nesting it inside a second bordered box.                                                                 |
| 9   | `BackgroundPaths`, `DotField`, `TopoBackground` | Render default demo hero copy when `children` is omitted.                                                                                | Pass `children={null}` when rendering custom hero copy; on `/sign-up`, pass `labels={false} interactive={false}` and faint opacity on `TopoBackground`.                                               |
| 10  | `ShapeHero` on `375px` mobile                   | Physics chips use `touch-none` (layer uses `touch-pan-y`); chips can also visually overlap centered text during fall.                    | Verify vertical scroll isn't trapped on `375px` during Gate 5, and keep the hero copy crisp and legible behind/above chips.                                                                           |
| 11  | `WheelCarousel` on `/about`                     | 3D cylindrical drum (`radius: 280px`) needs tall vertical clearance and short cards.                                                     | Keep timeline milestone cards compact; verify/tighten radius on `375px` so cards never clip horizontally.                                                                                             |
| 12  | `CardFlip` on `/pricing`                        | Fixed `h-96 w-72` card dimensions by default.                                                                                            | Give the 3-plan grid explicit responsive wrapping (`grid-cols-1 lg:grid-cols-3 justify-items-center`) so `w-72` cards stay centered without overflow at `375px`.                                      |
| 13  | Heavy WebGL lazy-loading                        | `CanvasRevealEffect` (Three.js/R3F), `LiquidGlassCard`, `InkBackground`, `RetroGrid`, `FluidThemeToggle`.                                | Load via `React.lazy` + `Suspense` with matching static fallback surfaces; verify WebGL context disposal on route unmount.                                                                            |

---

## 2. All 39 Routes Inventory

- **Product pages (9):** `/`, `/postgres`, `/redis`, `/kafka`, `/rabbitmq`, `/storage`, `/functions`, `/containers`, `/ai`
- **Platform marketing (4):** `/kubernetes`, `/terraform`, `/delivery`, `/network`
- **Platform console (5):** `/app/clusters`, `/app/infrastructure`, `/app/registry`, `/app/domains`, `/app/secrets`
- **Company, docs & 404 (9):** `/pricing`, `/launch`, `/changelog`, `/customers`, `/about`, `/status`, `/docs`, `/docs/postgres-quickstart`, `*` (404)
- **Authentication (2):** `/sign-in`, `/sign-up`
- **Console (10):** `/onboarding`, `/app`, `/app/new`, `/app/databases/orders-db`, `/app/queues`, `/app/deployments`, `/app/observability`, `/app/team`, `/app/billing`, `/app/settings`

---

## 3. Effects Coverage (78 / 78)

### A. Background Effects (19 / 19) — Hero / Auth / 404 Only

| Effect                   | Import                                                   | Primary Route | Role / Composition                                    | Secondary Reuse                         |
| ------------------------ | -------------------------------------------------------- | ------------- | ----------------------------------------------------- | --------------------------------------- |
| `BackgroundBeams`        | `@codezeniths/zenui/background/background-beams`         | `/`           | Centered home hero beams fading into `bg-background`. | `/network` (split hero with region map) |
| `DotPattern`             | `@codezeniths/zenui/background/dot-pattern`              | `/postgres`   | Split hero with `psql` terminal (`info`).             | —                                       |
| `BackgroundRippleEffect` | `@codezeniths/zenui/background/background-ripple-effect` | `/redis`      | Interactive click-ripple grid (`rose`).               | —                                       |
| `BackgroundPaths`        | `@codezeniths/zenui/background/background-paths`         | `/kafka`      | Flowing ribbon paths (`violet`, `children={null}`).   | `/delivery` (pipeline hero, `teal`)     |
| `AnimatedGridPattern`    | `@codezeniths/zenui/background/animated-grid-pattern`    | `/rabbitmq`   | Pulsing grid cells behind queue panel (`orange`).     | —                                       |
| `DotField`               | `@codezeniths/zenui/background/dot-field`                | `/storage`    | Halftone wake membrane (`amber`, `children={null}`).  | —                                       |
| `LightRays`              | `@codezeniths/zenui/background/light-rays`               | `/functions`  | Downward edge light rays (`cyan`).                    | —                                       |
| `InteractiveGridPattern` | `@codezeniths/zenui/background/interactive-grid`         | `/containers` | Hover-illuminated grid (`indigo`).                    | —                                       |
| `CanvasRevealEffect`     | `@codezeniths/zenui/background/canvas-reveal-effect`     | `/ai`         | GLSL3 dot reveal (`fuchsia`, lazy-loaded WebGL).      | —                                       |
| `GridPattern`            | `@codezeniths/zenui/background/grid-pattern`             | `/kubernetes` | Static crisp cluster grid (`emerald`).                | `/docs` (search hero, centered)         |
| `StripedPattern`         | `@codezeniths/zenui/background/striped-pattern`          | `/terraform`  | Technical diagonal hatch (`gold`).                    | `/changelog` (narrow header strip)      |
| `Spotlight`              | `@codezeniths/zenui/background/spotlight`                | `/pricing`    | Mirrored subtle top cones over pricing heading.       | —                                       |
| `RetroGrid`              | `@codezeniths/zenui/background/retro-grid`               | `/launch`     | Event horizon WebGL grid (lazy-loaded).               | —                                       |
| `MaskContainer`          | `@codezeniths/zenui/background/mask-container`           | `/customers`  | Pointer-revealed customer impact headline.            | —                                       |
| `ShapeHero`              | `@codezeniths/zenui/background/shape-hero`               | `/about`      | Full physics-capsule hero section.                    | —                                       |
| `Ripple`                 | `@codezeniths/zenui/background/ripple`                   | `/status`     | Calm concentric pulse rings behind overall status.    | —                                       |
| `InkBackground`          | `@codezeniths/zenui/background/ink-background`           | `*` (404)     | WebGL2 fluid ink bleeding headline (lazy-loaded).     | —                                       |
| `NoiseTexture`           | `@codezeniths/zenui/background/noise-texture`            | `/sign-in`    | Faint static film grain behind auth card.             | —                                       |
| `TopoBackground`         | `@codezeniths/zenui/background/topo-background`          | `/sign-up`    | Faint non-interactive contour map (`labels={false}`). | —                                       |

### B. Button Effects (7 / 7)

| Effect                   | Import                                               | Primary Route | Role                                                   |
| ------------------------ | ---------------------------------------------------- | ------------- | ------------------------------------------------------ |
| `ShimmerButton`          | `@codezeniths/zenui/button/shimmer-button`           | `/`           | Home hero primary CTA ("Start free").                  |
| `InteractiveHoverButton` | `@codezeniths/zenui/button/interactive-hover-button` | `/functions`  | Edge functions hero/closing CTA ("Deploy a function"). |
| `HoverBorderGradient`    | `@codezeniths/zenui/button/hover-border-gradient`    | `/pricing`    | Featured Pro ($29) plan CTA.                           |
| `PulsatingButton`        | `@codezeniths/zenui/button/pulsating-button`         | `/launch`     | Live stream event CTA (single loud button on page).    |
| `GradientButton`         | `@codezeniths/zenui/button/gradient-button`          | `/customers`  | Closing case-study CTA ("Talk to engineering").        |
| `ShinyButton`            | `@codezeniths/zenui/button/shiny-button`             | `/docs`       | New-guide announcement action ("Open quickstart").     |
| `RippleButton`           | `@codezeniths/zenui/button/ripple-button`            | `/onboarding` | Wizard step continue/finish confirm button.            |

### C. Typography Effects (5 / 5)

| Effect                 | Import                                                 | Primary Route | Role                                               |
| ---------------------- | ------------------------------------------------------ | ------------- | -------------------------------------------------- |
| `AnimatedGradientText` | `@codezeniths/zenui/typography/animated-gradient-text` | `/`           | Short accent phrase in home hero `<h1>`.           |
| `AuroraText`           | `@codezeniths/zenui/typography/aurora-text`            | `/ai`         | Headline keyword in `/ai` hero `<h1>`.             |
| `AnimatedShinyText`    | `@codezeniths/zenui/typography/animated-shiny-text`    | `/docs`       | Subtle new-guide announcement eyebrow pill.        |
| `TextAnimate`          | `@codezeniths/zenui/typography/text-animate`           | `/customers`  | Hero subhead entrance (`once={true}`).             |
| `DiaTextReveal`        | `@codezeniths/zenui/typography/dia-text-reveal`        | `/about`      | Principles/mission section reveal (`once={true}`). |

### D. Card Effects (11 / 11)

| Effect                | Import                                          | Primary Route | Role                                                               | Secondary Reuse                                   |
| --------------------- | ----------------------------------------------- | ------------- | ------------------------------------------------------------------ | ------------------------------------------------- |
| `MagicCard`           | `@codezeniths/zenui/card/magic-card`            | `/`           | Home service bento grid with one featured card.                    | —                                                 |
| `BorderBeam`          | `@codezeniths/zenui/card/border-beam`           | `/postgres`   | Featured `psql` branching/terminal card (`info`).                  | `/kubernetes` (cluster map hero panel, `emerald`) |
| `CardSpotlight`       | `@codezeniths/zenui/card/card-spotlight`        | `/redis`      | Data-structure capability cards (`rose`, ≤ 4).                     | `/terraform` (module/drift card, `gold`)          |
| `GradientWash`        | `@codezeniths/zenui/card/gradient-wash`         | `/kafka`      | Throughput metric showcase panel (`violet`).                       | `/network` (edge region latency panel, `olive`)   |
| `ShineBorder`         | `@codezeniths/zenui/card/shine-border`          | `/rabbitmq`   | Retry & dead-letter queue panel (`orange`).                        | `/delivery` (featured pipeline summary, `teal`)   |
| `PerspectiveCard`     | `@codezeniths/zenui/card/perspective-card`      | `/storage`    | Layered file-browser preview card (`amber`).                       | —                                                 |
| `Interactive3DCard`   | `@codezeniths/zenui/card/interactive-3d-card`   | `/containers` | Featured container runtime card (`indigo`).                        | —                                                 |
| `LiquidGlassCard`     | `@codezeniths/zenui/card/liquid-glass`          | `/ai`         | Featured WebGL inference playground card (`fuchsia`, lazy-loaded). | —                                                 |
| `CometCard`           | `@codezeniths/zenui/card/comet-card`            | `/launch`     | Keynote / flagship release highlight card.                         | —                                                 |
| `GradientHoverBorder` | `@codezeniths/zenui/card/gradient-hover-border` | `/customers`  | Fictional customer case-study grid cards.                          | —                                                 |
| `AmbientGlow`         | `@codezeniths/zenui/card/ambient-glow`          | `/about`      | Principles / founding milestone card.                              | —                                                 |

### E. Carousel Effects (11 / 11) — Max One Per Page

| Effect                  | Import                                                | Primary Route | Role                                                  |
| ----------------------- | ----------------------------------------------------- | ------------- | ----------------------------------------------------- |
| `MarqueeCarousel`       | `@codezeniths/zenui/carousel/marquee-carousel`        | `/`           | Service/protocol icon strip (no real customer logos). |
| `ScaleCarousel`         | `@codezeniths/zenui/carousel/scale-carousel`          | `/postgres`   | Database use-case cards.                              |
| `OpacityCarousel`       | `@codezeniths/zenui/carousel/opacity-carousel`        | `/redis`      | Caching & rate-limit pattern cards.                   |
| `ParallaxCarousel`      | `@codezeniths/zenui/carousel/parallax-carousel`       | `/kafka`      | Event-streaming architecture slides.                  |
| `CardsCarousel`         | `@codezeniths/zenui/carousel/cards-carousel`          | `/rabbitmq`   | Retry & dead-letter story stack.                      |
| `CoverflowCarousel`     | `@codezeniths/zenui/carousel/coverflow-carousel`      | `/storage`    | Media & asset preview strip.                          |
| `FadeCarousel`          | `@codezeniths/zenui/carousel/fade-carousel`           | `/functions`  | Edge trigger/example slides.                          |
| `Interactive3DCarousel` | `@codezeniths/zenui/carousel/interactive-3d-carousel` | `/containers` | Container template deck.                              |
| `CubeCarousel`          | `@codezeniths/zenui/carousel/cube-carousel`           | `/launch`     | Day-by-day launch announcements.                      |
| `FlipCarousel`          | `@codezeniths/zenui/carousel/flip-carousel`           | `/customers`  | Customer quotes/story flip deck.                      |
| `WheelCarousel`         | `@codezeniths/zenui/carousel/wheel-carousel`          | `/about`      | Company timeline drum (check `375px`).                |

### F. Tabs Effects (11 / 11) — Max One Per Page

| Effect              | Import                                        | Primary Route              | Role & Tone                                                               |
| ------------------- | --------------------------------------------- | -------------------------- | ------------------------------------------------------------------------- |
| `TrackTabs`         | `@codezeniths/zenui/tabs/track-tabs`          | `/postgres`                | Language snippets (`SQL`, `TypeScript`, `Go`, `Python`) · `info`.         |
| `SpotlightTabs`     | `@codezeniths/zenui/tabs/spotlight-tabs`      | `/redis`                   | Data structures (`Strings`, `Hashes`, `Sorted Sets`, `Streams`) · `rose`. |
| `GooeyTabs`         | `@codezeniths/zenui/tabs/gooey-tabs`          | `/kafka`                   | `Producer` / `Consumer` / `Streams` code · `violet`.                      |
| `SwipeTabs`         | `@codezeniths/zenui/tabs/swipe-tabs`          | `/rabbitmq`                | Exchange types (`Direct`, `Topic`, `Fanout`, `Headers`) · `orange`.       |
| `NeonWaveTabs`      | `@codezeniths/zenui/tabs/neon-wave-tabs`      | `/functions`               | Triggers (`HTTP`, `Cron`, `Queue`, `Storage`) · `cyan`.                   |
| `ExpandingTabs`     | `@codezeniths/zenui/tabs/expanding-tabs`      | `/containers`              | Scaling modes / templates · `indigo`.                                     |
| `LiquidGlassTabs`   | `@codezeniths/zenui/tabs/liquid-glass-tabs`   | `/ai`                      | `Inference` / `Vector Search` / `Models` · `fuchsia`.                     |
| `StickerTabs`       | `@codezeniths/zenui/tabs/sticker-tabs`        | `/pricing`                 | Plan breakdown / comparison category tabs · `primary`.                    |
| `FloatingNotchTabs` | `@codezeniths/zenui/tabs/floating-notch-tabs` | `/app/databases/orders-db` | `Overview` / `Data` / `Settings` · `info`.                                |
| `GlueyTabs`         | `@codezeniths/zenui/tabs/gluey-tabs`          | `/app/deployments`         | Environment tabs (`production`, `staging`, `preview`) · `teal`.           |
| `RippleHopTabs`     | `@codezeniths/zenui/tabs/ripple-hop-tabs`     | `/app/observability`       | `Metrics` / `Logs` / `Traces` · `emerald`.                                |

### G. Controls, Stepper, Loader, ProgressLoader & Spinner Effects (14 / 14)

| Effect              | Import                                                   | Primary Route        | Role                                                                         |
| ------------------- | -------------------------------------------------------- | -------------------- | ---------------------------------------------------------------------------- |
| `LiquidSlider`      | `@codezeniths/zenui/slider/liquid-slider`                | `/pricing`           | Interactive usage estimator focal control.                                   |
| `GlowToggle`        | `@codezeniths/zenui/toggle/glow-toggle`                  | `/app/observability` | "Live tail" streaming toggle.                                                |
| `GlowStepper`       | `@codezeniths/zenui/stepper/glow-stepper`                | `/onboarding`        | 4-step wizard (`Org` → `Project` → `Region` → `First service`).              |
| `GyroLoader`        | `@codezeniths/zenui/loader/gyro-loader`                  | `/app`               | Simulated initial overview load transition.                                  |
| `TileShiftLoader`   | `@codezeniths/zenui/loader/tile-shift-loader`            | `/app/observability` | Chart/query panel loading state.                                             |
| `WorkflowLoader`    | `@codezeniths/zenui/loader/workflow-loader`              | `/delivery`          | Hero CI/CD pipeline progression _(reused on `/app/deployments` stage view)_. |
| `BlurProgressCount` | `@codezeniths/zenui/progress-loader/blur-progress-count` | `/sign-up`           | Workspace provisioning percentage counter.                                   |
| `SparkSpinner`      | `@codezeniths/zenui/spinner/spark-spinner`               | `/ai`                | Streaming inference status indicator.                                        |
| `DotsRingSpinner`   | `@codezeniths/zenui/spinner/dots-ring-spinner`           | `/status`            | Live health-check polling indicator.                                         |
| `ConcentricSpinner` | `@codezeniths/zenui/spinner/concentric-spinner`          | `/sign-in`           | OAuth provider redirect state.                                               |
| `OrbitalSpinner`    | `@codezeniths/zenui/spinner/orbital-spinner`             | `/app/clusters`      | Kubernetes node-joining status.                                              |
| `PulseArcSpinner`   | `@codezeniths/zenui/spinner/pulse-arc-spinner`           | `/app/queues`        | Consumer group rebalance / lag refresh.                                      |
| `MotionLoader`      | `@codezeniths/zenui/spinner/motion-loader`               | `/app/observability` | Live log-stream connecting indicator.                                        |
| `LiquidWaveSpinner` | `@codezeniths/zenui/spinner/liquid-wave-spinner`         | `/app/settings`      | Avatar upload indicator.                                                     |

---

## 4. Widgets Coverage (30 / 30 · 29 files)

| Widget                     | Import                                                           | Primary Route                                     | Role                                                      | Secondary Reuse                                                  |
| -------------------------- | ---------------------------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------------------------- |
| `AddToCartButton`          | `@codezeniths/zenui/button/add-to-cart-button`                   | `/app/billing`                                    | Add-on quantity stepper (read replicas, seats, IPs).      | —                                                                |
| `BellButton`               | `@codezeniths/zenui/button/bell-button`                          | `/status`                                         | Incident subscription toggle with live counter.           | —                                                                |
| `HoldButton`               | `@codezeniths/zenui/button/hold-button`                          | `/app/settings`                                   | Hold-to-delete `atlas-prod` danger zone action.           | —                                                                |
| `MorphPopover`             | `@codezeniths/zenui/button/morph-popover`                        | `/changelog`                                      | Release feedback popover button.                          | —                                                                |
| `SaveButton`               | `@codezeniths/zenui/button/save-button`                          | `/docs/postgres-quickstart`                       | Bookmark guide into collections.                          | —                                                                |
| `SlideToConfirm`           | `@codezeniths/zenui/button/slide-to-confirm`                     | `/app/deployments`                                | Promote release to production.                            | `/app/infrastructure` (`Apply plan` to prod)                     |
| `StatusButton`             | `@codezeniths/zenui/button/status-button`                        | `/app/new`                                        | Async connection test button.                             | —                                                                |
| `TearButton`               | `@codezeniths/zenui/button/tear-button`                          | `/launch`                                         | Early-access credit coupon reveal.                        | —                                                                |
| `UndoButton`               | `@codezeniths/zenui/button/undo-button`                          | `/app/team`                                       | `Revoke invite` with grace-window undo.                   | —                                                                |
| `MarkerText`               | `@codezeniths/zenui/typography/marker-text`                      | `/changelog`                                      | Annotated release callout highlights.                     | —                                                                |
| `SpoilerText` (`Spoiler`)  | `@codezeniths/zenui/typography/spoiler-text`                     | `/app/databases/orders-db`                        | Mask Postgres connection string.                          | `/app/clusters` (kubeconfig), `/app/secrets` (env secret values) |
| `TextHoverEffect`          | `@codezeniths/zenui/typography/text-hover-effect`                | `*` (404)                                         | Outlined `404` display lettering.                         | —                                                                |
| `TypingAnimation`          | `@codezeniths/zenui/typography/typing-animation`                 | `/postgres`                                       | `psql` terminal command prompt.                           | `/kubernetes` (`kubectl`), `/terraform` (`terraform plan`)       |
| `VideoText`                | `@codezeniths/zenui/typography/video-text`                       | `/launch`                                         | Film-style event display headline (local clip).           | —                                                                |
| `CardFlip`                 | `@codezeniths/zenui/card/card-flip`                              | `/pricing`                                        | Plan summary front / quota details back.                  | —                                                                |
| `HelpfulRating`            | `@codezeniths/zenui/rating/helpful-rating`                       | `/docs/postgres-quickstart`                       | End-of-article feedback card.                             | —                                                                |
| `FluidThemeToggle`         | `@codezeniths/zenui/theme-toggler/fluid-theme-toggle`            | Marketing header (all public routes)              | Light/dark toggle with WebGL SDF wavefront (lazy-loaded). | —                                                                |
| `FluidLiquidToggle`        | `@codezeniths/zenui/theme-toggler/fluid-theme-toggle`            | `/app/settings`                                   | Appearance mode preview toggle (`re-export`).             | —                                                                |
| `CommandPalette`           | `@codezeniths/zenui/command-menu/command-palette`                | Console shell (`/app/*`)                          | Global `⌘K` switcher & quick actions (`portal={true}`).   | —                                                                |
| `FloatingDock`             | `@codezeniths/zenui/dock/floating-dock`                          | `/`                                               | Quick-jump service/docs dock at bottom of home page.      | —                                                                |
| `ToolDock`                 | `@codezeniths/zenui/dock/tool-dock`                              | `/app/queues`                                     | Interactive queue flow / message inspector canvas.        | —                                                                |
| `CollapsibleDock`          | `@codezeniths/zenui/dock/collapsible-dock`                       | `/app/observability`                              | Quick panel jump floating rail.                           | —                                                                |
| `AccountMenu`              | `@codezeniths/zenui/dropdown-menu/account-menu`                  | Console shell (`/app/*`)                          | Workspace/org & account dropdown.                         | —                                                                |
| `MorphicNav`               | `@codezeniths/zenui/nav/morphic-nav`                             | Marketing shell (all public routes)               | Primary pill bar (sibling to `NavigationMenu`).           | —                                                                |
| `SplitNav`                 | `@codezeniths/zenui/nav/split-nav`                               | Docs shell (`/docs`, `/docs/postgres-quickstart`) | Section switcher in docs header.                          | —                                                                |
| `CircularProgressLoader`   | `@codezeniths/zenui/progress-loader/circular-progress-loader`    | `/app/billing`                                    | Usage-vs-quota radial rings.                              | —                                                                |
| `LiquidWaveProgressLoader` | `@codezeniths/zenui/progress-loader/liquid-wave-progress-loader` | `/app/databases/orders-db`                        | `orders-db` storage vessel gauge.                         | —                                                                |
| `MultiStepLoader`          | `@codezeniths/zenui/progress-loader/multi-step-loader`           | `/app/new`                                        | Provisioning sequence overlay/inline view.                | —                                                                |
| `StatusSpinner`            | `@codezeniths/zenui/spinner/status-spinner`                      | `/app/deployments`                                | Deploy row morphing status icon.                          | `/app/registry` (image scan status)                              |
| `MorphToast`               | `@codezeniths/zenui/toast/morph-toast`                           | `/app/deployments`                                | Live promotion/rollback toast notification.               | —                                                                |

---

## 5. Base Components Coverage (69 / 69)

### Controls (10)

| Component        | Import                               | Primary Route(s)                                                  |
| ---------------- | ------------------------------------ | ----------------------------------------------------------------- |
| `Calendar`       | `@codezeniths/zenui/calendar`        | `/app/settings` (maintenance window), `/app/observability`        |
| `Checkbox`       | `@codezeniths/zenui/checkbox`        | `/sign-up` (terms), `/app/domains`, `/app/team`                   |
| `DateTimePicker` | `@codezeniths/zenui/datetime-picker` | `/app/settings` (maintenance window), `/app/observability`        |
| `Radio`          | `@codezeniths/zenui/radio`           | `/app/new` (plan/region selection), `/onboarding`                 |
| `Rating`         | `@codezeniths/zenui/rating`          | `/customers` (story ratings)                                      |
| `Select`         | `@codezeniths/zenui/select`          | `/app/domains`, `/app/new`, `/app/observability`                  |
| `Slider`         | `@codezeniths/zenui/slider`          | `/app/new` (storage/compute sizing), `/pricing`                   |
| `Switch`         | `@codezeniths/zenui/switch`          | `/pricing` (monthly/yearly), `/app/domains`, `/app/settings`      |
| `ThemeToggler`   | `@codezeniths/zenui/theme-toggler`   | Auth corner controls (`/sign-in`, `/sign-up`), Console appearance |
| `Toggle`         | `@codezeniths/zenui/toggle`          | `/app/observability` (filter toggles), `/app/queues`              |

### Feedback (10)

| Component               | Import                                       | Primary Route(s)                                                              |
| ----------------------- | -------------------------------------------- | ----------------------------------------------------------------------------- |
| `Alert`                 | `@codezeniths/zenui/alert`                   | `/app/observability` (incident), `/app/infrastructure` (drift), docs callouts |
| `CircularProgress`      | `@codezeniths/zenui/circular-progress`       | `/app/billing`, `/app` stat details                                           |
| `Loader`                | `@codezeniths/zenui/loader`                  | `/app` loading states, `/app/new`                                             |
| `NavigationProgressBar` | `@codezeniths/zenui/navigation-progress-bar` | App shell root (all route transitions)                                        |
| `Progress`              | `@codezeniths/zenui/progress`                | `/app/billing` quota bars, `/app/databases/orders-db` backup progress         |
| `ProgressLoader`        | `@codezeniths/zenui/progress-loader`         | `/app/new`, `/app/billing`                                                    |
| `ScrollProgress`        | `@codezeniths/zenui/scroll-progress`         | `/changelog`, `/docs/postgres-quickstart`                                     |
| `Skeleton`              | `@codezeniths/zenui/skeleton`                | All console data panels (loading state)                                       |
| `Spinner`               | `@codezeniths/zenui/spinner`                 | Inline async states across `/app/*`, `/sign-in`                               |
| `Toast`                 | `@codezeniths/zenui/toast`                   | App shell root (`Toaster` for copy/save/revoke confirmations)                 |

### Fields (12)

| Component       | Import                              | Primary Route(s)                                                       |
| --------------- | ----------------------------------- | ---------------------------------------------------------------------- |
| `Field`         | `@codezeniths/zenui/field`          | `/app/domains`, `/app/settings`, `/app/new`, `/sign-in`                |
| `Form`          | `@codezeniths/zenui/form`           | `/app/domains`, `/app/new`, `/sign-in`, `/sign-up`, `/app/settings`    |
| `Input`         | `@codezeniths/zenui/input`          | `/sign-in`, `/sign-up`, `/app/secrets`, `/app/domains`                 |
| `InputGroup`    | `@codezeniths/zenui/input-group`    | `/sign-in` (password show/hide), `/app/databases/orders-db` (copy URI) |
| `Label`         | `@codezeniths/zenui/label`          | All form routes                                                        |
| `LocationInput` | `@codezeniths/zenui/location-input` | `/app/billing` (billing address)                                       |
| `OtpInput`      | `@codezeniths/zenui/otp-input`      | `/sign-up` (OTP verification step)                                     |
| `PhoneInput`    | `@codezeniths/zenui/phone-input`    | `/app/settings` (two-factor phone setup)                               |
| `SearchInput`   | `@codezeniths/zenui/search-input`   | `/docs`, `/app/queues`, `/app/registry`, `/app/secrets`                |
| `SignaturePad`  | `@codezeniths/zenui/signature-pad`  | `/app/billing` (enterprise agreement signature)                        |
| `Textarea`      | `@codezeniths/zenui/textarea`       | `/app/databases/orders-db` (query editor), `/app/secrets`              |
| `UploadInput`   | `@codezeniths/zenui/upload-input`   | `/storage` (upload flow), `/app/settings` (avatar upload)              |

### Layout (6)

| Component     | Import                            | Primary Route(s)                                                       |
| ------------- | --------------------------------- | ---------------------------------------------------------------------- |
| `AspectRatio` | `@codezeniths/zenui/aspect-ratio` | `/storage` asset previews, `/customers` media frames                   |
| `Background`  | `@codezeniths/zenui/background`   | Base wrapper for marketing/auth/404 hero sections                      |
| `Container`   | `@codezeniths/zenui/container`    | Every shell and page section                                           |
| `Grid`        | `@codezeniths/zenui/grid`         | Every bento grid, stat row, pricing grid, and card layout              |
| `Resizable`   | `@codezeniths/zenui/resizable`    | `/app/databases/orders-db` (data browser / SQL split), `/app/clusters` |
| `Scrollable`  | `@codezeniths/zenui/scrollable`   | `/app/observability` (log stream), docs side tree, code blocks         |

### Navigation (12)

| Component        | Import                               | Primary Route(s)                                                           |
| ---------------- | ------------------------------------ | -------------------------------------------------------------------------- |
| `Breadcrumb`     | `@codezeniths/zenui/breadcrumb`      | Console top bar (`/app/*`), `/docs/postgres-quickstart`                    |
| `CommandMenu`    | `@codezeniths/zenui/command-menu`    | Base backing `CommandPalette` in console shell                             |
| `ContextMenu`    | `@codezeniths/zenui/context-menu`    | `/app/clusters` table rows, `/app/databases/orders-db` rows                |
| `Dock`           | `@codezeniths/zenui/dock`            | Base backing `FloatingDock`, `ToolDock`, `CollapsibleDock`                 |
| `DropdownMenu`   | `@codezeniths/zenui/dropdown-menu`   | Console project switcher, row action menus                                 |
| `MarkingMenu`    | `@codezeniths/zenui/marking-menu`    | `/app/databases/orders-db` data browser _(no RM handling — flagged above)_ |
| `Menubar`        | `@codezeniths/zenui/menubar`         | `/app/databases/orders-db` SQL query editor toolbar                        |
| `Nav`            | `@codezeniths/zenui/nav`             | Marketing header bar shell / footer skip anchor                            |
| `NavigationMenu` | `@codezeniths/zenui/navigation-menu` | Marketing header Products mega menu _(sibling to `MorphicNav`)_            |
| `Pagination`     | `@codezeniths/zenui/pagination`      | `/app/registry`, `/app/deployments`, `/app/billing` (invoices)             |
| `Stepper`        | `@codezeniths/zenui/stepper`         | `/onboarding`, `/sign-up` (account → OTP → workspace)                      |
| `Tabs`           | `@codezeniths/zenui/tabs`            | Plain tabs in `/app/clusters`, `/app/secrets`, docs code snippets          |

### Overlay (7)

| Component     | Import                            | Primary Route(s)                                                  |
| ------------- | --------------------------------- | ----------------------------------------------------------------- |
| `AlertDialog` | `@codezeniths/zenui/alert-dialog` | `/app/domains` (purge/delete rule), `/app/deployments` (rollback) |
| `Dialog`      | `@codezeniths/zenui/dialog`       | `/app/team` (invite member), `/app/secrets` (new API key/secret)  |
| `Drawer`      | `@codezeniths/zenui/drawer`       | `/app/observability` (log-line inspector drawer)                  |
| `HoverCard`   | `@codezeniths/zenui/hovercard`    | `/app/team` (member preview), `/app/secrets` (access log actor)   |
| `Popover`     | `@codezeniths/zenui/popover`      | `/app/deployments` & `/app/observability` filter popovers         |
| `Sheet`       | `@codezeniths/zenui/sheet`        | Console mobile sidebar drawer, mobile filter sheet                |
| `Tooltip`     | `@codezeniths/zenui/tooltip`      | Icon buttons across console top bar, tables & docks               |

### Panels (6)

| Component     | Import                           | Primary Route(s)                                                                              |
| ------------- | -------------------------------- | --------------------------------------------------------------------------------------------- |
| `Accordion`   | `@codezeniths/zenui/accordion`   | `/pricing` (FAQ)                                                                              |
| `Card`        | `@codezeniths/zenui/card`        | Everywhere (stat cards, resource panels, auth card, pricing)                                  |
| `Carousel`    | `@codezeniths/zenui/carousel`    | Base backing all 11 carousel effects                                                          |
| `Collapsible` | `@codezeniths/zenui/collapsible` | `/app/infrastructure` (plan diff blocks), `/app/deployments` (build steps)                    |
| `StackPanel`  | `@codezeniths/zenui/stack-panel` | `/app/infrastructure` (stack list/detail), `/app/clusters`                                    |
| `Table`       | `@codezeniths/zenui/table`       | `/app`, `/app/clusters`, `/app/registry`, `/app/team`, `/app/billing`, `/redis`, `/functions` |

### Primitives (6)

| Component    | Import                          | Primary Route(s)                                                             |
| ------------ | ------------------------------- | ---------------------------------------------------------------------------- |
| `Avatar`     | `@codezeniths/zenui/avatar`     | `/app/team`, `/app/settings`, `AccountMenu`                                  |
| `Badge`      | `@codezeniths/zenui/badge`      | Status pills, service accents, `/app/registry` image tags, `/changelog` tags |
| `Button`     | `@codezeniths/zenui/button`     | Every route                                                                  |
| `Icon`       | `@codezeniths/zenui/icon`       | Every route                                                                  |
| `Separator`  | `@codezeniths/zenui/separator`  | Auth divider, sidebar sections, footer columns, console headers              |
| `Typography` | `@codezeniths/zenui/typography` | Every route                                                                  |
