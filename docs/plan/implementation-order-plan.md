# Web UI component implementation order

This roadmap covers all 69 component folders in `src/components`. Build in wave order. Within a wave, the numbered order is a suggestion. Components in the same wave can proceed independently once the earlier checkpoints are complete.

The tables include direct prerequisites from implementation files, types, effects, actions, controls, stories and stage helpers. Deferred dependencies appear in the checkpoints instead. A dash means no prerequisite from another component folder.

## Wave 0 — Shared foundations

Prepare the theme, global styles, Tailwind, `cn()`, TypeScript, Storybook decorators and test setup. Add component CSS imports as each stylesheet becomes available. Keep unfinished exports and compound members out of barrels until their implementations exist.

## Wave 1 — Fundamental primitives

|   # | Component    | Direct prerequisites |
| --: | ------------ | -------------------- |
|   1 | `typography` | —                    |
|   2 | `label`      | —                    |

Build Typography variants, elements and types, including Code, Kbd, Text and heading helpers. Hold its Button-dependent effects and stories. Build Label, its types and variants. Hold its stage and stories.

## Wave 2 — Primary building blocks

|   # | Component           | Direct prerequisites |
| --: | ------------------- | -------------------- |
|   3 | `button`            | typography           |
|   4 | `avatar`            | typography           |
|   5 | `icon`              | typography           |
|   6 | `accordion`         | typography           |
|   7 | `progress`          | typography           |
|   8 | `circular-progress` | typography           |

Build the Button base, elements, variants and independent effects. Hold the three actions listed below and the Button stories.

- [ ] After Button is ready, finish Typography’s `effects/marker-text.tsx` and `effects/spoiler-text.tsx`.

## Wave 3 — Core compositions

|   # | Component                 | Direct prerequisites |
| --: | ------------------------- | -------------------- |
|   9 | `badge`                   | typography, button   |
|  10 | `background`              | typography, button   |
|  11 | `collapsible`             | typography, button   |
|  12 | `alert`                   | typography, button   |
|  13 | `tooltip`                 | typography, button   |
|  14 | `sheet`                   | typography, button   |
|  15 | `drawer`                  | typography, button   |
|  16 | `nav`                     | typography, button   |
|  17 | `navigation-menu`         | typography, button   |
|  18 | `navigation-progress-bar` | typography, button   |

Prioritise Badge for examples and Background for later effects.

## Wave 4 — Input primitives and supporting components

|   # | Component         | Direct prerequisites              |
| --: | ----------------- | --------------------------------- |
|  19 | `input`           | typography, label, badge          |
|  20 | `textarea`        | typography, label, badge          |
|  21 | `checkbox`        | typography, label, badge          |
|  22 | `switch`          | typography, badge                 |
|  23 | `radio`           | typography, label, badge          |
|  24 | `select`          | typography, badge                 |
|  25 | `slider`          | typography, button, badge         |
|  26 | `toggle`          | typography, badge                 |
|  27 | `otp-input`       | typography, badge                 |
|  28 | `signature-pad`   | typography, button, badge         |
|  29 | `separator`       | typography, badge                 |
|  30 | `scrollable`      | typography, badge                 |
|  31 | `aspect-ratio`    | typography, badge                 |
|  32 | `grid`            | typography, button, badge         |
|  33 | `resizable`       | typography, badge                 |
|  34 | `calendar`        | typography, badge                 |
|  35 | `hovercard`       | typography, button, avatar, badge |
|  36 | `toast`           | typography, button, badge         |
|  37 | `progress-loader` | typography, button, background    |

Hold the Signature Pad story that imports Form.

- [ ] Finish Typography baseline and effect stories after Input is ready.
- [ ] Finish Button’s `actions/morph-popover.tsx` after Label and Textarea.
- [ ] Finish Button’s `actions/save-button.tsx` after Input.

## Wave 5 — Intermediate composites

