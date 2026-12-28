# Component Rulebook

MUST and MUST NOT are mandatory. Review decides uncovered cases. This applies to all ZenUI contributions.

## 1. Vocabulary

| Term     | Responsibility                                       |
| -------- | ---------------------------------------------------- |
| Base     | Semantics, variants, sizes, states and accessibility |
| Effect   | A drop-in visual or motion treatment of a base       |
| Widget   | Related UI with its own interaction model and API    |
| Showcase | A realistic scenario using neighboring components    |
| Kit      | Shared presentation helpers, titles and fixtures     |

## 2. Principles

Use one file per base, effect, widget and story kind. Dependencies flow from stories to effects and widgets to bases to shared utilities and theme tokens. Removing an effect MUST leave the base unchanged. Every theme and both modes have equal standing. Use semantic tokens everywhere, including examples. Document the library using fixture content.

## 3. Domains

Read the live tree under `src/components`. The ordered domains are:

- `primitives`: small building blocks other components use
- `panels`: bounded areas that hold or present content
- `fields`: entering a value, plus the parts that wrap and label it
- `controls`: picking from options or a range
- `navigation`: menus and moving around
- `overlay`: layers that float above the page
- `feedback`: status, progress and messages
- `layout`: arranging the page

Each family belongs to exactly one domain. The internal `_shared` folder holds reusable runtime hooks, utilities and small primitives (for example `_shared/inputs`). Its `stage/` subfolder (`_shared/stage`) is reserved for Storybook presentation helpers and is excluded from the package. It has no stories or public entries.

Do not create, move, rename or delete domain or component folders without explicit owner approval. Record approved additions in [decisions](../docs/decisions.md) and regenerate the title types. Only populate existing families as needed.

## 4. Layout

```text
src/components/<domain>/<component>/
  <component>.tsx
  <component>.variants.ts    when applicable
  <component>.css            when needed
  index.ts
  effects/<name>.tsx
  widgets/<name>.tsx         when applicable
  stories/base.stories.tsx
  stories/effects.stories.tsx    only with effects
  stories/widgets.stories.tsx    only with widgets
  stories/showcase.stories.tsx
  __tests__/
```

Keep effects, stories and **tests** directories even when empty using .gitkeep. Keep simple types with their owner. Extract shared types only when needed. Exclude stories, tests and the kit from package output.

## 5. Base

- Render the correct semantic element. Forward native props, ref and className. Interactive roots MUST support asChild. Maintain semantics, event composition, disabled behavior and the child's ref.
- Set data-slot on the root using the component slug. Name each part with a stable slot. Own all supported states including disabled, loading and invalid with accessible behavior. Follow [accessibility](accessibility.md).
- Use [semantic styling](styling.md). Put size and meaning or emphasis variants in the variants file. Decorative treatments belong in effects. No raw colors, hardcoded gradients or shadows.
- Work with zero effects. Never import effects, widgets, stories, application frameworks or product code. Never attach effects through a namespace, registry or selector prop. Heavy runtime dependencies require essential base functionality.
- Keep static modules server-compatible. Put "use client" on the file owning hooks, state, context or interaction. Keep initial output deterministic. Use React 19 ref props and the automatic JSX runtime.
- **No raw HTML semantic elements:** Never use native HTML semantic or form elements (`<h1>`–`<h6>`, `<p>`, `<span>` for text, `<small>`, `<code>`, `<kbd>`, `<blockquote>`, `<label>`, `<button>`, `<input>`, `<textarea>`, `<select>`, `<option>`, `<form>`, `<fieldset>`, `<legend>`, `<hr>`, `<progress>`, `<meter>`, `<table>`/`<tr>`/`<th>`/`<td>`, `<details>`, `<summary>`, `<dialog>`, `<nav>`, standalone `<a>`, `<img>`) in any component, effect, widget, story, or scene where a ZenUI component exists. Only a component's own base implementation may render its own underlying primitive element; all other code (including all stories) MUST compose the corresponding ZenUI component (`Typography`, `Label`, `Button`, `Input`, `Textarea`, `Checkbox`, `RadioGroup`, `Select`, `Separator`, `Progress`, `Table`, `Dialog`, `Collapsible`, `Accordion`, `Nav`, `Form`, etc.). Anchors (`<a>`) may only appear as the direct child of an `asChild` wrapper (`<Typography asChild>`, `<Button asChild>`) or inside navigation primitives. Structural layout containers (`<div>`, `<section>`, `<article>`, `<header>`, `<footer>`, `<main>`, `<aside>`, `<ul>`, `<ol>`, `<li>`) and `aria-hidden="true"` decorative `<span>` layers in non-story files remain permitted.

