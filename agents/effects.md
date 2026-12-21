# Effect contract

1. Render the actual base and forward all base props including children, events, ref and className.
2. Extend the base props with optional effect-only settings. Preserve every base prop's meaning.
3. Add only data-effect="<name>" to the base root. Compose existing classes. Preserve data-slot.
4. Use semantic tokens. Give tunable CSS properties token defaults or expose optional props.
5. Verify every variant and size, disabled, loading and asChild. Preserve the single child boundary.
6. Honor prefers-reduced-motion with a static appearance.
7. Avoid layout shifts. Keep decoration pointer-transparent and keyboard-neutral.
8. Hide injected layers from assistive technology. Keep focus rings visible.
9. Clean up observers, listeners, timers and animation frames.
10. Keep browser access out of render and module initialization.
11. Import only the base, utilities and tokens. Never import another effect.
12. Type and test every effect against the same [contract suite](testing.md).

Use effects/<kebab-name>.tsx and a named ComponentName export. Prefer a CSS pseudo-element when a decoration would break asChild. Example for a simple treatment:

```tsx
import { Button, type ButtonProps } from "../button.js";

export function ButtonShimmer(props: ButtonProps) {
  return <Button {...props} data-effect="shimmer" />;
}
```

Scope the decoration to its slot and data-effect. Never add a dependency without approval. Extract duplicated logic at the third use into effects/_shared/ or utilities. A generic base slot or attribute requires at least two independent effects needing it. Never add an effect-specific branch to the base. See [packaging](components.md#8-imports-and-packaging).
