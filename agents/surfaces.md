# Surfaces and stacking

Use src/styles/colors.css and z-index.css. Select the role first. Use a raised child for a distinct surface or the current role's inset for a recessed group. Avoid stacking identical fills and borrowing dialog colors for a nested card.

| Layer | Surface       | Content                 | Recess           |
| ----- | ------------- | ----------------------- | ---------------- |
| 0     | bg-background | text-foreground         | bg-inset         |
| 1     | bg-section    | text-section-foreground | bg-section-inset |
| 1     | bg-sidebar    | text-sidebar-foreground | bg-sidebar-inset |
| 2     | bg-card       | text-card-foreground    | bg-card-inset    |
| 3     | bg-dialog     | text-dialog-foreground  | bg-dialog-inset  |
| 4     | bg-popover    | text-popover-foreground | bg-popover-inset |
| Input | bg-field      | text-field-foreground   | —                |
| Hint  | bg-tooltip    | text-tooltip-foreground | —                |

Use the paired foreground-muted suffix for supporting copy and placeholder:text-field-foreground-muted on inputs. Insets inherit the parent foreground. Use border-line for dividers, border-control for interactive edges, hover:bg-highlight for neutral hover, aria-selected:bg-primary-subtle with its paired ink for selection and bg-scrim for backdrops. Preserve the base halo. Use shadow-float or shadow-dialog. Glass is opt-in only.

Visual depth and paint order are independent. Follow z-index.css from local z-base and z-raised through sticky chrome, dropdown, popover, scrim, dialog, nested overlays, commands, alerts, tooltip and toast. Use z-nested-popover above z-dialog. Keep z-scrim below its dialog. Inspect portals, transforms, isolation and clipping before changing layers. Avoid z-max as a workaround.