|   # | Component      | Direct prerequisites                                                                  |
| --: | -------------- | ------------------------------------------------------------------------------------- |
|  38 | `card`         | typography, button, avatar, progress, circular-progress, badge, background, separator |
|  39 | `dialog`       | typography, label, button, input                                                      |
|  40 | `alert-dialog` | typography, button, input                                                             |
|  41 | `popover`      | typography, label, button, input, textarea                                            |
|  42 | `field`        | typography, label, badge, input                                                       |
|  43 | `input-group`  | typography, button, badge, input                                                      |
|  44 | `phone-input`  | typography, badge, input, select                                                      |
|  45 | `upload-input` | typography, button, badge, input                                                      |
|  46 | `rating`       | typography, button, textarea                                                          |
|  47 | `table`        | typography, badge, input                                                              |

- [ ] Finish `label-stage.tsx` and `label.stories.tsx` after Card. These examples also use Input, Checkbox, Switch, Textarea, Typography, Badge and Button.

## Wave 6 — Advanced compositions

|   # | Component         | Direct prerequisites                                        |
| --: | ----------------- | ----------------------------------------------------------- |
|  48 | `spinner`         | typography, button, card                                    |
|  49 | `loader`          | typography, button, card                                    |
|  50 | `carousel`        | typography, button, badge, card                             |
|  51 | `skeleton`        | typography, table                                           |
|  52 | `scroll-progress` | typography, button, badge, card                             |
|  53 | `container`       | typography, button, card                                    |
|  54 | `breadcrumb`      | typography, card                                            |
|  55 | `context-menu`    | typography, card                                            |
|  56 | `dropdown-menu`   | typography, button, card                                    |
|  57 | `menubar`         | typography, button, card                                    |
|  58 | `command-menu`    | typography, button, card, dialog                            |
|  59 | `marking-menu`    | typography, button, card                                    |
|  60 | `dock`            | typography, button, card                                    |
|  61 | `pagination`      | typography, button, input, table                            |
|  62 | `stack-panel`     | typography, button, card                                    |
|  63 | `stepper`         | typography, label, button, input, switch, card              |
|  64 | `tabs`            | typography, badge, background, card                         |
|  65 | `datetime-picker` | typography, label, button, badge, calendar, card, popover   |
|  66 | `location-input`  | typography, button, badge, input, scrollable, card, popover |
|  67 | `search-input`    | typography, button, badge, input, scrollable, card, popover |
|  68 | `theme-toggler`   | typography, button, badge, card                             |

Hold the Location Input and Search Input stories that import Form.

- [ ] After Spinner, finish Button’s `actions/status-button.tsx`.
- [ ] Finish Button baseline, action and effect stories. Register all remaining Button members.

## Wave 7 — Form

|   # | Component | Direct prerequisites                                                                                                                                                                                       |
| --: | --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  69 | `form`    | typography, label, button, badge, alert, input, textarea, checkbox, switch, radio, select, otp-input, signature-pad, toast, card, phone-input, upload-input, datetime-picker, location-input, search-input |

Complete Form and its controls first. Then finish the three integration stories.

- [ ] `signature-pad/signature-pad.stories.tsx`
- [ ] `location-input/location-input.stories.tsx`
- [ ] `search-input/search-input.stories.tsx`

## Why the checkpoints matter

The full graph contains two strongly connected groups. A strict ordering of whole folders cannot satisfy every import.

1. **Primitives and demos** (15) — avatar, background, badge, button, card, checkbox, circular-progress, input, label, progress, separator, spinner, switch, textarea, typography.
2. **Form integration** (4) — form, location-input, search-input, signature-pad.

Button uses Typography, while Marker Text and Spoiler Text use Button. Label demonstrates Input, which uses Label. Button demonstrates Spinner, whose stories use Button. Form imports three specialised controls whose stories import Form.

## Dependency rules for the new package

- Keep stories and stage helpers out of production exports. The reference has 41 index files that reference story or stage modules.
- Let effects depend on base implementations. Keep base implementations independent of effects.
- Use narrow internal imports to avoid loading a full barrel that reintroduces a cycle.
- Consider placing Form integration examples under Form. Standalone controls can then be completed independently.
- Track base, effects and stories separately. Verify each wave before moving on.

## Verification scope

Two static scans covered 673 files, including 162 files under effects directories and 86 story or MDX files. Both found 512 direct cross-component import occurrences before expanding four shared Core barrel imports. The expanded graph has 236 distinct directed relationships. Compound member references were also checked.

All 69 components appear once. After the listed deferrals, every remaining dependency points to an earlier wave. Intermediate waves were not compiled independently. Recheck the graph if imports change.
