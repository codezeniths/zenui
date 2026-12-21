import type { AspectRatioPreset } from "./types";

export const ASPECT_RATIO_PRESETS: Record<AspectRatioPreset, number> = {
  video: 16 / 9,
  square: 1,
  portrait: 3 / 4,
  ultrawide: 21 / 9,
  story: 9 / 16,
};

export function getAspectRatioPreset(preset: AspectRatioPreset): number {
  return ASPECT_RATIO_PRESETS[preset] ?? 16 / 9;
}