| Raw HTML Tag                                                                                   | ZenUI Replacement                                                                                                               | Public Entry                                                      |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `h1`–`h6`, `p`, `small`, `code`, `kbd`, `blockquote`, text `span`, `strong`, `em`, `mark`, `s` | `Typography`, `Display`, `H1`–`H6`, `Lead`, `Paragraph`, `Subtext`, `Caption`, `Fineprint`, `Code`, `Kbd`, `Blockquote`, `Text` | `#/components/primitives/typography`                              |
| `label`                                                                                        | `Label` / `FieldLabel`                                                                                                          | `#/components/fields/label` / `#/components/fields/field`         |
| `button`                                                                                       | `Button` / `Toggle`                                                                                                             | `#/components/primitives/button` / `#/components/controls/toggle` |
| `input` (text/email/password/number/url)                                                       | `Input` / `InputGroup`                                                                                                          | `#/components/fields/input` / `#/components/fields/input-group`   |
| `input[type=checkbox]`                                                                         | `Checkbox` / `Switch`                                                                                                           | `#/components/controls/checkbox` / `#/components/controls/switch` |
| `input[type=radio]`                                                                            | `RadioGroup`, `RadioGroupItem`                                                                                                  | `#/components/controls/radio`                                     |
| `input[type=range]`                                                                            | `Slider`                                                                                                                        | `#/components/controls/slider`                                    |
| `input[type=file]`                                                                             | `UploadInput`                                                                                                                   | `#/components/fields/upload-input`                                |
| `input[type=search]` / `tel` / `date`                                                          | `SearchInput` / `PhoneInput` / `DateTimePicker`                                                                                 | `#/components/fields/*` / `#/components/controls/datetime-picker` |
| `textarea`                                                                                     | `Textarea`                                                                                                                      | `#/components/fields/textarea`                                    |
| `select`, `option`, `optgroup`                                                                 | `Select`                                                                                                                        | `#/components/controls/select`                                    |
| `form`                                                                                         | `Form`                                                                                                                          | `#/components/fields/form`                                        |
| `fieldset`, `legend`                                                                           | `FieldSet`, `FieldLegend`                                                                                                       | `#/components/fields/field`                                       |
| `hr`                                                                                           | `Separator`                                                                                                                     | `#/components/primitives/separator`                               |
| `progress`, `meter`                                                                            | `Progress` / `CircularProgress`                                                                                                 | `#/components/feedback/progress` / `circular-progress`            |
| `table`, `thead`, `tbody`, `tfoot`, `tr`, `th`, `td`, `caption`                                | `Table`                                                                                                                         | `#/components/panels/table`                                       |
| `details`, `summary`                                                                           | `Collapsible` / `Accordion`                                                                                                     | `#/components/panels/collapsible` / `accordion`                   |
| `dialog`                                                                                       | `Dialog` / `AlertDialog`                                                                                                        | `#/components/overlay/dialog` / `alert-dialog`                    |
| `nav`                                                                                          | `Nav` / `NavigationMenu` / `Breadcrumb` / `Pagination`                                                                          | `#/components/navigation/*`                                       |
| `a`                                                                                            | `Typography` or `Button` with `asChild`                                                                                         | `#/components/primitives/typography` / `button`                   |
| `img` (user portraits)                                                                         | `Avatar`                                                                                                                        | `#/components/primitives/avatar`                                  |

## 6. Effects

Can the treatment replace the base anywhere with only visual changes? If yes, follow the [effect contract](effects.md). If it needs new required props, state machine or interaction, use a widget. Export each effect directly. Never stack effects. Name and test a combined treatment as its own effect.

## 7. Widgets

Use widgets/<name>.tsx and a ComponentName or clear standalone export. Document independent props, state transitions, keyboard flow and accessibility. A widget may compose the base. Never advertise interchangeability. Apply the same slot, ref, className, token, cleanup, motion and SSR rules.

## 8. Imports and packaging

- Import another family through its public source entry using `package.json` `#/` subpath imports, for example `import { Typography } from "#/components/primitives/typography"`. Use `#/theme/themes` for metadata and relative imports for siblings. Never self-import the published package, rely on `tsconfig`-only `@/` aliases, or reach into another family's private files.
- Use named exports. The family index exposes only the base, its named base parts and types. Example: `export { Button, type ButtonProps } from "./button";`. No wildcard barrels.
- Consumers import `@codezeniths/zenui/button`. The canonical effect and widget entries include the domain, for example `@codezeniths/zenui/primitives/button/effects/shimmer` and `@codezeniths/zenui/primitives/button/widgets/copy`. Short aliases omit the domain for compatibility. Never re-export either from the base.
- Keep names globally unique and kebab-case. Reserve theme, hooks, utils, styles and package.json. Keep React external (`peerDependencies`) and also present in `devDependencies` for standalone work. Follow [dependency decisions](../docs/decisions.md). Get owner approval before adding an effect dependency.
- `package.json` `exports` point directly to `./src/...` TypeScript and CSS source files with no build step; run `bun run generate:exports` after adding or removing public entries and commit the updated manifest. Consuming Next.js apps set `transpilePackages: ["@codezeniths/zenui"]`.

