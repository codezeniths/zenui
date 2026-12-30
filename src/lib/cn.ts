import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

export const COLOR_FAMILIES = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
] as const;

export type ColorRole = (typeof COLOR_FAMILIES)[number];

const SURFACE_LAYERS = [
  "section",
  "sidebar",
  "card",
  "dialog",
  "popover",
] as const;

const FOREGROUND_COLOR_TOKENS = [
  "foreground-emphasis",
  "foreground",
  "foreground-muted",
  "foreground-subtle",
  "foreground-faint",
  "foreground-inverse",
  "field-foreground",
  "field-foreground-muted",
  "tooltip-foreground",
  "tooltip-foreground-muted",
  ...SURFACE_LAYERS.flatMap((layer) => [
    `${layer}-foreground`,
    `${layer}-foreground-muted`,
  ]),
  ...COLOR_FAMILIES.flatMap((c) => [
    c,
    `${c}-foreground`,
    `${c}-ink`,
    `${c}-ink-muted`,
    `${c}-ink-subtle`,
  ]),
];

const SURFACE_BG_TOKENS = [
  "background",
  "inset",
  "field",
  "tooltip",
  "highlight",
  "scrim",
  ...SURFACE_LAYERS.flatMap((layer) => [layer, `${layer}-inset`]),
  ...COLOR_FAMILIES.flatMap((c) => [
    c,
    `${c}-emphasis`,
    `${c}-muted`,
    `${c}-subtle`,
  ]),
];

const BORDER_COLOR_TOKENS = [
  "line",
  "control",
  "halo",
  ...COLOR_FAMILIES.flatMap((c) => [
    c,
    `${c}-emphasis`,
    `${c}-muted`,
    `${c}-subtle`,
  ]),
];

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-display",
        "text-h1",
        "text-h2",
        "text-h3",
        "text-h4",
        "text-h5",
        "text-h6",
        "text-lead",
        "text-p",
        "text-subtext",
        "text-label",
        "text-caption",
        "text-fineprint",
        "text-base",
        "text-kbd",
        "text-text",
        "text-span",
      ],
      "text-color": [{ text: FOREGROUND_COLOR_TOKENS }],
      "bg-color": [{ bg: SURFACE_BG_TOKENS }],
      "border-color": [{ border: BORDER_COLOR_TOKENS }],
      "ring-color": [{ ring: BORDER_COLOR_TOKENS }],
      "outline-color": [{ outline: BORDER_COLOR_TOKENS }],
    },
  },
});

/** Merge Tailwind CSS classes while preserving custom color and typography token groups. */
export function cn(...inputs: Array<ClassValue>): string {
  return customTwMerge(clsx(inputs));
}
