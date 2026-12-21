# Showcase Plan: a fictional cloud platform

The world used by every Showcase story and every full scene. It supplements `COMPONENT-RULEBOOK.md` (section 9.5 and 9.6) and does not change it.

---

## 1. The world

A fictional developer cloud that hosts frontends, backends, data services and AI workloads in one console. It resembles no real vendor.

**Rules for the world**

- One fictional brand. Its name lives in a single constant in the fixtures module (`platform.name`) and is never typed into a story.
- **No real company or product brand names** in any file: no cloud, hosting, database or developer-tool vendors. Generic technology terms (for example an engine version label such as "Postgres 16") are allowed in fixtures only.
- Resource types use generic names, never vendor names.
- Everything is deterministic: a frozen "now", seeded random data, no network.
- Safe fake data only: example domains (`example.com`, `example.app`), documentation IP ranges (`192.0.2.x`, `203.0.113.x`), obviously fake keys (`key_live_••••••••`), no real people.

## 2. Product catalogue

| Area       | Resource types (generic names)                                                      | Typical details                                       |
| ---------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------- |
| Compute    | Service (long-running), Function (serverless), Job (scheduled), Worker              | instances, region, runtime, autoscaling range, health |
| Data       | SQL database, Document database, Key-value cache, Event stream, Queue, Vector index | version, size, connections, replicas, backups         |
| Storage    | Bucket                                                                              | objects, size, access policy, region                  |
| Frontends  | Site                                                                                | framework, domain, preview deployments                |
| AI         | Agent, Training run, Model endpoint                                                 | model, GPU class, status, cost per hour               |
| Platform   | Project, Environment (production, staging, preview), Team, Domain, Secret, API key  | roles, audit events                                   |
| Commercial | Plan (free, pro, team, enterprise), Invoice, Credit, Usage meter                    | limits, quota, billing period                         |

## 3. Fixtures module

Location: `src/storybook/fixtures/` (outside `src/components/`, excluded from the build).

| File             | Provides                                                                 |
| ---------------- | ------------------------------------------------------------------------ |
| `platform.ts`    | name, tagline, plans, regions, runtimes, engine versions                 |
| `people.ts`      | 8 to 12 fictional team members with roles, avatars as generated initials |
| `resources.ts`   | 24 resources across all types, with status, region, tags                 |
| `deployments.ts` | 40 deployments: state, commit message, duration, author                  |
| `metrics.ts`     | seeded time series (CPU, memory, requests, latency, storage)             |
| `logs.ts`        | 200 deterministic log lines across levels                                |
| `billing.ts`     | invoices, usage meters, credits, quota                                   |
| `catalog.ts`     | 12 templates, reviews, docs snippets                                     |
| `copy.ts`        | all labels, empty-state text, error text, toast text                     |
| `index.ts`       | typed exports and the frozen clock                                       |

**Rules**

- Fully typed. Types describe the world's entities, not UI components.
- Large lists come from generators (`makeDeployments(n)`), so a table story can ask for 1,000 rows.
- Images are generated SVG or gradient placeholders. No external files.
- A fixtures test checks determinism, unique ids and that no banned words appear.
- Stories import from fixtures only. No inline sample content.

## 4. Showcase map (all domains)

One row per component. The scenario is the single realistic moment its Showcase story demonstrates. Where a component has effects or widgets, section 5 assigns theirs. **Check each scenario against what the component really does and adjust it; the tree on disk decides.**

### core

| Component   | Scenario                                                               |
| ----------- | ---------------------------------------------------------------------- |
| accordion   | Plan FAQ and per-plan limit details                                    |
| avatar      | Team member list with presence and an overflow stack                   |
| badge       | Resource status (running, building, failed, paused) and plan tier tags |
| button      | Primary, secondary and destructive actions on a service page           |
| card        | Resource cards and usage summary cards                                 |
| collapsible | Grouped environment variables, collapsible log sections                |
| icon        | Resource-type icon set in a legend                                     |
| separator   | Sectioned settings page                                                |
| typography  | Changelog or documentation article                                     |

### feedback

| Component               | Scenario                                        |
| ----------------------- | ----------------------------------------------- |
| carousel                | Template gallery                                |
| circular-progress       | CPU and memory gauges                           |
| loader                  | Provisioning screen for a new resource          |
| navigation-progress-bar | Route change inside the console                 |
| progress                | Build progress, storage quota                   |
| progress-loader         | Multi-step provisioning with stage labels       |
| rating                  | Template reviews, support satisfaction survey   |
| scroll-progress         | Long documentation article                      |
| skeleton                | Dashboard loading state                         |
| spinner                 | Inline action loading in buttons and table rows |
| toast                   | Deploy succeeded or failed, key copied          |

### inputs

| Component       | Scenario                                        |
| --------------- | ----------------------------------------------- |
| checkbox        | Bulk-select resources, accept terms             |
| datetime-picker | Schedule a backup or maintenance window         |
| field           | Form field composition with hint and error      |
| form            | Create-project form with validation             |
| input           | Project name, domain name                       |
| input-group     | Connection string with copy, domain with suffix |
| label           | Used within form scenarios                      |
| location-input  | Region picker                                   |
| otp-input       | Two-factor verification                         |
| phone-input     | Account security contact                        |
| radio           | Runtime or plan selection                       |
| search-input    | Global resource search                          |
| select          | Runtime version, region, environment            |
| signature-pad   | Signing a data-processing agreement             |
| slider          | Autoscaling range, replica count, memory        |
| switch          | Auto-deploy, public access toggles              |
| textarea        | Bulk environment variable edit, support message |
| toggle          | Log-level filter group                          |
| upload-input    | Dataset or model file upload, `.env` import     |