## 9. Storybook

### 9.1 Titles

Use the generated domain/component pairs and the shared helper. Spread its metadata so Storybook can statically index the file. Pass the optional 4th `subname` parameter for per-effect and per-widget story files (`title("primitives", "button", "Effects", "shimmer-button")` produces `Primitives/Button/Effects/Shimmer Button`). Example using the repo preview factory:

```tsx
import preview from "#.storybook/preview";
import { title } from "#/storybook/title";
import { Button } from "../index";

const meta = preview.meta({
  ...title("primitives", "button", "Base"),
  component: Button,
});
export default meta;
export const Playground = meta.story({});
```

Never type a title by hand. Keep stories under their own family. The indexer derives the matching `Domain/Component/Kind` (or `Domain/Component/Kind/Subname` for nested `stories/{effects,widgets}/<kebab>.stories.tsx`) from disk. Capitalize kebab-case words. Order domains as in section 3, then components alphabetically, then Base, Effects, Widgets, Showcase.

### 9.2 Files

One default export per file. Top-level `stories/base.stories.tsx` and `stories/showcase.stories.tsx` hold the Base and Showcase stories; top-level `stories/effects.stories.tsx` and `stories/widgets.stories.tsx` hold the `Gallery` overview pages; each individual effect and widget gets its own `stories/effects/<kebab>.stories.tsx` or `stories/widgets/<kebab>.stories.tsx` file with `tags: ["!autodocs"]` and **one hoisted story export** (`Overview` with `name` matching the final `title()` segment) that renders the Controls-driven Playground stage at the top followed directly by all Showcase stages below it — keeping each effect or widget as a single flat clickable entry under `Effects` or `Widgets` in the Storybook sidebar.

### 9.3 Base

Playground alone is fully Controls-driven. Use Matrix for separate Variants, Sizes and States stories. Add Composition for supported grouping, nesting or asChild. Switch theme and mode only via toolbar.

### 9.4 Effects and widgets

One story per effect with default, tones, sizes, loading and disabled in the same matrix. Supply args and argTypes for effect-specific props. Include a Contract story for inherited behavior backed by a real test. Gallery shows all effects in a grid with animations paused until visible or hovered. Tag it `!test` to avoid duplicate runs. One story per widget shows states and flow. Use play functions for interactions. Never simulate flows with timeouts.

### 9.5 Showcase

One or two base scenarios. At most one card-sized scenario per effect or widget. Skip context-free duplicates. Two effects may share a scenario. Show realistic neighbors instead of repeating controls. Full-screen stories belong in the separate Scenes group. Add `tags: ["!autodocs"]` to `showcase.stories.tsx`, `scenes/*.stories.tsx`, and nested `stories/{effects,widgets}/<kebab>.stories.tsx` so autodocs remain scoped to Base and top-level Galleries.

### 9.6 Fixtures

All sample names, numbers, dates, copy, images and messages come from src/storybook/fixtures.ts. Keep data deterministic and product-neutral. Change the example world in one file.

### 9.7 Kit

Use Stage, StageItem, Section, Frame and Matrix from src/storybook/kit.tsx. See [presentation stages](../docs/storybook-stage.md) for layouts and overflow rules. Keep kit internals plain HTML and tokens with relative imports. No library components, project aliases or theme switches. Use the code panel and props table for API details.

### 9.8 Hygiene

Keep story files compositional. Stop off-screen animation. Cancel requests and release resources on teardown. Keep logic in helpers.

## 10. Tests

Follow [testing](testing.md). Cover the base, a parameterized contract over all effects, and each widget flow in **tests**.

## 11. Definition of done

- [ ] Sections 5–7 met with strict types, no any or unexplained casts.
- [ ] Unit, effect contract, keyboard and accessibility checks pass.
- [ ] All themes and modes reviewed, including interactive states.
- [ ] Correct story files, generated titles, fixtures and showcase limits.
- [ ] No raw colors, theme identities or product wording in source or stories.
- [ ] Verify public subpaths and types against the packed build.

## 12. Enforcement

Run the checks in [testing](testing.md). CI checks imports, styling, titles, package boundaries and consumer behavior. Review semantics, copy, contrast on actual surfaces and effect interaction manually as well. Never weaken a rule to silence a failure.
