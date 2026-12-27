# ZenUI Migration Progress (5-Phase Execution)

## Phase Status Overview

| Phase         | Scope                                                                                                                   | Status                                                                                      |
| :------------ | :---------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------ |
| **Phase 0**   | Dependencies, guardrails (`check-tokens`, `check-styles` AST + semantic HTML + comment hygiene), `cn()`                 | **Done**                                                                                    |
| **Phase 0.5** | Full Wave 1–7 semantic audit across all 69 reference families (`semantic-analysis.md`, `decisions-needed.md`)           | **Done**                                                                                    |
| **Phase 1**   | Port all remaining 67 Base components + variants + unit/`vitest-axe` tests in strict topological order (W1–W7)          | **Done (69 / 69)**                                                                          |
| **Phase 2**   | Author & refine `stories/base.stories.tsx` across all 69 families inside `Stage` + `Matrix` using real ZenUI primitives | **Done (69 / 69)**                                                                          |
| **Phase 3**   | Port `effects/` & `widgets/` (including `button/actions` relocation) + contract & behavior tests                        | **Done (19 / 19 active families — 100% parity + Option B per-effect & per-widget stories)** |
| **Phase 4**   | Author `stories/effects.stories.tsx` & `stories/widgets.stories.tsx`                                                    | **Done (19 / 19 active families — 100% parity + Option B per-effect & per-widget stories)** |
| **Phase 5**   | Showcase scenes (`showcase.stories.tsx` + `src/storybook/scenes/`) + 17-theme contrast & consumer audit                 | Pending                                                                                     |

---

## Wave 1–7 Base Component Tracker (Phase 1)

### Wave 1

- [x] `core/typography` _(Base + Tests + Base Stories complete)_
- [x] `inputs/label` _(Base + Tests + Initial Base Stories complete; enrich form control demos in Phase 2)_

### Wave 2

- [x] `core/button`
- [x] `core/avatar`
- [x] `core/icon`
- [x] `core/accordion`
- [x] `feedback/progress`
- [x] `feedback/circular-progress`

### Wave 3

- [x] `core/badge`
- [x] `others/background`
- [x] `core/collapsible`
- [x] `overlay/alert`
- [x] `overlay/tooltip`
- [x] `overlay/sheet`
- [x] `overlay/drawer`
- [x] `navigation/nav`
- [x] `navigation/navigation-menu`
- [x] `feedback/navigation-progress-bar`

### Wave 4

- [x] `inputs/input`
- [x] `inputs/textarea`
- [x] `inputs/checkbox`
- [x] `inputs/switch`
- [x] `inputs/radio`
- [x] `inputs/select`
- [x] `inputs/slider`
- [x] `inputs/toggle`
- [x] `inputs/otp-input`
- [x] `inputs/signature-pad`
- [x] `core/separator`
- [x] `layout/scrollable`
- [x] `layout/aspect-ratio`
- [x] `layout/grid`
- [x] `layout/resizable`
- [x] `others/calendar`
- [x] `overlay/hovercard`
- [x] `feedback/toast`
- [x] `feedback/progress-loader`

### Wave 5

- [x] `core/card`
- [x] `overlay/dialog`
- [x] `overlay/alert-dialog`
- [x] `overlay/popover`
- [x] `inputs/field`
- [x] `inputs/input-group`
- [x] `inputs/phone-input`
- [x] `inputs/upload-input`
- [x] `feedback/rating`
- [x] `others/table`

### Wave 6

- [x] `feedback/spinner`
- [x] `feedback/loader`
- [x] `feedback/carousel`
- [x] `feedback/skeleton`
- [x] `feedback/scroll-progress`
- [x] `layout/container`
- [x] `navigation/breadcrumb`
- [x] `navigation/context-menu`
- [x] `navigation/dropdown-menu`
- [x] `navigation/menubar`
- [x] `navigation/command-menu`
- [x] `navigation/marking-menu`
- [x] `navigation/dock`
- [x] `navigation/pagination`
- [x] `navigation/stack-panel`
- [x] `navigation/stepper`
- [x] `navigation/tabs`
- [x] `inputs/datetime-picker`
- [x] `inputs/location-input`
- [x] `inputs/search-input`
- [x] `others/theme-toggler`

### Wave 7

- [x] `inputs/form`
