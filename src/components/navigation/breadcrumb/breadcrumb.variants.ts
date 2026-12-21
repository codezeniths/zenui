import { cva } from "class-variance-authority";

export const breadcrumbListVariants = cva(
  "flex flex-wrap items-center gap-1.5 break-words font-sans text-caption text-foreground-muted sm:gap-2.5",
);

export const breadcrumbLinkVariants = cva(
  "transition-colors hover:text-foreground-emphasis focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 rounded-xs",
);

export const breadcrumbPageVariants = cva(
  "font-medium text-foreground-emphasis select-none",
);

export const breadcrumbSeparatorVariants = cva(
  "text-foreground-muted [&>svg]:size-3.5",
);
