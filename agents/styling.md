# Styling and Tailwind

Read src/styles/globals.css and follow its imports. Verify every utility against the installed Tailwind v4 compiler and the actual ZenUI styles. Use only ZenUI for colors, fonts, shadows and stacking. Use shared typography, effects, breakpoints and radius utilities first. Use Tailwind defaults for layout, spacing, sizing and shared radius steps. Use tw-animate-css for approved motion.

No literals for colors, fixed shadows, gradients, arbitrary design brackets, numeric z-index, named theme selectors, product copy, theme branches or dynamic utility fragments. List full classes in variant maps. Do not borrow names like text-muted-foreground. Use text-foreground-muted. Structural currentColor, transparent and inheritance may propagate a semantic color. Limit runtime geometry to measured coordinates and CSS custom properties with documented purpose. Propose missing design tokens centrally.

Register scoped .zen-* rules once in src/styles/components.css through a relative import. Keep styles in the components layer. Follow [colors](colors.md), [surfaces](surfaces.md) and [typography](typography.md) for every state, including stories and widgets.