### layout

| Component    | Scenario                              |
| ------------ | ------------------------------------- |
| aspect-ratio | Template and site preview thumbnails  |
| container    | Console page shells at several widths |
| grid         | Resource grid, dashboard layout       |
| resizable    | Logs and terminal split panes         |
| scrollable   | Log viewer and long lists             |

### navigation

| Component       | Scenario                                                                                 |
| --------------- | ---------------------------------------------------------------------------------------- |
| breadcrumb      | Organisation › project › resource                                                        |
| command-menu    | Jump to a resource or run an action                                                      |
| context-menu    | Right-click a resource row                                                               |
| dock            | Quick-action dock                                                                        |
| dropdown-menu   | Row actions, account menu                                                                |
| marking-menu    | Radial quick actions on an architecture canvas                                           |
| menubar         | Top bar of a SQL console                                                                 |
| nav             | Console sidebar                                                                          |
| navigation-menu | Marketing and docs header                                                                |
| pagination      | Deployments and logs                                                                     |
| stack-panel     | Drill-down from resource list to detail (confirm against the component's real behaviour) |
| stepper         | Create-resource wizard                                                                   |
| tabs            | Resource detail: Overview, Metrics, Logs, Settings                                       |

### others

| Component     | Scenario                                 |
| ------------- | ---------------------------------------- |
| background    | Marketing hero and empty-state backdrops |
| calendar      | Maintenance windows and billing period   |
| table         | Deployments, invoices, API keys          |
| theme-toggler | Account preferences                      |

### overlay

| Component    | Scenario                               |
| ------------ | -------------------------------------- |
| alert        | Quota warning, incident banner         |
| alert-dialog | Delete a database                      |
| dialog       | Create API key, invite member          |
| drawer       | Mobile filters, resource quick view    |
| hovercard    | Deployment commit details, member card |
| popover      | Environment selector, quick filters    |
| sheet        | Resource detail side panel             |
| tooltip      | Metric explanations, icon-only buttons |

## 5. Effects and widgets

**Button widgets (from the old library):**

| Widget              | Scenario                                        |
| ------------------- | ----------------------------------------------- |
| Hold button         | Hold to delete a database                       |
| Slide to confirm    | Slide to promote a build to production          |
| Undo button         | Archive a project with a short undo window      |
| Tear button         | Redeem a promotional credit                     |
| Bell button         | Subscribe to incident updates                   |
| Morph popover       | Send feedback in place                          |
| Add-to-cart stepper | Add replicas or seats                           |
| Save button         | Pin a resource to a collection                  |
| Status button       | Deploy lifecycle: idle, loading, success, error |

**Effects:** assign by nature, one card-sized story each.

- Attention effects (shimmer, glow, aurora-style) → the primary call to action on a pricing or upgrade card.
- Hover and micro-interaction effects → toolbar and row actions.
- Loading and state effects → the deploy lifecycle.
- Do not use the same scenario for two effects unless they genuinely share one story.

## 6. Scenes

Full-screen compositions under a top-level `Scenes/` group, built from the same fixtures and the same components.

| Scene               | Main components                                                              |
| ------------------- | ---------------------------------------------------------------------------- |
| Console overview    | nav, breadcrumb, card, table, badge, skeleton, command-menu                  |
| Create resource     | stepper, form, field, select, radio, slider, location-input, progress-loader |
| Database detail     | tabs, circular-progress, table, switch, dialog, alert-dialog                 |
| Deployment and logs | table, resizable, scrollable, toast, status button, spinner                  |
| Billing and usage   | table, progress, calendar, alert, card                                       |
| Team and access     | table, avatar, dropdown-menu, dialog, otp-input, phone-input                 |
| Marketplace         | carousel, card, rating, aspect-ratio                                         |
| Docs and changelog  | typography, accordion, scroll-progress, navigation-menu                      |
| Landing             | background, navigation-menu, card, button effects                            |

Scenes use **no new components**. They only compose existing ones. A scene with logic beyond composing fixtures is too big.

## 7. Implementation phases

| Phase               | Work                                                                                                         | Gate                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| A. World spec       | Approve the brand constant, plans, regions, resource list, copy tone                                         | You approve the catalogue                     |
| B. Fixtures         | Build `src/storybook/fixtures/` with types, generators and tests                                             | Fixtures tests pass; banned-word check passes |
| C. Kit              | Frame surfaces suited to this world (console surface, card surface, full-bleed), title helper, matrix        | Kit has no product wording                    |
| D. Showcase stories | Per domain, follow section 4, after each component's Base and Effects stories exist                          | Rulebook caps respected                       |
| E. Scenes           | Build the scenes in section 6                                                                                | Every scene uses fixtures only                |
| F. Review           | Coverage check: every component has a scenario; no vendor names; screenshots across themes in light and dark | Report delivered                              |

Add a row to section 4 whenever a component is added.

## 8. Checks (automated where possible)

- A banned-words check over `src/` and `.storybook/`: company and product brand names, project names, theme names.
- A coverage script: every component folder has a `showcase.stories.tsx` and a row in section 4.
- Fixtures are the only source of sample content: no string literal longer than a short label in a showcase story.
- Determinism: two builds produce identical screenshots.

## 9. Decisions needed from you

1. The fictional brand name (this plan deliberately uses none). Check it against trademarks before committing.
2. Whether marketing scenes (landing, pricing) are included or only the console.
3. Whether the region list is generic (`region-a`) or generic geography (`eu-west`).
4. Real-looking charts or schematic ones, for performance in screenshots.
