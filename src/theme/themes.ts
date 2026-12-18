export const MODE_KEY = "codezeniths-theme-mode";
export const THEME_KEY = "codezeniths-theme";

export const THEME_IDS = [
  "onyx",
  "graphite",
  "milky-chalk",
  "stillwater",
  "washi-sumi",
  "seastone",
  "sea-glass",
  "amethyst-haze",
  "apricot-dusk",
  "lagoon",
  "malachite",
  "nightglass",
  "cobalt-rush",
  "cosmic-night",
  "tokyo-midnight",
  "vermillion-flare",
  "mint-circuit",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export const DEFAULT_THEME: ThemeId = "onyx";

export type ThemeMode = "light" | "dark" | "system";
export type ResolvedMode = "light" | "dark";

export function isThemeId(value: unknown): value is ThemeId {
  return (
    typeof value === "string" &&
    (THEME_IDS as readonly string[]).includes(value)
  );
}

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  tagline: string;
  fonts: {
    sans: string;
    serif: string;
    mono: string;
  };
}

export interface ThemeStorageAdapter {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

export const THEMES: readonly ThemeMeta[] = [
  {
    id: "onyx",
    label: "Onyx",
    tagline: "Pure black and white, high contrast",
    fonts: { sans: "Geist", serif: "Georgia", mono: "Geist Mono" },
  },
  {
    id: "graphite",
    label: "Graphite",
    tagline: "Flat grey, crisp borders, brutalist calm",
    fonts: { sans: "Montserrat", serif: "Georgia", mono: "Fira Code" },
  },
  {
    id: "milky-chalk",
    label: "Milky Chalk",
    tagline: "Cool chalk white and quiet navy",
    fonts: { sans: "Inter", serif: "Georgia", mono: "JetBrains Mono" },
  },
  {
    id: "stillwater",
    label: "Stillwater",
    tagline: "Steel blue, Nordic and precise",
    fonts: { sans: "Geist", serif: "Instrument Serif", mono: "JetBrains Mono" },
  },
  {
    id: "washi-sumi",
    label: "Washi Sumi",
    tagline: "Warm paper, sumi ink, editorial serif",
    fonts: { sans: "Inter", serif: "Playfair Display", mono: "JetBrains Mono" },
  },
  {
    id: "seastone",
    label: "Seastone",
    tagline: "Inked teal on vellum with gold accent",
    fonts: { sans: "Andika", serif: "Fraunces", mono: "IBM Plex Mono" },
  },
  {
    id: "sea-glass",
    label: "Sea Glass",
    tagline: "Soft seafoam mint",
    fonts: {
      sans: "Plus Jakarta Sans",
      serif: "Playfair Display",
      mono: "Fira Code",
    },
  },
  {
    id: "amethyst-haze",
    label: "Amethyst Haze",
    tagline: "Muted violet tint and gentle haze",
    fonts: { sans: "Geist", serif: "Lora", mono: "Fira Code" },
  },
  {
    id: "apricot-dusk",
    label: "Apricot Dusk",
    tagline: "Warm amber dusk, tactile readability",
    fonts: {
      sans: "Atkinson Hyperlegible",
      serif: "Playfair Display",
      mono: "JetBrains Mono",
    },
  },
  {
    id: "lagoon",
    label: "Lagoon",
    tagline: "Balanced coastal cyan-teal clarity",
    fonts: { sans: "Inter", serif: "Georgia", mono: "JetBrains Mono" },
  },
  {
    id: "malachite",
    label: "Malachite",
    tagline: "Botanical deep emerald and clean grain",
    fonts: { sans: "Inter", serif: "Georgia", mono: "JetBrains Mono" },
  },
  {
    id: "nightglass",
    label: "Nightglass",
    tagline: "Cool slate indigo with bright cyan highlight",
    fonts: { sans: "Andika", serif: "Gowun Batang", mono: "Fira Code" },
  },
  {
    id: "cobalt-rush",
    label: "Cobalt Rush",
    tagline: "Vivid electric cobalt on deep slate",
    fonts: { sans: "Inter", serif: "Merriweather", mono: "JetBrains Mono" },
  },
  {
    id: "cosmic-night",
    label: "Cosmic Night",
    tagline: "Deep twilight violet and crisp highlights",
    fonts: { sans: "Inter", serif: "Georgia", mono: "JetBrains Mono" },
  },
  {
    id: "tokyo-midnight",
    label: "Tokyo Midnight",
    tagline: "Neon blue-magenta over midnight slate",
    fonts: { sans: "Andika", serif: "Gowun Batang", mono: "Fira Code" },
  },
  {
    id: "vermillion-flare",
    label: "Vermillion Flare",
    tagline: "High-energy vermillion red with sharp display type",
    fonts: { sans: "DM Sans", serif: "DM Serif Text", mono: "DM Mono" },
  },
  {
    id: "mint-circuit",
    label: "Mint Circuit",
    tagline: "Electric neon mint on pure obsidian canvas",
    fonts: { sans: "Plus Jakarta Sans", serif: "Lora", mono: "IBM Plex Mono" },
  },
] as const;
