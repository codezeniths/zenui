# Typography

Read src/styles/typography.css and fonts.css. Only font-sans, font-serif and font-mono may select families. Keep font loading in the optional shared entry. Never load fonts from a component.

Prefer typography-display, typography-h1 through typography-h6, typography-body, typography-caption, typography-code and typography-data where appropriate. Keep HTML heading levels logical independently of appearance. Use existing shared tiers for size, weight, tracking and line height. Never invent font stacks or arbitrary type values. Radius, tracking and size stay consistent across themes.

Reuse the Typography base when implemented and appropriate without creating dependency cycles. Test wrapping, long labels, zoom and font fallback.
